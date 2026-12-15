import type { TokenOverridable } from './common';

interface ExecutionID {
  function_execution_id: string;
}

// https://docs.slack.dev/reference/methods/functions.completeError
export interface FunctionsCompleteErrorArguments extends ExecutionID, TokenOverridable {
  error: string;
}

// https://docs.slack.dev/reference/methods/functions.completeSuccess
export interface FunctionsCompleteSuccessArguments extends ExecutionID, TokenOverridable {
  outputs: Record<string, unknown>;
}

type FunctionSelector =
  | {
      /**
       * @description The encoded ID of the function
       */
      function_id: string;
      function_callback_id?: never;
      function_app_id?: never;
    }
  | {
      /**
       * @description The callback ID defined in the function's definition file
       */
      function_callback_id: string;
      /**
       * @description The encoded ID of the app
       */
      function_app_id: string;
      function_id?: never;
    };

// https://docs.slack.dev/reference/methods/functions.distributions.permissions.add
export type FunctionsDistributionsPermissionsAddArguments = TokenOverridable &
  FunctionSelector & {
    /**
     * @description List of encoded user IDs
     */
    user_ids?: string[];
  };

// https://docs.slack.dev/reference/methods/functions.distributions.permissions.list
export type FunctionsDistributionsPermissionsListArguments = TokenOverridable & FunctionSelector;

// https://docs.slack.dev/reference/methods/functions.distributions.permissions.remove
export type FunctionsDistributionsPermissionsRemoveArguments = TokenOverridable &
  FunctionSelector & {
    /**
     * @description List of encoded user IDs
     */
    user_ids?: string[];
  };

type FunctionPermission =
  | {
      /**
       * @description The type of permission that defines how the function can be distributed
       */
      permission_type: 'everyone' | 'app_collaborators' | 'system';
      user_ids?: never;
      team_ids?: never;
      org_ids?: never;
    }
  | {
      /**
       * @description The type of permission that defines how the function can be distributed
       */
      permission_type: 'named_entities';
      /**
       * @description List of encoded user IDs
       */
      user_ids?: string[];
      /**
       * @description List of team IDs to allow for named_entities permission
       */
      team_ids?: string[];
      /**
       * @description List of org IDs to allow for named_entities permission
       */
      org_ids?: string[];
    };

// https://docs.slack.dev/reference/methods/functions.distributions.permissions.set
export type FunctionsDistributionsPermissionsSetArguments = TokenOverridable & FunctionSelector & FunctionPermission;

type WorkflowSelector =
  | {
      /**
       * @description The workflow ID, starts with Wf*
       */
      workflow_id: string;
      workflow?: never;
      workflow_app_id?: never;
    }
  | {
      /**
       * @description The workflow encoded ID or workflow reference
       */
      workflow: string;
      /**
       * @description The app tied to the workflow reference.
       */
      workflow_app_id: string;
      workflow_id?: never;
    };

// https://docs.slack.dev/reference/methods/functions.workflows.steps.list
export type FunctionsWorkflowsStepsListArguments = TokenOverridable &
  WorkflowSelector & {
    /**
     * @description The ID of the function to query
     */
    function_id: string;
  };

// https://docs.slack.dev/reference/methods/functions.workflows.steps.responses.export
export type FunctionsWorkflowsStepsResponsesExportArguments = TokenOverridable &
  WorkflowSelector & {
    /**
     * @description The ID of the OpenForm step to export.
     */
    step_id: string;
  };
