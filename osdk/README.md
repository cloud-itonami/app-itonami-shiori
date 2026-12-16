<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shiori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shiori-v1`
- **Display Name**: Shiori Wellbecoming Relief Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `wellbecomingReliefObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `wellbecomingReliefObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ObservationSignal` (PK: `entityId`) — A public, structural, cohort-level Wellbecoming burden signal ingested from the KSE mesh.
- `ReliefGap` (PK: `entityId`) — A detected structural gap where Wellbecoming relief is insufficient relative to observed burden.
- `ReliefRoute` (PK: `entityId`) — A transparent, operator-gated proposal for addressing a Wellbecoming relief gap.
- `CoverageReport` (PK: `entityId`) — A generated report summarizing Wellbecoming relief coverage across cohorts.
- `DatomEmit` (PK: `entityId`) — A control datom emitted to the KSE mesh for downstream consumption.
- `WellbecomingCohort` (PK: `entityId`) — A structural cohort grouping used for aggregate Wellbecoming analysis.
