import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeGates: {
      displayName: 'ActiveGates';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    consensusMode: {
      displayName: 'ConsensusMode';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLive: {
      displayName: 'IsLive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSync: {
      displayName: 'LastSync';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Synchronise the governor state with the latest bot and gate statuses.
   */
  export interface Params {
    readonly activeGates: ActionParam.PrimitiveType<'integer'>;

    readonly consensusMode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly isLive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSync?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronise the governor state with the latest bot and gate statuses.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronise the governor state with the latest bot and gate statuses.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeGates
 * @param {ActionParam.PrimitiveType<"string">} consensusMode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"boolean">} isLive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSync]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncGovernor extends ActionDefinition<syncGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncGovernor';
    description: 'Synchronise the governor state with the latest bot and gate statuses.';
    displayName: 'Sync Governor';
    modifiedEntities: {
      GovernorState: {
        created: true;
        modified: false;
      };
    };
    parameters: syncGovernor.ParamsDefinition;
    rid: 'ri.action.sync-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-governor';

    signatures: syncGovernor.Signatures;
  };
  apiName: 'syncGovernor';
  type: 'action';
  unsanitizedApiName: 'sync-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncGovernor: syncGovernor = {
  apiName: 'syncGovernor',
  type: 'action',
  unsanitizedApiName: 'sync-governor',
  osdkMetadata: $osdkMetadata,
};
