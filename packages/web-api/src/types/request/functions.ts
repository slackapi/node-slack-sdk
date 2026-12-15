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

interface WorkflowID {
  /**
   * @description The workflow ID, starts with Wf*
   */
  workflow_id: string;
  workflow?: never;
  workflow_app_id?: never;
}

interface WorkflowReference {
  workflow_id?: never;
  /**
   * @description The workflow encoded ID or workflow reference
   */
  workflow: string;
  /**
   * @description The app tied to the workflow reference.
   */
  workflow_app_id: string;
}

type Workflow = WorkflowID | WorkflowReference;

// https://docs.slack.dev/reference/methods/functions.workflows.steps.list
export type FunctionsWorkflowsStepsListArguments = TokenOverridable &
  Workflow & {
    /**
     * @description The ID of the function to query
     */
    function_id: string;
  };

// https://docs.slack.dev/reference/methods/functions.workflows.steps.responses.export
export interface FunctionsWorkflowsStepsResponsesExportArguments extends TokenOverridable {
  /**
   * @description The ID of the OpenForm step to export.
   */
  step_id: string;
  /**
   * @description The workflow ID, starts with Wf*
   */
  workflow_id?: string;
  /**
   * @description The workflow encoded ID or workflow reference
   */
  workflow?: string;
  /**
   * @description The app tied to the workflow reference.
   */
  workflow_app_id?: string;
}
