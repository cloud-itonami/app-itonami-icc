import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace anchorRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockHeight: {
      displayName: 'BlockHeight';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    botId: {
      displayName: 'BotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cidAnchor: {
      displayName: 'CidAnchor';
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
    ledgerEntry: {
      displayName: 'LedgerEntry';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quorumId: {
      displayName: 'QuorumId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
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
   * Anchor a case record on the chain at the current block height.
   */
  export interface Params {
    readonly blockHeight: ActionParam.PrimitiveType<'integer'>;

    readonly botId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cidAnchor: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntry: ActionParam.PrimitiveType<'string'>;

    readonly quorumId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Anchor a case record on the chain at the current block height.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: anchorRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<anchorRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Anchor a case record on the chain at the current block height.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} blockHeight
 * @param {ActionParam.PrimitiveType<"string">} [botId]
 * @param {ActionParam.PrimitiveType<"string">} cidAnchor
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntry
 * @param {ActionParam.PrimitiveType<"string">} [quorumId]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface anchorRecord extends ActionDefinition<anchorRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'anchorRecord';
    description: 'Anchor a case record on the chain at the current block height.';
    displayName: 'Anchor Record';
    modifiedEntities: {
      CaseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: anchorRecord.ParamsDefinition;
    rid: 'ri.action.anchor-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'anchor-record';

    signatures: anchorRecord.Signatures;
  };
  apiName: 'anchorRecord';
  type: 'action';
  unsanitizedApiName: 'anchor-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const anchorRecord: anchorRecord = {
  apiName: 'anchorRecord',
  type: 'action',
  unsanitizedApiName: 'anchor-record',
  osdkMetadata: $osdkMetadata,
};
