import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PressRelease } from './PressRelease.js';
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

export namespace SimulationScenario {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedOutcome'
    | 'governanceStatus'
    | 'isRefusalCase'
    | 'lastRunAt'
    | 'scenarioDescription'
    | 'scenarioId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly validatedReleases: PressRelease.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'ExpectedOutcome'
     */
    readonly expectedOutcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRefusalCase'
     */
    readonly isRefusalCase: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRunAt'
     */
    readonly lastRunAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScenarioDescription'
     */
    readonly scenarioDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScenarioId'
     */
    readonly scenarioId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<SimulationScenario, SimulationScenario.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SimulationScenario.Props = keyof SimulationScenario.Props,
  > = $Osdk.Instance<SimulationScenario, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SimulationScenario.Props = keyof SimulationScenario.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SimulationScenario extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SimulationScenario';
  primaryKeyApiName: 'scenarioId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SimulationScenario.ObjectSet;
    props: SimulationScenario.Props;
    linksType: SimulationScenario.Links;
    strictProps: SimulationScenario.StrictProps;
    requiredProps: 'scenarioId';
    apiName: 'SimulationScenario';
    description: 'A governed-scenario test case used in the sim harness for refusal and compliance validation.';
    displayName: 'Simulation Scenario';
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
      validatedReleases: $ObjectMetadata.Link<PressRelease, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scenarioId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExpectedOutcome'
       */
      expectedOutcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRefusalCase'
       */
      isRefusalCase: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRunAt'
       */
      lastRunAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScenarioDescription'
       */
      scenarioDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScenarioId'
       */
      scenarioId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.SimulationScenario';
    status: 'ACTIVE';
    titleProperty: 'scenarioId';
    type: 'object';
    visibility: undefined;
  };
}

export const SimulationScenario = {
  type: 'object',
  apiName: 'SimulationScenario',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scenarioId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SimulationScenario',
  },
} satisfies SimulationScenario & { internalDoNotUseMetadata: { rid: string } } as SimulationScenario;
