import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SewingRun } from './SewingRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace StitchDensityBand {
  export type PropertyKeys =
    | 'bandId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'garmentSpecId'
    | 'governanceStatus'
    | 'isActive'
    | 'maxDensity'
    | 'minDensity'
    | 'runId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly run: $SingleLinkAccessor<SewingRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BandId'
     */
    readonly bandId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GarmentSpecId'
     */
    readonly garmentSpecId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxDensity'
     */
    readonly maxDensity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinDensity'
     */
    readonly minDensity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<StitchDensityBand, StitchDensityBand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StitchDensityBand.Props = keyof StitchDensityBand.Props,
  > = $Osdk.Instance<StitchDensityBand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StitchDensityBand.Props = keyof StitchDensityBand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StitchDensityBand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StitchDensityBand';
  primaryKeyApiName: 'bandId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StitchDensityBand.ObjectSet;
    props: StitchDensityBand.Props;
    linksType: StitchDensityBand.Links;
    strictProps: StitchDensityBand.StrictProps;
    requiredProps: 'bandId';
    apiName: 'StitchDensityBand';
    description: 'Registered acceptable range of stitch density for a garment specification.';
    displayName: 'Stitch Density Band';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      run: $ObjectMetadata.Link<SewingRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bandId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BandId'
       */
      bandId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GarmentSpecId'
       */
      garmentSpecId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxDensity'
       */
      maxDensity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinDensity'
       */
      minDensity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.StitchDensityBand';
    status: 'ACTIVE';
    titleProperty: 'bandId';
    type: 'object';
    visibility: undefined;
  };
}

export const StitchDensityBand = {
  type: 'object',
  apiName: 'StitchDensityBand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bandId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StitchDensityBand',
  },
} satisfies StitchDensityBand & { internalDoNotUseMetadata: { rid: string } } as StitchDensityBand;
