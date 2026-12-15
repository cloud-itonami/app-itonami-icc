import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcedureBot } from './ProcedureBot.js';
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

export namespace StatuteArticle {
  export type PropertyKeys =
    | 'articleId'
    | 'botId'
    | 'chapter'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isChapeau'
    | 'lastAmended'
    | 'paragraph'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly analysingBots: $SingleLinkAccessor<ProcedureBot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArticleId'
     */
    readonly articleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BotId'
     */
    readonly botId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Chapter'
     */
    readonly chapter: $PropType['string'] | undefined;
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
     *   display name: 'IsChapeau'
     */
    readonly isChapeau: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAmended'
     */
    readonly lastAmended: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Paragraph'
     */
    readonly paragraph: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StatuteArticle, StatuteArticle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteArticle.Props = keyof StatuteArticle.Props,
  > = $Osdk.Instance<StatuteArticle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteArticle.Props = keyof StatuteArticle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatuteArticle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatuteArticle';
  primaryKeyApiName: 'articleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatuteArticle.ObjectSet;
    props: StatuteArticle.Props;
    linksType: StatuteArticle.Links;
    strictProps: StatuteArticle.StrictProps;
    requiredProps: 'articleId';
    apiName: 'StatuteArticle';
    description: 'A Rome Statute article or paragraph that a bot is authorised to interpret.';
    displayName: 'Statute Article';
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
      analysingBots: $ObjectMetadata.Link<ProcedureBot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'articleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArticleId'
       */
      articleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BotId'
       */
      botId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Chapter'
       */
      chapter: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsChapeau'
       */
      isChapeau: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAmended'
       */
      lastAmended: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Paragraph'
       */
      paragraph: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.StatuteArticle';
    status: 'ACTIVE';
    titleProperty: 'articleId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatuteArticle = {
  type: 'object',
  apiName: 'StatuteArticle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'articleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatuteArticle',
  },
} satisfies StatuteArticle & { internalDoNotUseMetadata: { rid: string } } as StatuteArticle;
