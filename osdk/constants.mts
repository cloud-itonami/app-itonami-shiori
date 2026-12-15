export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shiori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shiori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shioriwellbecomingrelief" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShiori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shiori Wellbecoming Relief Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for aggregate, cohort-level Wellbecoming burden observation, relief-gap analysis, and transparent relief-route proposal within the Tamaki artificial organism." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shiori-wellbecoming-relief-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WellbecomingCohort": "entityId",
  "ReliefGap": "entityId",
  "ReliefRoute": "entityId",
  "ObservationSignal": "entityId",
  "CoverageReport": "entityId",
  "DatomEmit": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "detect-relief-gap": {
    "objectType": "ReliefGap",
    "primaryKey": "entityId"
  },
  "propose-relief-route": {
    "objectType": "ReliefRoute",
    "primaryKey": "entityId"
  },
  "ingest-observation-signal": {
    "objectType": "ObservationSignal",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  },
  "emit-control-datom": {
    "objectType": "DatomEmit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
