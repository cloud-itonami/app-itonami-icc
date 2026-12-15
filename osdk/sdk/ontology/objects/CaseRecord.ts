import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcedureBot } from './ProcedureBot.js';
import type { ConsensusQuorum } from './ConsensusQuorum.js';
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

export namespace CaseRecord {
  export type PropertyKeys =
    | 'blockHeight'
    | 'botId'
    | 'cidAnchor'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ledgerEntry'
    | 'quorumId'
    | 'recordId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly conveningQuorum: $SingleLinkAccessor<ConsensusQuorum>;
    readonly producingBot: $SingleLinkAccessor<ProcedureBot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlockHeight'
     */
    readonly blockHeight: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BotId'
     */
    readonly botId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CidAnchor'
     */
    readonly cidAnchor: $PropType['string'] | undefined;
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
     *   display name: 'LedgerEntry'
     */
    readonly ledgerEntry: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuorumId'
     */
    readonly quorumId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordId'
     */
    readonly recordId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<CaseRecord, CaseRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaseRecord.Props = keyof CaseRecord.Props,
  > = $Osdk.Instance<CaseRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaseRecord.Props = keyof CaseRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CaseRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CaseRecord';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CaseRecord.ObjectSet;
    props: CaseRecord.Props;
    linksType: CaseRecord.Links;
    strictProps: CaseRecord.StrictProps;
    requiredProps: 'recordId';
    apiName: 'CaseRecord';
    description: 'An immutable case record assembled by the registry bot, anchored on the chain.';
    displayName: 'Case Record';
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
      conveningQuorum: $ObjectMetadata.Link<ConsensusQuorum, false>;
      producingBot: $ObjectMetadata.Link<ProcedureBot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlockHeight'
       */
      blockHeight: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BotId'
       */
      botId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CidAnchor'
       */
      cidAnchor: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LedgerEntry'
       */
      ledgerEntry: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuorumId'
       */
      quorumId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordId'
       */
      recordId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.CaseRecord';
    status: 'ACTIVE';
    titleProperty: 'recordId';
    type: 'object';
    visibility: undefined;
  };
}

export const CaseRecord = {
  type: 'object',
  apiName: 'CaseRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CaseRecord',
  },
} satisfies CaseRecord & { internalDoNotUseMetadata: { rid: string } } as CaseRecord;
