<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-icc — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-icc-v1`
- **Display Name**: OpenICC Autonomous Procedure Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `openiccProcedureBotsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `openiccProcedureBotsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CaseRecord` (PK: `entityId`) — A single criminal matter entering the ICC analytic pipeline, carrying the factual assertions, jurisdictional triggers, and admissibility posture assembled by the examiner, elements
- `ProcedureBot` (PK: `entityId`) — An autonomous agent responsible for a specific analytic task within the ICC pipeline, mapped to one of the four ICC organs or the defence function.
- `CharterGate` (PK: `entityId`) — A governance gate that a case record must pass through before proceeding to the next pipeline stage, encoding the fourteen constitutional checks defined in the openicc charter.
- `ConsensusQuorum` (PK: `entityId`) — A deliberative body convened by the assembly bot to authorise public naming under Article 112, the only quorum permitted to release identified information.
- `GovernorState` (PK: `entityId`) — The independent governor process that monitors all nine bots and fourteen gates, enforcing the execution-mode transition from VALIDATE_ONLY to VALIDATE_AND_EXECUTE.
- `StatuteArticle` (PK: `entityId`) — A single article of the Rome Statute registered in the ontology, used to bind bots to their authorised analytic scope and to validate gate evaluations against statutory text.
