export const REPO_FULL_NAME = "cloud-itonami/app-itonami-icc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-icc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openiccprocedurebots" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIcc" as const;
export const ONTOLOGY_DISPLAY_NAME = "OpenICC Autonomous Procedure Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology modelling the nine autonomous procedure bots, fourteen charter gates, and consensus quorum that together execute the Rome Status analytic pipeline for international criminal procedure." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "openiccProcedureBotsToRepositoryAnchor",
    "fromObject": "CaseRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "openiccProcedureBotsToCanonicalParent",
    "fromObject": "CaseRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/openicc-procedure-bots-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CaseRecord": "entityId",
  "ProcedureBot": "entityId",
  "CharterGate": "entityId",
  "ConsensusQuorum": "entityId",
  "GovernorState": "entityId",
  "StatuteArticle": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "anchor-record": {
    "objectType": "CaseRecord",
    "primaryKey": "entityId"
  },
  "convene-quorum": {
    "objectType": "ConsensusQuorum",
    "primaryKey": "entityId"
  },
  "evaluate-gate": {
    "objectType": "CharterGate",
    "primaryKey": "entityId"
  },
  "sync-governor": {
    "objectType": "GovernorState",
    "primaryKey": "entityId"
  },
  "tick-bot": {
    "objectType": "ProcedureBot",
    "primaryKey": "entityId"
  },
  "promote-execution-mode": {
    "objectType": "GovernorState",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
