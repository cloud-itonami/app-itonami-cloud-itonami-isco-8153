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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8153 under ADR-2608130100 and ADR-0093.",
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

export const objSewingRun = defineObject({
  apiName: "SewingRun",
  displayName: "Sewing Run",
  pluralDisplayName: "Sewing Runs",
  description: "A single execution of a sewing operation on a garment batch, tracked from intake through commit or hold.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    batchId: str(),
    stitchDensityMeasured: dbl(),
    seamDeviationMeasured: dbl(),
    runState: str(),
    startedAt: ts(),
    completedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStitchDensityBand = defineObject({
  apiName: "StitchDensityBand",
  displayName: "Stitch Density Band",
  pluralDisplayName: "Stitch Density Bands",
  description: "Registered acceptable range of stitch density for a garment specification.",
  primaryKeyPropertyApiName: "bandId",
  titlePropertyApiName: "bandId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bandId: str(),
    minDensity: dbl(),
    maxDensity: dbl(),
    garmentSpecId: str(),
    isActive: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspectionRecord = defineObject({
  apiName: "QualityInspectionRecord",
  displayName: "Quality Inspection Record",
  pluralDisplayName: "Quality Inspection Records",
  description: "Record of a quality inspection pass or failure on a sewing run.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    runId: str(),
    passed: bool(),
    failureReason: str(),
    inspectedAt: ts(),
    requiresHumanSignoff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNeedleMechanismOperation = defineObject({
  apiName: "NeedleMechanismOperation",
  displayName: "Needle Mechanism Operation",
  pluralDisplayName: "Needle Mechanism Operations",
  description: "A proposed robotic needle-mechanism action gated by the sewing operations governor.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    runId: str(),
    mechanismType: str(),
    proposedBy: str(),
    approvedBy: str(),
    approvalStatus: str(),
    proposedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGarmentBatch = defineObject({
  apiName: "GarmentBatch",
  displayName: "Garment Batch",
  pluralDisplayName: "Garment Batchs",
  description: "A batch of garments undergoing sewing operations under a shared specification.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    specificationId: str(),
    quantity: int(),
    completedQuantity: int(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "A session record for a human sewing machine operator (ISCO-08 8153) performing or supervising work.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    operatorId: str(),
    iscoCode: str(),
    sessionStart: ts(),
    sessionEnd: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunBelongsToBatch = defineLink({
  apiName: "runBelongsToBatch",
  one: {
    object: objSewingRun,
    metadata: {
      apiName: "runs",
      displayName: "runs",
      pluralDisplayName: "runs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGarmentBatch,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunHasDensityBand = defineLink({
  apiName: "runHasDensityBand",
  one: {
    object: objSewingRun,
    metadata: {
      apiName: "appliedBands",
      displayName: "appliedBands",
      pluralDisplayName: "appliedBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStitchDensityBand,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunHasInspection = defineLink({
  apiName: "runHasInspection",
  one: {
    object: objSewingRun,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspectionRecord,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunProposedOperation = defineLink({
  apiName: "runProposedOperation",
  one: {
    object: objSewingRun,
    metadata: {
      apiName: "proposedOperations",
      displayName: "proposedOperations",
      pluralDisplayName: "proposedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNeedleMechanismOperation,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkOperatorSupervisesRun = defineLink({
  apiName: "operatorSupervisesRun",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "supervisedRuns",
      displayName: "supervisedRuns",
      pluralDisplayName: "supervisedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSewingRun,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const actionApproveNeedleMechanismOperation = defineCreateObjectAction({
  objectType: objNeedleMechanismOperation,
  apiName: "approve-needle-mechanism-operation",
  displayName: "Approve Needle Mechanism Operation",
  description: "Approve a proposed needle mechanism operation. Always escalates to human sign-off regardless of confidence, per Trust Controls.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    runId: reqStr(),
    mechanismType: reqStr(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClearQualityInspectionFailure = defineCreateObjectAction({
  objectType: objQualityInspectionRecord,
  apiName: "clear-quality-inspection-failure",
  displayName: "Clear Quality Inspection Failure",
  description: "Clear a failed quality inspection. Always escalates to human sign-off regardless of confidence, per Trust Controls.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    runId: reqStr(),
    passed: reqBool(),
    failureReason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitSewingRun = defineCreateObjectAction({
  objectType: objSewingRun,
  apiName: "commit-sewing-run",
  displayName: "Commit Sewing Run",
  description: "Commit a sewing run after all invariants (stitch-density band and seam-deviation ceiling) have been satisfied.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    batchId: reqStr(),
    stitchDensityMeasured: reqDbl(),
    seamDeviationMeasured: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldSewingRun = defineCreateObjectAction({
  objectType: objSewingRun,
  apiName: "hold-sewing-run",
  displayName: "Hold Sewing Run",
  description: "Place a sewing run on hold when invariants are violated or human approval is pending.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    batchId: reqStr(),
    stitchDensityMeasured: reqDbl(),
    seamDeviationMeasured: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterStitchDensityBand = defineCreateObjectAction({
  objectType: objStitchDensityBand,
  apiName: "register-stitch-density-band",
  displayName: "Register Stitch Density Band",
  description: "Register a new stitch density band for a garment specification.",
  status: "active",
  parameterConfiguration: {
    bandId: reqStr(),
    minDensity: reqDbl(),
    maxDensity: reqDbl(),
    garmentSpecId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
