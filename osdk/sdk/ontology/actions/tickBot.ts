import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace tickBot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    botId: {
      displayName: 'BotId';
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
      nullable: true;
      type: 'string';
    };
    iccOrgan: {
      displayName: 'IccOrgan';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastTick: {
      displayName: 'LastTick';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    statuteArticle: {
      displayName: 'StatuteArticle';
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
   * Advance the autonomous tick cycle for a procedure bot, triggering its statute analysis.
   */
  export interface Params {
    readonly botId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly iccOrgan: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastTick?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly statuteArticle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance the autonomous tick cycle for a procedure bot, triggering its statute analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: tickBot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<tickBot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance the autonomous tick cycle for a procedure bot, triggering its statute analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} botId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"string">} iccOrgan
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTick]
 * @param {ActionParam.PrimitiveType<"string">} statuteArticle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface tickBot extends ActionDefinition<tickBot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'tickBot';
    description: 'Advance the autonomous tick cycle for a procedure bot, triggering its statute analysis.';
    displayName: 'Tick Bot';
    modifiedEntities: {
      ProcedureBot: {
        created: true;
        modified: false;
      };
    };
    parameters: tickBot.ParamsDefinition;
    rid: 'ri.action.tick-bot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'tick-bot';

    signatures: tickBot.Signatures;
  };
  apiName: 'tickBot';
  type: 'action';
  unsanitizedApiName: 'tick-bot';
  osdkMetadata: typeof $osdkMetadata;
}

export const tickBot: tickBot = {
  apiName: 'tickBot',
  type: 'action',
  unsanitizedApiName: 'tick-bot',
  osdkMetadata: $osdkMetadata,
};
