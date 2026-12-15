import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStitchDensityBand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bandId: {
      displayName: 'BandId';
      multiplicity: false;
      nullable: false;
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
    garmentSpecId: {
      displayName: 'GarmentSpecId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxDensity: {
      displayName: 'MaxDensity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    minDensity: {
      displayName: 'MinDensity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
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
   * Register a new stitch density band for a garment specification.
   */
  export interface Params {
    readonly bandId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly garmentSpecId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxDensity: ActionParam.PrimitiveType<'double'>;

    readonly minDensity: ActionParam.PrimitiveType<'double'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new stitch density band for a garment specification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStitchDensityBand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStitchDensityBand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new stitch density band for a garment specification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bandId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} garmentSpecId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} maxDensity
 * @param {ActionParam.PrimitiveType<"double">} minDensity
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStitchDensityBand extends ActionDefinition<registerStitchDensityBand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStitchDensityBand';
    description: 'Register a new stitch density band for a garment specification.';
    displayName: 'Register Stitch Density Band';
    modifiedEntities: {
      StitchDensityBand: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStitchDensityBand.ParamsDefinition;
    rid: 'ri.action.register-stitch-density-band';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-stitch-density-band';

    signatures: registerStitchDensityBand.Signatures;
  };
  apiName: 'registerStitchDensityBand';
  type: 'action';
  unsanitizedApiName: 'register-stitch-density-band';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStitchDensityBand: registerStitchDensityBand = {
  apiName: 'registerStitchDensityBand',
  type: 'action',
  unsanitizedApiName: 'register-stitch-density-band',
  osdkMetadata: $osdkMetadata,
};
