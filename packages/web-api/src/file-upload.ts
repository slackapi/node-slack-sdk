import { readFileSync } from 'node:fs';
import { Readable } from 'node:stream';

import type { Logger } from '@slack/logger';

import { WebAPIFileUploadInvalidArgumentsError, WebAPIFileUploadReadFileDataError } from './errors';
import type {
  FilesCompleteUploadExternalArguments,
  FilesUploadV2Arguments,
  FileThreadDestinationArgument,
  FileUploadV2,
  FileUploadV2Job,
} from './types/request/files';

export async function getFileUploadJob(
  options: FilesUploadV2Arguments | FileUploadV2,
  logger: Logger,
): Promise<FileUploadV2Job> {
  // Validate parameters
  warnIfLegacyFileType(options, logger);
  warnIfChannels(options, logger);
  errorIfChannelsCsv(options);
  const fileName = warnIfMissingOrInvalidFileNameAndDefault(options, logger);
  const fileData = await getFileData(options);
  const fileDataBytesLength = getFileDataLength(fileData);

  const fileUploadJob: Record<string, unknown> = {
    // supplied by user
    alt_txt: options.alt_txt ?? options.alt_text,
    blocks: options.blocks,
    channel_id: options.channels ?? options.channel_id,
    filename: options.filename ?? fileName,
    highlight_type: options.highlight_type,
    icon_emoji: options.icon_emoji,
    icon_url: options.icon_url,
    initial_comment: options.initial_comment,
    snippet_type: options.snippet_type,
    title: options.title ?? options.filename ?? fileName, // default title to filename unless otherwise specified
    username: options.username,
    // calculated
    data: fileData,
    length: fileDataBytesLength,
  };
  if ('thread_ts' in options) {
    fileUploadJob.thread_ts = options.thread_ts;
  }
  if ('token' in options) {
    fileUploadJob.token = options.token;
  }
  if ('content' in options) {
    return {
      content: options.content,
      ...fileUploadJob,
    };
  }
  if ('file' in options) {
    return {
      file: options.file,
      ...fileUploadJob,
    };
  }
  throw new WebAPIFileUploadInvalidArgumentsError(
    'Either a file or content field is required for valid file upload. You must supply one',
  );
}

/**
 * Returns an array of files upload entries when `file_uploads` is supplied.
 * **Note**
 * file_uploads should be set when multiple files are intended to be attached to a
 * single message. To support this, we handle options supplied with
 * top level `initial_comment`, `thread_ts`, `channel_id` and `file_uploads` parameters.
 * ```javascript
 * const res = await client.files.uploadV2({
 *   initial_comment: 'Here are the files!',
 *   thread_ts: '1223313423434.131321',
 *   channel_id: 'C12345',
 *   file_uploads: [
 *     {
 *       file: './test/fixtures/test-txt.txt',
 *       filename: 'test-txt.txt',
 *     },
 *     {
 *       file: './test/fixtures/test-png.png',
 *       filename: 'test-png.png',
 *     },
 *   ],
 * });
 * ```
 * @param options provided by user
 */
export async function getMultipleFileUploadJobs(
  options: FilesUploadV2Arguments,
  logger: Logger,
): Promise<FileUploadV2Job[]> {
  if ('file_uploads' in options) {
    // go through each file_upload and create a job for it
    return Promise.all(
      options.file_uploads.map(async (upload) => {
        // ensure no omitted properties included in files_upload entry
        // these properties are valid only at the top-level, not
        // inside file_uploads.
        const { blocks, channel_id, channels, icon_emoji, icon_url, initial_comment, thread_ts, username } =
          upload as FileUploadV2;
        if (blocks || channel_id || channels || icon_emoji || icon_url || initial_comment || thread_ts || username) {
          throw new WebAPIFileUploadInvalidArgumentsError(buildInvalidFilesUploadParamError());
        }
        // takes any channel_id, initial_comment and thread_ts
        // supplied at the top level.
        const uploadJobArgs: Record<string, unknown> = {
          ...upload,
          blocks: options.blocks,
          channels: options.channels,
          channel_id: options.channel_id,
          icon_emoji: options.icon_emoji,
          icon_url: options.icon_url,
          initial_comment: options.initial_comment,
          username: options.username,
        };
        if ('thread_ts' in options) {
          uploadJobArgs.thread_ts = options.thread_ts;
        }
        if ('token' in options) {
          uploadJobArgs.token = options.token;
        }
        if ('content' in upload) {
          return getFileUploadJob(
            {
              content: upload.content,
              ...uploadJobArgs,
            },
            logger,
          );
        }
        if ('file' in upload) {
          return getFileUploadJob(
            {
              file: upload.file,
              ...uploadJobArgs,
            },
            logger,
          );
        }
        throw new WebAPIFileUploadInvalidArgumentsError(
          'Either a file or content field is required for valid file upload. You must supply one',
        );
      }),
    );
  }
  throw new Error(buildFilesUploadMissingMessage());
}

export function handleUnreadFileStreamErrors(options: FilesUploadV2Arguments): void {
  const uploads: (FilesUploadV2Arguments | FileUploadV2)[] = [options];
  if ('file_uploads' in options && Array.isArray(options.file_uploads)) {
    uploads.push(...options.file_uploads);
  }
  for (const upload of uploads) {
    if (
      typeof upload === 'object' &&
      upload !== null &&
      'file' in upload &&
      upload.file instanceof Readable &&
      !upload.file.listeners('error').includes(ignoreUnreadFileStreamError)
    ) {
      upload.file.once('error', ignoreUnreadFileStreamError);
    }
  }
}

function ignoreUnreadFileStreamError(): void {}

// Helpers to build the FileUploadJob

/**
 * Returns a single file upload's data
 * @param options
 * @returns Binary data representation of file
 */
export async function getFileData(options: FilesUploadV2Arguments | FileUploadV2): Promise<Buffer> {
  errorIfInvalidOrMissingFileData(options);

  if ('file' in options) {
    const { file } = options;
    // try to handle as buffer
    if (Buffer.isBuffer(file)) return file;

    // try to handle as filepath
    if (typeof file === 'string') {
      // try to read file as if the string was a file path
      try {
        const dataBuffer = readFileSync(file);
        return dataBuffer;
      } catch (_err) {
        throw new WebAPIFileUploadInvalidArgumentsError(
          `Unable to resolve file data for ${file}. Please supply a filepath string, or binary data Buffer or String directly.`,
        );
      }
    }

    // try to handle as Readable
    const data = await getFileDataAsStream(file as Readable);
    if (data) return data;
  }
  if ('content' in options) return Buffer.from(options.content);

  // general catch-all error
  throw new WebAPIFileUploadReadFileDataError(
    'There was an issue getting the file data for the file or content supplied',
  );
}

export function getFileDataLength(data: Buffer): number {
  if (data) {
    return Buffer.byteLength(data, 'utf8');
  }
  throw new WebAPIFileUploadReadFileDataError(buildFileSizeErrorMsg());
}

export async function getFileDataAsStream(readable: Readable): Promise<Buffer> {
  const chunks: Uint8Array[] = [];

  return new Promise((resolve, reject) => {
    readable.on('readable', () => {
      let chunk = readable.read();
      while (chunk !== null) {
        chunks.push(typeof chunk === 'string' ? Buffer.from(chunk, readable.readableEncoding ?? 'utf8') : chunk);
        chunk = readable.read();
      }
    });
    readable.on('end', () => {
      if (chunks.length > 0) {
        try {
          const content = Buffer.concat(chunks);
          resolve(content);
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          reject(
            new WebAPIFileUploadReadFileDataError(`Unable to read file data from the supplied stream: ${message}`, {
              cause: err,
            }),
          );
        }
      } else {
        reject(Error('No data in supplied file'));
      }
    });
    // without this listener a failing stream is an uncaught exception and the promise never settles
    readable.on('error', (err: Error) => {
      reject(
        new WebAPIFileUploadReadFileDataError(`Unable to read file data from the supplied stream: ${err.message}`, {
          cause: err,
        }),
      );
    });
  });
}

/**
 * Filters through all fileUploads and groups them into jobs for completion
 * based on combination of channel_id, thread_ts, initial_comment, blocks.
 * {@link https://docs.slack.dev/reference/methods/files.completeUploadExternal files.completeUploadExternal} allows for multiple
 * files to be uploaded with a message (`initial_comment`), and as a threaded message (`thread_ts`)
 * In order to be grouped together, file uploads must have like properties.
 * @param fileUploads
 * @returns
 */
export function getAllFileUploadsToComplete(
  fileUploads: FileUploadV2Job[],
): Record<string, FilesCompleteUploadExternalArguments> {
  const toComplete: Record<string, FilesCompleteUploadExternalArguments> = {};
  for (const upload of fileUploads) {
    const {
      blocks,
      channel_id,
      thread_ts,
      highlight_type,
      icon_emoji,
      icon_url,
      initial_comment,
      file_id,
      title,
      username,
    } = upload;
    if (file_id) {
      const compareString = `:::${channel_id}:::${thread_ts}:::${initial_comment}:::${JSON.stringify(blocks)}`;
      // biome-ignore lint/suspicious/noPrototypeBuiltins: TODO use hasOwn instead of hasOwnProperty
      if (!Object.prototype.hasOwnProperty.call(toComplete, compareString)) {
        toComplete[compareString] = {
          files: [{ id: file_id, title, highlight_type }],
          channel_id,
          blocks,
          initial_comment,
        };
        if (thread_ts && channel_id) {
          const fileThreadDestinationArgument: FileThreadDestinationArgument = {
            channel_id,
            thread_ts,
          };
          toComplete[compareString] = {
            ...toComplete[compareString],
            ...fileThreadDestinationArgument,
          };
        }
        if (icon_emoji) {
          toComplete[compareString].icon_emoji = icon_emoji;
        }
        if (icon_url) {
          toComplete[compareString].icon_url = icon_url;
        }
        if (username) {
          toComplete[compareString].username = username;
        }
        if ('token' in upload) {
          toComplete[compareString].token = upload.token;
        }
      } else {
        toComplete[compareString].files.push({
          id: file_id,
          title,
          highlight_type,
        });
      }
    } else {
      throw new Error(buildMissingFileIdError());
    }
  }
  return toComplete;
}

// Validation
/**
 * `channels` param is supported but only when a single channel is specified.
 * @param options
 * @param logger
 */
export function warnIfChannels(options: FilesUploadV2Arguments | FileUploadV2, logger: Logger): void {
  if (options.channels) logger.warn(buildChannelsWarning());
}

/**
 * v1 files.upload supported `channels` parameter provided as a comma-separated
 * string of values, e.g. 'C1234,C5678'. V2 no longer supports this csv value.
 * You may still supply `channels` with a single channel string value e.g. 'C1234'
 * but it is highly encouraged to supply `channel_id` instead.
 * @param options
 */
export function errorIfChannelsCsv(options: FilesUploadV2Arguments | FileUploadV2): void {
  const channels = options.channels ? options.channels.split(',') : [];
  if (channels.length > 1) {
    throw new WebAPIFileUploadInvalidArgumentsError(buildMultipleChannelsErrorMsg());
  }
}

/**
 * Checks for either a file or content property and errors if missing
 * @param options
 */
export function errorIfInvalidOrMissingFileData(options: FilesUploadV2Arguments | FileUploadV2): void {
  const hasFile = 'file' in options;
  const hasContent = 'content' in options;

  if (!(hasFile || hasContent) || (hasFile && hasContent)) {
    throw new WebAPIFileUploadInvalidArgumentsError(
      'Either a file or content field is required for valid file upload. You cannot supply both',
    );
  }
  if ('file' in options) {
    const { file } = options;
    if (file && !(typeof file === 'string' || Buffer.isBuffer(file) || file instanceof Readable)) {
      throw new WebAPIFileUploadInvalidArgumentsError('file must be a valid string path, buffer or Readable');
    }
  }
  if ('content' in options && options.content && typeof options.content !== 'string') {
    throw new WebAPIFileUploadInvalidArgumentsError('content must be a string');
  }
}

/**
 * @param options
 * @param logger
 * @returns filename if it exists
 */
export function warnIfMissingOrInvalidFileNameAndDefault(
  options: FilesUploadV2Arguments | FileUploadV2,
  logger: Logger,
): string {
  const DEFAULT_FILETYPE = 'txt';
  const DEFAULT_FILENAME = `file.${options.filetype ?? DEFAULT_FILETYPE}`;
  const { filename } = options;
  if (!filename) {
    // Filename was an optional property in legacy method
    logger.warn(buildMissingFileNameWarning());
    return DEFAULT_FILENAME;
  }
  if (filename.split('.').length < 2) {
    // likely filename is missing extension
    logger.warn(buildMissingExtensionWarning(filename));
  }
  return filename;
}

/**
 * `filetype` param is no longer supported and will be ignored
 * @param options
 * @param logger
 */
export function warnIfLegacyFileType(options: FilesUploadV2Arguments | FileUploadV2, logger: Logger): void {
  if (options.filetype) {
    logger.warn(buildLegacyFileTypeWarning());
  }
}

// Validation message utilities

export function buildMissingFileIdError(): string {
  return 'Missing required file id for file upload completion';
}

export function buildFileSizeErrorMsg(): string {
  return 'There was an issue calculating the size of your file';
}

export function buildLegacyFileTypeWarning(): string {
  return (
    'filetype is no longer a supported field in files.uploadV2.' +
    ' \nPlease remove this field. To indicate file type, please do so via the required filename property' +
    ' using the appropriate file extension, e.g. image.png, text.txt'
  );
}

export function buildMissingFileNameWarning(): string {
  return (
    'filename is a required field for files.uploadV2. \n For backwards compatibility and ease of migration, ' +
    'defaulting the filename. For best experience and consistent unfurl behavior, you' +
    ' should set the filename property with correct file extension, e.g. image.png, text.txt'
  );
}

export function buildMissingExtensionWarning(filename: string): string {
  return `filename supplied '${filename}' may be missing a proper extension. Missing extenions may result in unexpected unfurl behavior when shared`;
}

export function buildFilesUploadMissingMessage(): string {
  return 'Something went wrong with processing file_uploads';
}

export function buildChannelsWarning(): string {
  return (
    "Although the 'channels' parameter is still supported for smoother migration from legacy files.upload, " +
    "we recommend using the new channel_id parameter with a single str value instead (e.g. 'C12345')."
  );
}

export function buildMultipleChannelsErrorMsg(): string {
  return 'Sharing files with multiple channels is no longer supported in v2. Share files in each channel separately instead.';
}

export function buildInvalidFilesUploadParamError(): string {
  return (
    'You may supply file_uploads only for a single channel, message, or thread respectively. ' +
    'Therefore, please supply any channel_id, thread_ts, initial_comment or blocks, username, icon_emoji or icon_url at the top level.'
  );
}
