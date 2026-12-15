import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestObservationSignal {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isConsentVerified: {
      displayName: 'IsConsentVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signalSource: {
      displayName: 'SignalSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalType: {
      displayName: 'SignalType';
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
   * Records a new aggregate observation signal with consent-gating verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isConsentVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signalSource: ActionParam.PrimitiveType<'string'>;

    readonly signalType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new aggregate observation signal with consent-gating verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestObservationSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestObservationSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new aggregate observation signal with consent-gating verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsentVerified]
 * @param {ActionParam.PrimitiveType<"string">} signalSource
 * @param {ActionParam.PrimitiveType<"string">} signalType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestObservationSignal extends ActionDefinition<ingestObservationSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestObservationSignal';
    description: 'Records a new aggregate observation signal with consent-gating verification.';
    displayName: 'Ingest Observation Signal';
    modifiedEntities: {
      ObservationSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestObservationSignal.ParamsDefinition;
    rid: 'ri.action.ingest-observation-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-observation-signal';

    signatures: ingestObservationSignal.Signatures;
  };
  apiName: 'ingestObservationSignal';
  type: 'action';
  unsanitizedApiName: 'ingest-observation-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestObservationSignal: ingestObservationSignal = {
  apiName: 'ingestObservationSignal',
  type: 'action',
  unsanitizedApiName: 'ingest-observation-signal',
  osdkMetadata: $osdkMetadata,
};
