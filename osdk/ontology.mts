import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-icc under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcedureBot = defineObject({
  apiName: "ProcedureBot",
  displayName: "Procedure Bot",
  pluralDisplayName: "Procedure Bots",
  description: "An autonomous bot instance responsible for a specific ICC procedural function under the Rome Statute.",
  primaryKeyPropertyApiName: "botId",
  titlePropertyApiName: "botId",
  implementsInterfaces: interfaceMapping,
  properties: {
    botId: str(),
    statuteArticle: str(),
    iccOrgan: str(),
    isActive: bool(),
    lastTick: ts(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteArticle = defineObject({
  apiName: "StatuteArticle",
  displayName: "Statute Article",
  pluralDisplayName: "Statute Articles",
  description: "A Rome Statute article or paragraph that a bot is authorised to interpret.",
  primaryKeyPropertyApiName: "articleId",
  titlePropertyApiName: "articleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    articleId: str(),
    chapter: str(),
    paragraph: str(),
    isChapeau: bool(),
    lastAmended: ts(),
    botId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaseRecord = defineObject({
  apiName: "CaseRecord",
  displayName: "Case Record",
  pluralDisplayName: "Case Records",
  description: "An immutable case record assembled by the registry bot, anchored on the chain.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    cidAnchor: str(),
    blockHeight: int(),
    ledgerEntry: str(),
    botId: str(),
    quorumId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorState = defineObject({
  apiName: "GovernorState",
  displayName: "Governor State",
  pluralDisplayName: "Governor States",
  description: "The independent governor that coordinates bot execution and enforces charter gates.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    activeGates: int(),
    consensusMode: str(),
    isLive: bool(),
    lastSync: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsensusQuorum = defineObject({
  apiName: "ConsensusQuorum",
  displayName: "Consensus Quorum",
  pluralDisplayName: "Consensus Quorums",
  description: "A quorum of nodes participating in the agreement plane for a given procedure.",
  primaryKeyPropertyApiName: "quorumId",
  titlePropertyApiName: "quorumId",
  implementsInterfaces: interfaceMapping,
  properties: {
    quorumId: str(),
    backend: str(),
    nodeCount: int(),
    threshold: dbl(),
    convenedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A constitutional gate that validates bot outputs before they enter the consensus plane.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateType: str(),
    isBidirectional: bool(),
    passRate: dbl(),
    lastEvaluated: ts(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBotAnalysesArticle = defineLink({
  apiName: "botAnalysesArticle",
  one: {
    object: objProcedureBot,
    metadata: {
      apiName: "analysedArticles",
      displayName: "analysedArticles",
      pluralDisplayName: "analysedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteArticle,
    metadata: {
      apiName: "analysingBots",
      displayName: "analysingBots",
      pluralDisplayName: "analysingBots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "botId",
});

export const linkBotProducesRecord = defineLink({
  apiName: "botProducesRecord",
  one: {
    object: objProcedureBot,
    metadata: {
      apiName: "producedRecords",
      displayName: "producedRecords",
      pluralDisplayName: "producedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseRecord,
    metadata: {
      apiName: "producingBot",
      displayName: "producingBot",
      pluralDisplayName: "producingBot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "botId",
});

export const linkGovernorOverseesBot = defineLink({
  apiName: "governorOverseesBot",
  one: {
    object: objGovernorState,
    metadata: {
      apiName: "overseenBots",
      displayName: "overseenBots",
      pluralDisplayName: "overseenBots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcedureBot,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkGovernorEnforcesGate = defineLink({
  apiName: "governorEnforcesGate",
  one: {
    object: objGovernorState,
    metadata: {
      apiName: "enforcedGates",
      displayName: "enforcedGates",
      pluralDisplayName: "enforcedGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterGate,
    metadata: {
      apiName: "enforcingGovernor",
      displayName: "enforcingGovernor",
      pluralDisplayName: "enforcingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkQuorumConvenesForRecord = defineLink({
  apiName: "quorumConvenesForRecord",
  one: {
    object: objConsensusQuorum,
    metadata: {
      apiName: "convenedRecords",
      displayName: "convenedRecords",
      pluralDisplayName: "convenedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseRecord,
    metadata: {
      apiName: "conveningQuorum",
      displayName: "conveningQuorum",
      pluralDisplayName: "conveningQuorum",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "quorumId",
});

export const actionTickBot = defineCreateObjectAction({
  objectType: objProcedureBot,
  apiName: "tick-bot",
  displayName: "Tick Bot",
  description: "Advance the autonomous tick cycle for a procedure bot, triggering its statute analysis.",
  status: "active",
  parameterConfiguration: {
    botId: reqStr(),
    statuteArticle: reqStr(),
    iccOrgan: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnchorRecord = defineCreateObjectAction({
  objectType: objCaseRecord,
  apiName: "anchor-record",
  displayName: "Anchor Record",
  description: "Anchor a case record on the chain at the current block height.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    cidAnchor: reqStr(),
    blockHeight: reqInt(),
    ledgerEntry: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGate = defineCreateObjectAction({
  objectType: objCharterGate,
  apiName: "evaluate-gate",
  displayName: "Evaluate Charter Gate",
  description: "Run a bidirectional evaluation of a charter gate against current bot outputs.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateType: reqStr(),
    isBidirectional: reqBool(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConveneQuorum = defineCreateObjectAction({
  objectType: objConsensusQuorum,
  apiName: "convene-quorum",
  displayName: "Convene Quorum",
  description: "Convene a new consensus quorum for a pending case record.",
  status: "active",
  parameterConfiguration: {
    quorumId: reqStr(),
    backend: reqStr(),
    nodeCount: reqInt(),
    threshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncGovernor = defineCreateObjectAction({
  objectType: objGovernorState,
  apiName: "sync-governor",
  displayName: "Sync Governor",
  description: "Synchronise the governor state with the latest bot and gate statuses.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    activeGates: reqInt(),
    consensusMode: reqStr(),
    isLive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
