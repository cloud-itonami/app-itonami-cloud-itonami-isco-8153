import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitSewingRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runState: {
      displayName: 'RunState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seamDeviationMeasured: {
      displayName: 'SeamDeviationMeasured';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stitchDensityMeasured: {
      displayName: 'StitchDensityMeasured';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Commit a sewing run after all invariants (stitch-density band and seam-deviation ceiling) have been satisfied.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly runState?: ActionParam.PrimitiveType<'string'> | null;

    readonly seamDeviationMeasured: ActionParam.PrimitiveType<'double'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stitchDensityMeasured: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commit a sewing run after all invariants (stitch-density band and seam-deviation ceiling) have been satisfied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitSewingRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitSewingRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commit a sewing run after all invariants (stitch-density band and seam-deviation ceiling) have been satisfied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} [runState]
 * @param {ActionParam.PrimitiveType<"double">} seamDeviationMeasured
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"double">} stitchDensityMeasured
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitSewingRun extends ActionDefinition<commitSewingRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitSewingRun';
    description: 'Commit a sewing run after all invariants (stitch-density band and seam-deviation ceiling) have been satisfied.';
    displayName: 'Commit Sewing Run';
    modifiedEntities: {
      SewingRun: {
        created: true;
        modified: false;
      };
    };
    parameters: commitSewingRun.ParamsDefinition;
    rid: 'ri.action.commit-sewing-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-sewing-run';

    signatures: commitSewingRun.Signatures;
  };
  apiName: 'commitSewingRun';
  type: 'action';
  unsanitizedApiName: 'commit-sewing-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitSewingRun: commitSewingRun = {
  apiName: 'commitSewingRun',
  type: 'action',
  unsanitizedApiName: 'commit-sewing-run',
  osdkMetadata: $osdkMetadata,
};
