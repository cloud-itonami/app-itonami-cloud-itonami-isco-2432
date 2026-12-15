export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2432" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-243-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitypublicrelationsisco2432" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2432" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Public Relations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2432 Public Relations Professionals covering press releases, embargo enforcement, attribution traceability, and the langgraph intake-advise-govern-decide pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-public-relations-isco-2432-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PressRelease": "releaseId",
  "AttributionRecord": "attributionId",
  "GovernanceDecision": "decisionId",
  "PipelinePhase": "phaseId",
  "AuditLedgerEntry": "ledgerEntryId",
  "SimulationScenario": "scenarioId"
} as const;
export const ACTION_BINDINGS = {
  "register-press-release": {
    "objectType": "PressRelease",
    "primaryKey": "releaseId"
  },
  "verify-attribution": {
    "objectType": "AttributionRecord",
    "primaryKey": "attributionId"
  },
  "govern-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "advance-pipeline-phase": {
    "objectType": "PipelinePhase",
    "primaryKey": "phaseId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "run-simulation-scenario": {
    "objectType": "SimulationScenario",
    "primaryKey": "scenarioId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
