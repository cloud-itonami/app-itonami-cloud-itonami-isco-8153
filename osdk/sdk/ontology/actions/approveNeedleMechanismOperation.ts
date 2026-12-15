import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveNeedleMechanismOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalStatus: {
      displayName: 'ApprovalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    approvedBy: {
      displayName: 'ApprovedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    mechanismType: {
      displayName: 'MechanismType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    proposedBy: {
      displayName: 'ProposedBy';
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
   * Approve a proposed needle mechanism operation. Always escalates to human sign-off regardless of confidence, per Trust Controls.
   */
  export interface Params {
    readonly approvalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly approvedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mechanismType: ActionParam.PrimitiveType<'string'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly proposedBy: ActionParam.PrimitiveType<'string'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a proposed needle mechanism operation. Always escalates to human sign-off regardless of confidence, per Trust Controls.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveNeedleMechanismOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveNeedleMechanismOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a proposed needle mechanism operation. Always escalates to human sign-off regardless of confidence, per Trust Controls.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvalStatus]
 * @param {ActionParam.PrimitiveType<"string">} [approvedBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} mechanismType
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAt]
 * @param {ActionParam.PrimitiveType<"string">} proposedBy
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveNeedleMechanismOperation extends ActionDefinition<approveNeedleMechanismOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveNeedleMechanismOperation';
    description: 'Approve a proposed needle mechanism operation. Always escalates to human sign-off regardless of confidence, per Trust Controls.';
    displayName: 'Approve Needle Mechanism Operation';
    modifiedEntities: {
      NeedleMechanismOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveNeedleMechanismOperation.ParamsDefinition;
    rid: 'ri.action.approve-needle-mechanism-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-needle-mechanism-operation';

    signatures: approveNeedleMechanismOperation.Signatures;
  };
  apiName: 'approveNeedleMechanismOperation';
  type: 'action';
  unsanitizedApiName: 'approve-needle-mechanism-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveNeedleMechanismOperation: approveNeedleMechanismOperation = {
  apiName: 'approveNeedleMechanismOperation',
  type: 'action',
  unsanitizedApiName: 'approve-needle-mechanism-operation',
  osdkMetadata: $osdkMetadata,
};
