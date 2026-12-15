import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StatuteArticle } from './StatuteArticle.js';
import type { CaseRecord } from './CaseRecord.js';
import type { GovernorState } from './GovernorState.js';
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

export namespace ProcedureBot {
  export type PropertyKeys =
    | 'botId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'iccOrgan'
    | 'isActive'
    | 'lastTick'
    | 'statuteArticle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly analysedArticles: StatuteArticle.ObjectSet;
    readonly overseeingGovernor: $SingleLinkAccessor<GovernorState>;
    readonly producedRecords: CaseRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BotId'
     */
    readonly botId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IccOrgan'
     */
    readonly iccOrgan: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTick'
     */
    readonly lastTick: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteArticle'
     */
    readonly statuteArticle: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProcedureBot, ProcedureBot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcedureBot.Props = keyof ProcedureBot.Props,
  > = $Osdk.Instance<ProcedureBot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcedureBot.Props = keyof ProcedureBot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcedureBot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcedureBot';
  primaryKeyApiName: 'botId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcedureBot.ObjectSet;
    props: ProcedureBot.Props;
    linksType: ProcedureBot.Links;
    strictProps: ProcedureBot.StrictProps;
    requiredProps: 'botId';
    apiName: 'ProcedureBot';
    description: 'An autonomous bot instance responsible for a specific ICC procedural function under the Rome Statute.';
    displayName: 'Procedure Bot';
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
      analysedArticles: $ObjectMetadata.Link<StatuteArticle, true>;
      overseeingGovernor: $ObjectMetadata.Link<GovernorState, false>;
      producedRecords: $ObjectMetadata.Link<CaseRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'botId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BotId'
       */
      botId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IccOrgan'
       */
      iccOrgan: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTick'
       */
      lastTick: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteArticle'
       */
      statuteArticle: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProcedureBot';
    status: 'ACTIVE';
    titleProperty: 'botId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcedureBot = {
  type: 'object',
  apiName: 'ProcedureBot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'botId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcedureBot',
  },
} satisfies ProcedureBot & { internalDoNotUseMetadata: { rid: string } } as ProcedureBot;
