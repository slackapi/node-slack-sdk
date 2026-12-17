import type { EntityDetailsRequestedEvent } from './entity-details-requested';

export interface EntityCommentsRequestedEvent {
  type: 'entity_comments_requested';
  user: string;
  external_ref: NonNullable<EntityDetailsRequestedEvent['external_ref']>;
  entity_url: string;
  link: EntityDetailsRequestedEvent['link'];
  cursor?: string;
  limit: number;
  thread_root_id?: string;
  event_ts: string;
  trigger_id: string;
}
