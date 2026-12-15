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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2432 under ADR-2608130100 and ADR-0093.",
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

export const objPressRelease = defineObject({
  apiName: "PressRelease",
  displayName: "Press Release",
  pluralDisplayName: "Press Releases",
  description: "A public-facing press release artifact governed by embargo and attribution invariants.",
  primaryKeyPropertyApiName: "releaseId",
  titlePropertyApiName: "releaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    releaseId: str(),
    headline: str(),
    bodyText: str(),
    embargoLiftDay: ts(),
    proposedAsOfDay: ts(),
    isEmbargoCompliant: bool(),
    scenarioId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttributionRecord = defineObject({
  apiName: "AttributionRecord",
  displayName: "Attribution Record",
  pluralDisplayName: "Attribution Records",
  description: "Traceability record linking claims in a release to verified sources.",
  primaryKeyPropertyApiName: "attributionId",
  titlePropertyApiName: "attributionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attributionId: str(),
    sourceReference: str(),
    claimText: str(),
    verificationStatus: str(),
    verifiedAt: ts(),
    releaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the governor node in the langgraph pipeline.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    rationale: str(),
    humanApprovalRequired: bool(),
    decidedAt: ts(),
    releaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelinePhase = defineObject({
  apiName: "PipelinePhase",
  displayName: "Pipeline Phase",
  pluralDisplayName: "Pipeline Phases",
  description: "A phase in the langgraph StateGraph: intake, advise, govern, decide, commit, or hold.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isActive: bool(),
    startedAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable ledger entry recording a governed action for traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorIdentity: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationScenario = defineObject({
  apiName: "SimulationScenario",
  displayName: "Simulation Scenario",
  pluralDisplayName: "Simulation Scenarios",
  description: "A governed-scenario test case used in the sim harness for refusal and compliance validation.",
  primaryKeyPropertyApiName: "scenarioId",
  titlePropertyApiName: "scenarioId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scenarioId: str(),
    scenarioDescription: str(),
    expectedOutcome: str(),
    isRefusalCase: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkReleaseHasAttribution = defineLink({
  apiName: "releaseHasAttribution",
  one: {
    object: objPressRelease,
    metadata: {
      apiName: "attributionRecords",
      displayName: "attributionRecords",
      pluralDisplayName: "attributionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttributionRecord,
    metadata: {
      apiName: "parentRelease",
      displayName: "parentRelease",
      pluralDisplayName: "parentRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "releaseId",
});

export const linkReleaseTriggersDecision = defineLink({
  apiName: "releaseTriggersDecision",
  one: {
    object: objPressRelease,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "sourceRelease",
      displayName: "sourceRelease",
      pluralDisplayName: "sourceRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "releaseId",
});

export const linkDecisionExecutedInPhase = defineLink({
  apiName: "decisionExecutedInPhase",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "pipelinePhases",
      displayName: "pipelinePhases",
      pluralDisplayName: "pipelinePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelinePhase,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkPhaseRecordedInLedger = defineLink({
  apiName: "phaseRecordedInLedger",
  one: {
    object: objPipelinePhase,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourcePhase",
      displayName: "sourcePhase",
      pluralDisplayName: "sourcePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkScenarioValidatesRelease = defineLink({
  apiName: "scenarioValidatesRelease",
  one: {
    object: objSimulationScenario,
    metadata: {
      apiName: "validatedReleases",
      displayName: "validatedReleases",
      pluralDisplayName: "validatedReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPressRelease,
    metadata: {
      apiName: "testScenario",
      displayName: "testScenario",
      pluralDisplayName: "testScenario",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scenarioId",
});

export const actionRegisterPressRelease = defineCreateObjectAction({
  objectType: objPressRelease,
  apiName: "register-press-release",
  displayName: "Register Press Release",
  description: "Registers a new press release with embargo date and initial attribution requirements.",
  status: "active",
  parameterConfiguration: {
    releaseId: reqStr(),
    headline: reqStr(),
    bodyText: reqStr(),
    embargoLiftDay: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAttribution = defineCreateObjectAction({
  objectType: objAttributionRecord,
  apiName: "verify-attribution",
  displayName: "Verify Attribution",
  description: "Marks an attribution record as verified or rejected with timestamp.",
  status: "active",
  parameterConfiguration: {
    attributionId: reqStr(),
    sourceReference: reqStr(),
    claimText: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "govern-decision",
  displayName: "Govern Decision",
  description: "Produces a commit, hold, or refuse decision through the governor node.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    humanApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePipelinePhase = defineCreateObjectAction({
  objectType: objPipelinePhase,
  apiName: "advance-pipeline-phase",
  displayName: "Advance Pipeline Phase",
  description: "Transitions the langgraph StateGraph to the next phase in the sequence.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSimulationScenario = defineCreateObjectAction({
  objectType: objSimulationScenario,
  apiName: "run-simulation-scenario",
  displayName: "Run Simulation Scenario",
  description: "Executes a governed-scenario test case and records the outcome.",
  status: "active",
  parameterConfiguration: {
    scenarioId: reqStr(),
    scenarioDescription: reqStr(),
    expectedOutcome: reqStr(),
    isRefusalCase: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
