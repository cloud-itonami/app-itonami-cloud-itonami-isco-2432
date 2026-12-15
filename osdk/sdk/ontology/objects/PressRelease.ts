import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AttributionRecord } from './AttributionRecord.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { SimulationScenario } from './SimulationScenario.js';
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

export namespace PressRelease {
  export type PropertyKeys =
    | 'bodyText'
    | 'createdAt'
    | 'egressPermitted'
    | 'embargoLiftDay'
    | 'executionMode'
    | 'governanceStatus'
    | 'headline'
    | 'isEmbargoCompliant'
    | 'proposedAsOfDay'
    | 'releaseId'
    | 'scenarioId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attributionRecords: AttributionRecord.ObjectSet;
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly testScenario: $SingleLinkAccessor<SimulationScenario>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodyText'
     */
    readonly bodyText: $PropType['string'] | undefined;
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
     *   display name: 'EmbargoLiftDay'
     */
    readonly embargoLiftDay: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Headline'
     */
    readonly headline: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEmbargoCompliant'
     */
    readonly isEmbargoCompliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedAsOfDay'
     */
    readonly proposedAsOfDay: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseId'
     */
    readonly releaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScenarioId'
     */
    readonly scenarioId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PressRelease, PressRelease.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PressRelease.Props = keyof PressRelease.Props,
  > = $Osdk.Instance<PressRelease, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PressRelease.Props = keyof PressRelease.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PressRelease extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PressRelease';
  primaryKeyApiName: 'releaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PressRelease.ObjectSet;
    props: PressRelease.Props;
    linksType: PressRelease.Links;
    strictProps: PressRelease.StrictProps;
    requiredProps: 'releaseId';
    apiName: 'PressRelease';
    description: 'A public-facing press release artifact governed by embargo and attribution invariants.';
    displayName: 'Press Release';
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
      attributionRecords: $ObjectMetadata.Link<AttributionRecord, true>;
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      testScenario: $ObjectMetadata.Link<SimulationScenario, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'releaseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodyText'
       */
      bodyText: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EmbargoLiftDay'
       */
      embargoLiftDay: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Headline'
       */
      headline: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEmbargoCompliant'
       */
      isEmbargoCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedAsOfDay'
       */
      proposedAsOfDay: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseId'
       */
      releaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScenarioId'
       */
      scenarioId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PressRelease';
    status: 'ACTIVE';
    titleProperty: 'releaseId';
    type: 'object';
    visibility: undefined;
  };
}

export const PressRelease = {
  type: 'object',
  apiName: 'PressRelease',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'releaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PressRelease',
  },
} satisfies PressRelease & { internalDoNotUseMetadata: { rid: string } } as PressRelease;
