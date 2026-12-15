export const REPO_FULL_NAME = "cloud-itonami/app-itonami-icc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-icc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openiccprocedure" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIcc" as const;
export const ONTOLOGY_DISPLAY_NAME = "OpenICC Autonomous Procedure Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology modelling the nine autonomous bots, governor, and consensus plane of the openICC Rome Status analytic pipeline for ICC procedural governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/openicc-procedure-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcedureBot": "botId",
  "StatuteArticle": "articleId",
  "CaseRecord": "recordId",
  "GovernorState": "governorId",
  "ConsensusQuorum": "quorumId",
  "CharterGate": "gateId"
} as const;
export const ACTION_BINDINGS = {
  "tick-bot": {
    "objectType": "ProcedureBot",
    "primaryKey": "botId"
  },
  "anchor-record": {
    "objectType": "CaseRecord",
    "primaryKey": "recordId"
  },
  "evaluate-gate": {
    "objectType": "CharterGate",
    "primaryKey": "gateId"
  },
  "convene-quorum": {
    "objectType": "ConsensusQuorum",
    "primaryKey": "quorumId"
  },
  "sync-governor": {
    "objectType": "GovernorState",
    "primaryKey": "governorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
