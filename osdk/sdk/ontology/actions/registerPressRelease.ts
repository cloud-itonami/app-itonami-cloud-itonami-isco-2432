import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPressRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyText: {
      displayName: 'BodyText';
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
    embargoLiftDay: {
      displayName: 'EmbargoLiftDay';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    headline: {
      displayName: 'Headline';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEmbargoCompliant: {
      displayName: 'IsEmbargoCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedAsOfDay: {
      displayName: 'ProposedAsOfDay';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    releaseId: {
      displayName: 'ReleaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scenarioId: {
      displayName: 'ScenarioId';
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
   * Registers a new press release with embargo date and initial attribution requirements.
   */
  export interface Params {
    readonly bodyText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly embargoLiftDay: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headline: ActionParam.PrimitiveType<'string'>;

    readonly isEmbargoCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedAsOfDay?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly releaseId: ActionParam.PrimitiveType<'string'>;

    readonly scenarioId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new press release with embargo date and initial attribution requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPressRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPressRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new press release with embargo date and initial attribution requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} embargoLiftDay
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} headline
 * @param {ActionParam.PrimitiveType<"boolean">} [isEmbargoCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAsOfDay]
 * @param {ActionParam.PrimitiveType<"string">} releaseId
 * @param {ActionParam.PrimitiveType<"string">} [scenarioId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPressRelease extends ActionDefinition<registerPressRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPressRelease';
    description: 'Registers a new press release with embargo date and initial attribution requirements.';
    displayName: 'Register Press Release';
    modifiedEntities: {
      PressRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPressRelease.ParamsDefinition;
    rid: 'ri.action.register-press-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-press-release';

    signatures: registerPressRelease.Signatures;
  };
  apiName: 'registerPressRelease';
  type: 'action';
  unsanitizedApiName: 'register-press-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPressRelease: registerPressRelease = {
  apiName: 'registerPressRelease',
  type: 'action',
  unsanitizedApiName: 'register-press-release',
  osdkMetadata: $osdkMetadata,
};
