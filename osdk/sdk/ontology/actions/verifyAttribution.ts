import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAttribution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attributionId: {
      displayName: 'AttributionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimText: {
      displayName: 'ClaimText';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseId: {
      displayName: 'ReleaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceReference: {
      displayName: 'SourceReference';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Marks an attribution record as verified or rejected with timestamp.
   */
  export interface Params {
    readonly attributionId: ActionParam.PrimitiveType<'string'>;

    readonly claimText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly releaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an attribution record as verified or rejected with timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAttribution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAttribution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an attribution record as verified or rejected with timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attributionId
 * @param {ActionParam.PrimitiveType<"string">} claimText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [releaseId]
 * @param {ActionParam.PrimitiveType<"string">} sourceReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyAttribution extends ActionDefinition<verifyAttribution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAttribution';
    description: 'Marks an attribution record as verified or rejected with timestamp.';
    displayName: 'Verify Attribution';
    modifiedEntities: {
      AttributionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAttribution.ParamsDefinition;
    rid: 'ri.action.verify-attribution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-attribution';

    signatures: verifyAttribution.Signatures;
  };
  apiName: 'verifyAttribution';
  type: 'action';
  unsanitizedApiName: 'verify-attribution';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAttribution: verifyAttribution = {
  apiName: 'verifyAttribution',
  type: 'action',
  unsanitizedApiName: 'verify-attribution',
  osdkMetadata: $osdkMetadata,
};
