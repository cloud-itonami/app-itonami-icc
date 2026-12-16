import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCaseRecord = defineObject({
  apiName: "CaseRecord",
  displayName: "Case Record",
  pluralDisplayName: "Case Records",
  description: "A single criminal matter entering the ICC analytic pipeline, carrying the factual assertions, jurisdictional triggers, and admissibility posture assembled by the examiner, elements",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseTitle: str(),
    sourceCid: str(),
    triggerType: str(),
    openedAt: ts(),
    admissibilityGrade: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcedureBot = defineObject({
  apiName: "ProcedureBot",
  displayName: "Procedure Bot",
  pluralDisplayName: "Procedure Bots",
  description: "An autonomous agent responsible for a specific analytic task within the ICC pipeline, mapped to one of the four ICC organs or the defence function.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    botName: str(),
    iccOrgan: str(),
    statuteArticles: str(),
    lastTickAt: ts(),
    isRunning: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A governance gate that a case record must pass through before proceeding to the next pipeline stage, encoding the fourteen constitutional checks defined in the openicc charter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    gateDirection: str(),
    lastEvaluatedAt: ts(),
    isPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsensusQuorum = defineObject({
  apiName: "ConsensusQuorum",
  displayName: "Consensus Quorum",
  pluralDisplayName: "Consensus Quorums",
  description: "A deliberative body convened by the assembly bot to authorise public naming under Article 112, the only quorum permitted to release identified information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    quorumTopic: str(),
    convenedAt: ts(),
    requiredVotes: int(),
    affirmativeVotes: int(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorState = defineObject({
  apiName: "GovernorState",
  displayName: "Governor State",
  pluralDisplayName: "Governor States",
  description: "The independent governor process that monitors all nine bots and fourteen gates, enforcing the execution-mode transition from VALIDATE_ONLY to VALIDATE_AND_EXECUTE.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    syncedAt: ts(),
    activeBotCount: int(),
    openGateCount: int(),
    isEgressBlocked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteArticle = defineObject({
  apiName: "StatuteArticle",
  displayName: "Statute Article",
  pluralDisplayName: "Statute Articles",
  description: "A single article of the Rome Statute registered in the ontology, used to bind bots to their authorised analytic scope and to validate gate evaluations against statutory text.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    articleNumber: str(),
    articleTitle: str(),
    chapterNumber: int(),
    isInForce: bool(),
    lastAmendedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseAssignedToBot = defineLink({
  apiName: "caseAssignedToBot",
  one: {
    object: objCaseRecord,
    metadata: {
      apiName: "assignedBots",
      displayName: "assignedBots",
      pluralDisplayName: "assignedBots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcedureBot,
    metadata: {
      apiName: "assignedCases",
      displayName: "assignedCases",
      pluralDisplayName: "assignedCases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBotEvaluatesGate = defineLink({
  apiName: "botEvaluatesGate",
  one: {
    object: objProcedureBot,
    metadata: {
      apiName: "evaluatedGates",
      displayName: "evaluatedGates",
      pluralDisplayName: "evaluatedGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterGate,
    metadata: {
      apiName: "evaluatingBots",
      displayName: "evaluatingBots",
      pluralDisplayName: "evaluatingBots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateAppliedToCase = defineLink({
  apiName: "gateAppliedToCase",
  one: {
    object: objCharterGate,
    metadata: {
      apiName: "appliedCases",
      displayName: "appliedCases",
      pluralDisplayName: "appliedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseRecord,
    metadata: {
      apiName: "applyingGates",
      displayName: "applyingGates",
      pluralDisplayName: "applyingGates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQuorumConvenedForCase = defineLink({
  apiName: "quorumConvenedForCase",
  one: {
    object: objConsensusQuorum,
    metadata: {
      apiName: "convenedCases",
      displayName: "convenedCases",
      pluralDisplayName: "convenedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseRecord,
    metadata: {
      apiName: "conveningQuorums",
      displayName: "conveningQuorums",
      pluralDisplayName: "conveningQuorums",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorMonitorsBot = defineLink({
  apiName: "governorMonitorsBot",
  one: {
    object: objGovernorState,
    metadata: {
      apiName: "monitoredBots",
      displayName: "monitoredBots",
      pluralDisplayName: "monitoredBots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcedureBot,
    metadata: {
      apiName: "monitoringGovernor",
      displayName: "monitoringGovernor",
      pluralDisplayName: "monitoringGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "openiccProcedureBotsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "openiccProcedureBotsGovernedRecords",
      displayName: "openiccProcedureBotsGovernedRecords",
      pluralDisplayName: "openiccProcedureBotsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "openiccProcedureBotsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "openiccProcedureBotsDomainItems",
      displayName: "openiccProcedureBotsDomainItems",
      pluralDisplayName: "openiccProcedureBotsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAnchorRecord = defineCreateObjectAction({
  objectType: objCaseRecord,
  apiName: "anchor-record",
  displayName: "Anchor Record",
  description: "Anchor a case record by computing and storing a SHA-256 digest of its factual assertions, fixing the source provenance for downstream gate evaluations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseTitle: reqStr(),
    sourceCid: reqStr(),
    triggerType: reqStr(),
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
  description: "Convene a new consensus quorum session for a case, setting the required vote threshold and recording the convening timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    quorumTopic: reqStr(),
    convenedAt: reqTs(),
    requiredVotes: reqInt(),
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
  displayName: "Evaluate Gate",
  description: "Run the gate evaluation logic against a case record, updating the pass/fail status and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    gateDirection: reqStr(),
    lastEvaluatedAt: reqTs(),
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
  description: "Synchronise the governor state by refreshing active bot counts, open gate counts, and egress posture from the current pipeline snapshot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    syncedAt: reqTs(),
    activeBotCount: reqInt(),
    openGateCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTickBot = defineCreateObjectAction({
  objectType: objProcedureBot,
  apiName: "tick-bot",
  displayName: "Tick Bot",
  description: "Execute one autonomous tick cycle for a procedure bot, advancing its analytic state and updating the last-tick timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    botName: reqStr(),
    iccOrgan: reqStr(),
    statuteArticles: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteExecutionMode = defineCreateObjectAction({
  objectType: objGovernorState,
  apiName: "promote-execution-mode",
  displayName: "Promote Execution Mode",
  description: "Transition the governor execution mode from VALIDATE_ONLY to VALIDATE_AND_EXECUTE, requiring all fourteen charter gates to have passed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    syncedAt: reqTs(),
    activeBotCount: reqInt(),
    openGateCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
