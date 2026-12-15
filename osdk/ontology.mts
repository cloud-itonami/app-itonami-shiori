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
  description: "Common governed interface for cloud-itonami/app-itonami-shiori under ADR-2608130100 and ADR-0093.",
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

export const objWellbecomingCohort = defineObject({
  apiName: "WellbecomingCohort",
  displayName: "Wellbecoming Cohort",
  pluralDisplayName: "Wellbecoming Cohorts",
  description: "A structural cohort group observed for aggregate Wellbecoming burden patterns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cohortLabel: str(),
    populationSize: int(),
    observationWindowStart: ts(),
    observationWindowEnd: ts(),
    isConsentGated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReliefGap = defineObject({
  apiName: "ReliefGap",
  displayName: "Relief Gap",
  pluralDisplayName: "Relief Gaps",
  description: "A structural gap in Wellbecoming relief identified through cohort-level analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gapDescription: str(),
    severityScore: dbl(),
    detectedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReliefRoute = defineObject({
  apiName: "ReliefRoute",
  displayName: "Relief Route",
  pluralDisplayName: "Relief Routes",
  description: "A transparent, proposed relief pathway derived from observed Wellbecoming burdens.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeDescription: str(),
    transparencyLevel: str(),
    proposedAt: ts(),
    isOperatorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationSignal = defineObject({
  apiName: "ObservationSignal",
  displayName: "Observation Signal",
  pluralDisplayName: "Observation Signals",
  description: "A structural, aggregate signal ingested from public or cohort-level data sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalSource: str(),
    signalType: str(),
    ingestedAt: ts(),
    isConsentVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "An analytical report summarizing Wellbecoming observation coverage across cohorts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    coverageRatio: dbl(),
    generatedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEmit = defineObject({
  apiName: "DatomEmit",
  displayName: "Datom Emission",
  pluralDisplayName: "Datom Emissions",
  description: "A control datom emitted by shiori into the KSE mesh for downstream consumption.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomTopic: str(),
    payloadSizeBytes: int(),
    emittedAt: ts(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCohortHasReliefGap = defineLink({
  apiName: "cohortHasReliefGap",
  one: {
    object: objWellbecomingCohort,
    metadata: {
      apiName: "reliefGaps",
      displayName: "reliefGaps",
      pluralDisplayName: "reliefGaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReliefGap,
    metadata: {
      apiName: "observedCohort",
      displayName: "observedCohort",
      pluralDisplayName: "observedCohort",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReliefGapProposesRoute = defineLink({
  apiName: "reliefGapProposesRoute",
  one: {
    object: objReliefGap,
    metadata: {
      apiName: "proposedRoutes",
      displayName: "proposedRoutes",
      pluralDisplayName: "proposedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReliefRoute,
    metadata: {
      apiName: "originatingGap",
      displayName: "originatingGap",
      pluralDisplayName: "originatingGap",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCohortGeneratesSignal = defineLink({
  apiName: "cohortGeneratesSignal",
  one: {
    object: objWellbecomingCohort,
    metadata: {
      apiName: "observationSignals",
      displayName: "observationSignals",
      pluralDisplayName: "observationSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationSignal,
    metadata: {
      apiName: "sourceCohort",
      displayName: "sourceCohort",
      pluralDisplayName: "sourceCohort",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSignalFeedsCoverageReport = defineLink({
  apiName: "signalFeedsCoverageReport",
  one: {
    object: objObservationSignal,
    metadata: {
      apiName: "contributingSignals",
      displayName: "contributingSignals",
      pluralDisplayName: "contributingSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageReport,
    metadata: {
      apiName: "aggregatedReport",
      displayName: "aggregatedReport",
      pluralDisplayName: "aggregatedReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageReportEmitsDatom = defineLink({
  apiName: "coverageReportEmitsDatom",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "emittedDatoms",
      displayName: "emittedDatoms",
      pluralDisplayName: "emittedDatoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEmit,
    metadata: {
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDetectReliefGap = defineCreateObjectAction({
  objectType: objReliefGap,
  apiName: "detect-relief-gap",
  displayName: "Detect Relief Gap",
  description: "Identifies and records a structural relief gap from cohort-level Wellbecoming burden analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gapDescription: reqStr(),
    severityScore: reqDbl(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeReliefRoute = defineCreateObjectAction({
  objectType: objReliefRoute,
  apiName: "propose-relief-route",
  displayName: "Propose Relief Route",
  description: "Generates a transparent relief pathway proposal linked to an identified relief gap.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeDescription: reqStr(),
    transparencyLevel: reqStr(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestObservationSignal = defineCreateObjectAction({
  objectType: objObservationSignal,
  apiName: "ingest-observation-signal",
  displayName: "Ingest Observation Signal",
  description: "Records a new aggregate observation signal with consent-gating verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalSource: reqStr(),
    signalType: reqStr(),
    ingestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Compiles observation signals into a coverage report summarizing cohort observation completeness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    coverageRatio: reqDbl(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitControlDatom = defineCreateObjectAction({
  objectType: objDatomEmit,
  apiName: "emit-control-datom",
  displayName: "Emit Control Datom",
  description: "Emits a control datom into the KSE mesh topic for downstream Kotoba mesh consumption.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomTopic: reqStr(),
    payloadSizeBytes: reqInt(),
    emittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
