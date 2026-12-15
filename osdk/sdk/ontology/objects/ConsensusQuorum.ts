import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CaseRecord } from './CaseRecord.js';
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

export namespace ConsensusQuorum {
  export type PropertyKeys =
    | 'backend'
    | 'convenedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'nodeCount'
    | 'quorumId'
    | 'threshold'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly convenedRecords: CaseRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Backend'
     */
    readonly backend: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConvenedAt'
     */
    readonly convenedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'NodeCount'
     */
    readonly nodeCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuorumId'
     */
    readonly quorumId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Threshold'
     */
    readonly threshold: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ConsensusQuorum, ConsensusQuorum.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsensusQuorum.Props = keyof ConsensusQuorum.Props,
  > = $Osdk.Instance<ConsensusQuorum, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsensusQuorum.Props = keyof ConsensusQuorum.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConsensusQuorum extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConsensusQuorum';
  primaryKeyApiName: 'quorumId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConsensusQuorum.ObjectSet;
    props: ConsensusQuorum.Props;
    linksType: ConsensusQuorum.Links;
    strictProps: ConsensusQuorum.StrictProps;
    requiredProps: 'quorumId';
    apiName: 'ConsensusQuorum';
    description: 'A quorum of nodes participating in the agreement plane for a given procedure.';
    displayName: 'Consensus Quorum';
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
      convenedRecords: $ObjectMetadata.Link<CaseRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'quorumId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Backend'
       */
      backend: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConvenedAt'
       */
      convenedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'NodeCount'
       */
      nodeCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuorumId'
       */
      quorumId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Threshold'
       */
      threshold: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ConsensusQuorum';
    status: 'ACTIVE';
    titleProperty: 'quorumId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConsensusQuorum = {
  type: 'object',
  apiName: 'ConsensusQuorum',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'quorumId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConsensusQuorum',
  },
} satisfies ConsensusQuorum & { internalDoNotUseMetadata: { rid: string } } as ConsensusQuorum;
