import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conveneQuorum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backend: {
      displayName: 'Backend';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    convenedAt: {
      displayName: 'ConvenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quorumId: {
      displayName: 'QuorumId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    threshold: {
      displayName: 'Threshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Convene a new consensus quorum for a pending case record.
   */
  export interface Params {
    readonly backend: ActionParam.PrimitiveType<'string'>;

    readonly convenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly quorumId: ActionParam.PrimitiveType<'string'>;

    readonly threshold: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Convene a new consensus quorum for a pending case record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conveneQuorum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conveneQuorum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Convene a new consensus quorum for a pending case record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} backend
 * @param {ActionParam.PrimitiveType<"timestamp">} [convenedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"string">} quorumId
 * @param {ActionParam.PrimitiveType<"double">} threshold
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conveneQuorum extends ActionDefinition<conveneQuorum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conveneQuorum';
    description: 'Convene a new consensus quorum for a pending case record.';
    displayName: 'Convene Quorum';
    modifiedEntities: {
      ConsensusQuorum: {
        created: true;
        modified: false;
      };
    };
    parameters: conveneQuorum.ParamsDefinition;
    rid: 'ri.action.convene-quorum';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'convene-quorum';

    signatures: conveneQuorum.Signatures;
  };
  apiName: 'conveneQuorum';
  type: 'action';
  unsanitizedApiName: 'convene-quorum';
  osdkMetadata: typeof $osdkMetadata;
}

export const conveneQuorum: conveneQuorum = {
  apiName: 'conveneQuorum',
  type: 'action',
  unsanitizedApiName: 'convene-quorum',
  osdkMetadata: $osdkMetadata,
};
