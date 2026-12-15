import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace clearQualityInspectionFailure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    failureReason: {
      displayName: 'FailureReason';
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
    inspectedAt: {
      displayName: 'InspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Clear a failed quality inspection. Always escalates to human sign-off regardless of confidence, per Trust Controls.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failureReason: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly requiresHumanSignoff?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Clear a failed quality inspection. Always escalates to human sign-off regardless of confidence, per Trust Controls.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: clearQualityInspectionFailure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<clearQualityInspectionFailure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Clear a failed quality inspection. Always escalates to human sign-off regardless of confidence, per Trust Controls.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} failureReason
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectedAt]
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanSignoff]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface clearQualityInspectionFailure extends ActionDefinition<clearQualityInspectionFailure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'clearQualityInspectionFailure';
    description: 'Clear a failed quality inspection. Always escalates to human sign-off regardless of confidence, per Trust Controls.';
    displayName: 'Clear Quality Inspection Failure';
    modifiedEntities: {
      QualityInspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: clearQualityInspectionFailure.ParamsDefinition;
    rid: 'ri.action.clear-quality-inspection-failure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'clear-quality-inspection-failure';

    signatures: clearQualityInspectionFailure.Signatures;
  };
  apiName: 'clearQualityInspectionFailure';
  type: 'action';
  unsanitizedApiName: 'clear-quality-inspection-failure';
  osdkMetadata: typeof $osdkMetadata;
}

export const clearQualityInspectionFailure: clearQualityInspectionFailure = {
  apiName: 'clearQualityInspectionFailure',
  type: 'action',
  unsanitizedApiName: 'clear-quality-inspection-failure',
  osdkMetadata: $osdkMetadata,
};
