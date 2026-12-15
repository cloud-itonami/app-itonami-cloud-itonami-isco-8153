export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8153" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-815-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sewingoperationsisco8153" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8153" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sewing Machine Operator Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 8153 sewing machine operations, covering stitch-density bands, seam-deviation ceilings, quality inspection, and human-approval gates for robotic needle-mechanism dispatch" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sewing-operations-isco-8153-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SewingRun": "runId",
  "StitchDensityBand": "bandId",
  "QualityInspectionRecord": "inspectionId",
  "NeedleMechanismOperation": "operationId",
  "GarmentBatch": "batchId",
  "OperatorSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "approve-needle-mechanism-operation": {
    "objectType": "NeedleMechanismOperation",
    "primaryKey": "operationId"
  },
  "clear-quality-inspection-failure": {
    "objectType": "QualityInspectionRecord",
    "primaryKey": "inspectionId"
  },
  "commit-sewing-run": {
    "objectType": "SewingRun",
    "primaryKey": "runId"
  },
  "hold-sewing-run": {
    "objectType": "SewingRun",
    "primaryKey": "runId"
  },
  "register-stitch-density-band": {
    "objectType": "StitchDensityBand",
    "primaryKey": "bandId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
