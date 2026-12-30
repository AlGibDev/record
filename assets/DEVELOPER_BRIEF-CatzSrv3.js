var e=`# {{brand}}

**{{title}} · Connecting datasets for a decision**

*Developer discussion draft · December 2026*

{{parent}} organizes property history. Each installation links a home, an installer and a date. Personal purchases and financing stay in a separate consumer profile.

**A {{packet}}** is a dated snapshot of evidence approved for one recipient, purpose and case. **[{{review}}](EVIDENCE_SPEC.md#{{reviewAnchor}})** traces a new or revised record to the calculations or decisions that depend on it. Start with one warranty registration. Store the revisions Evergreen says it used separately from the revisions delivered.

## Build a face once

The {{cube}} exposes stable [interfaces](NETWORK_SPEC.md#how-faces-connect) to individual and combined sources. Start with the smallest typed answer. Can the authority’s final inspection be linked to this permit and scope? A short result can support multiple authorized tasks while the full report stays at its source.

{{agent}} can translate a task into a proposed query and explain an answer. The application owns the role, authorized tools and release checks. Keep reads, subscriptions, draft actions and external effects separate. An event can trigger a new evaluation without granting access to a new record. See [agent behavior](NETWORK_SPEC.md#agent-roles-and-triggers).

## Three contracts for extending the network

1. **Publish a dataset.** A contributor maps its own keys, units, revisions and removal signals to shared claims or events. Preserve lineage and coverage. Start with a reviewed file. Add a live connector when freshness or workload calls for it.
2. **Define a decision.** An application names a purpose, required evidence, audience and action. Evaluate permitted records first. A resident can compare appointments privately. A planner receives only reviewed totals under a different policy.
3. **Return a result.** A participant reports the event it can confirm. Keep the selected action, approved disclosure, delivered revisions and actual outcome distinct. A declined request ends one provider’s branch. Record unknown outcomes without guessing why.

For the calendar example, let one source publish appointments and another publish daily capacity. A single query should support date-level comparisons across both. A specific hour requires finer evidence. See the [network specification](NETWORK_SPEC.md#worked-source-mapping) for the fixture and [application routes](NETWORK_SPEC.md#access-for-applications).

Extend the existing claim, relationship and integration tables as use cases earn them. Keep booking, contracting and payment with the systems responsible for them. An external transaction system can contribute an authorized result without giving us its negotiation workflow.

## How data moves through {{brand}}

A connector resolves the subject, records what its source asserted, and attaches dates and permissions. The destination reads only the claims and relationships the policy allows.

\`\`\`mermaid
%% connector-flow | Source data becomes dated claims and relationships. A policy check controls what reaches public, personal and partner views.
flowchart TB
    A["Parcel, permit and listing"] --> C["Connect and attribute"]
    B["Purchases and credentials"] --> C
    C --> D["Dated profiles and relationships"]
    D --> E["Check disclosure policy"]
    E --> F["Public and personal views"]
    E --> G["{{packetTitle}} for one case"]
    E --> H["Private options"]
\`\`\`

[Explore the interactive architecture](#architecture)

**What a recipient can verify.** A signature identifies the issuer and detects changes to their statement. Imported and derived facts carry sources and methods. An optional blockchain receipt proves inclusion in a published batch. Personal data stays off-chain.


## The {{brand}} protocol

A profile is assembled from **subjects, claims, and relationships**. A connector emits a typed claim or relationship with a source reference, effective and observed times, evidence, and a sharing policy. A permit, a measured dimension, and a consumer’s stated preference can each keep their provenance when displayed together.

**Keep permission, delivery and outcome separate.** A versioned template defines required fields, acceptable sources and freshness. A grant records what someone approved. A {{packet}} captures what the service actually delivered. Only the recipient can say what it used. One case can have a corrected delivery and still count as one registration.

Keep existing template IDs such as \`record.warranty-share/v1\`, signing headers and proof inputs stable. The product name is display text. A change to signed bytes would require a separately versioned format.

### Trace one imported fact

A fictional permit import keeps the authority’s case number, issuance date and retrieval date. The connector matches the jurisdiction’s parcel and unit identifiers to a building. The permit and the final inspection remain distinct claims. Ambiguous unit matches go to review before either a public view or a partner case can use them.

| Evidence input | Store with the claim | Useful next check |
| --- | --- | --- |
| Municipal permit | Authority, permit ID, effective date, fetch time, scope and allowed publication | Does the public view describe issuance and coverage accurately? |
| Installer’s field measurement | Stable opening reference, units, measurement date and method | Does the accepted quote pin this measurement revision? |
| Consumer answer | Who supplied it, case and intended use | Is the answer case-only, or can it be added to the private profile? |
| Issuer-signed receipt | Exact signed bytes, issuer and key history, evidence reference and status | Can a second party check authenticity and accept the evidence for its purpose? |

### Example relationship across roles

\`\`\`text title="Professional and personal roles"
Home A -> Inspection -> Inspector role -> Person -> Their own home
\`\`\`

The same person can act professionally on Home A and use their consumer profile for Home B. Verify the link between their identities and separately verify ownership. Permission to see the inspection can end at the professional role.

### Example request for a window quote

\`\`\`json title="Window quote request"
{
  "template": "record.window-quote/v1",
  "caseRef": "quote-case-9m2p",
  "subjects": { "property": "property-for-case-7zct" },
  "optionalRequirements": ["openingPhotos"],
  "expiresAt": "2026-12-15T18:00:00Z"
}
\`\`\`

The authenticated partner receives measurements and scope, plus photos if approved. A preferred installation date stays with this quote. A measured opening can be reused in a later application with a new grant.

### One model, three views

- **Public property lookup.** Show eligible permits, physical characteristics, and source coverage from an explicitly published view.
- **Personal workspace.** Show the person’s homes, purchases, projects, and prior disclosures according to their role and the source’s terms.
- **Private application.** A contractor sees the work scope. An insurer can see an approved installation summary. A lender can request property and applicant evidence. Each co-applicant authorizes their own eligible data. Domain adapters translate authorized data into the recipient’s format. [MISMO mortgage standards](https://www.mismo.org/standards-resources/residential-specifications), [ACORD insurance standards](https://www.acord.org/standards-architecture/acord-data-standards/Property_Casualty_Data_Standards)

> [!WARNING] Check policy before resolving or counting
>
> A public search can leak a private fact through a changed result count, sort position or cache version. Compute results from the public projection and rebuild it only when an eligible public input changes.

Test that rule with a private ownership link. Add or remove the link and compare the public page, result count, sort order and cache version. Each should remain identical.


## The first build

Choose one paid job in one service area, one installer and one independent manufacturer. Use ordinary payment and the existing provider’s settlement confirmation. The signed installation enters the home’s history. The purchase stays in the homeowner’s account. An authorized operator can record the manufacturer’s decision and any request it skipped. Add a capital provider only to test equity financing.

### Stack and graph

Use **TypeScript, one Next.js app, and PostgreSQL** for subjects, typed relationships, transactions, and permissions. Add PostGIS when parcel boundaries and service areas matter. Start with named queries for known paths. Prototype **Neo4j** as a rebuildable view of approved relationships if open-ended navigation becomes central. Keep private identity links and live authorization in PostgreSQL. **Apache AGE** is worth testing if graph queries in one database are important and the host supports it. [Neo4j path queries](https://neo4j.com/docs/cypher-manual/current/patterns/reference/variable-length-paths/), [Apache AGE](https://age.apache.org/), [PostGIS](https://postgis.net/)

### Evidence readiness and corrections

Evaluate the quote and warranty templates on demand in TypeScript against authorized rows in PostgreSQL. Show the holder or authorized operator whether the case is ready, a required item is missing, or current evidence cannot be established. Keep the input revisions so a correction can flag affected selections and quotes for review. An agreement keeps the revisions it was accepted against. Material changes use the amendment flow. Accepting a quote, issuing a disclosure, and retrieving it each require a current authority check. Add a background readiness view when repeated checks show a measured need. [Evidence readiness and corrections](EVIDENCE_SPEC.md)

### Implement the property vault

Run this as a separate synthetic exercise using the [property vault contract](PROPERTY_VAULT.md). Keep the public ID distinct from private subject aliases. Model transfer, missed handoff and device recovery as separate commands with an expected version, operation ID, approval policy and expiry. Persist the decision and outbox reference together. Reconcile the finalized registry state before applying new authority. Keep recovery of individual encrypted files independently retryable.

Test a canceled closing, a disputed sale and an approved claim without backups. Reconstruct a parcel before and after a split, then prove that successor roles cannot read a sibling’s private records. The synthetic identity registry is a separate implementation from the batch publisher.

Model the recorded version and permission to act separately. On a disputed finalization, store v8, end v7 grants and leave both parties blocked. In a second run, let v8 activate, then complete a sale to v9 while a recovery job is pending. A fresh check at release must stop the obsolete v8 job. [Fault scenarios](PROPERTY_VAULT.md#failure-cases-to-reproduce)

Document who administers the recovery services, where plaintext appears and how an old backup is restored without reactivating revoked keys. Prove independence by removing a provider and by revoking a custodian. An approval count alone gives no assurance about common administrators.

### What blockchain verifies

The installer and manufacturer issue their own signed statements. Live warranty exchange uses private signatures and fresh issuer status. For the synthetic demonstration, {{brand}} groups salted commitments into a Merkle tree and publishes one batch root through the existing **Ethereum Attestation Service on Base Sepolia**. An outside verifier checks synthetic inclusion using the exported proof and a public node. The chain carries batch metadata and a root. Personal identities, documents, and grants stay off-chain. A correction can supersede a claim while its old inclusion proof still verifies as historical evidence. [EAS deployments](https://docs.attest.org/docs/quick--start/contracts), [Merkle inclusion proofs](https://www.rfc-editor.org/rfc/rfc9162.html#section-2.1)

Use OpenID for Verifiable Presentations for wallet-based credential sharing when a receiving partner supports it. [OpenID4VP](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html)

**Status.** The architecture and proof format are specified. The Merkle commitment format was checked locally, and the deployed EAS contracts were confirmed via Base Sepolia RPC. Publishing and independently verifying the first {{brand}} proof is an implementation milestone.

### What we’d like engineers to pressure-test

1. Which home facts can a product seller, contractor, and funding partner reuse, and which answers belong to a single case?
2. Can we correct a mistaken identity link or revoke a grant without exposing the private relationship through a search or count?
3. Can the manufacturer register a warranty using the installer’s approved claim and skip its usual collection of the same evidence?
4. When a measurement changes, can the installer find the affected quote and retain the exact agreement the homeowner accepted?


## Research and references

Existing systems offer examples for individual parts of the design. {{brand}}’s hypothesis is that the same source-attributed evidence can travel across independent providers and applications under the right permissions.

- **Otto** describes a persistent home record where one person can hold different roles across properties. Its founder’s case study is the closest property-model reference and identifies the product as a private beta. [Otto case study](https://www.evantaurins.com/work/otto#homes-are-multiplayer)
- **Hometap** combines home-equity insights, improvement estimates, and partner offers. **HomeBinder** gives inspectors a way to create and transfer a homeowner’s record. These are precedents for using home information in financial and service workflows. [Hometap FAQs](https://www.hometap.com/faqs), [HomeBinder inspector workflow](https://pages.homebinder.com/inspector-help-center)
- **HL7 FHIR** links practitioner and patient records to the same person and tracks confidence in that link. Its guidance calls out that the link can expose private information. [FHIR Person](https://hl7.org/fhir/R5/person.html)
- **GS1 EPCIS** models an item being associated with a location or parent. Borrow that pattern for physical changes. The window opening stays in place as installed units come and go. [GS1 EPCIS](https://ref.gs1.org/standards/epcis/2.0.1/#page=96)
- **IATA ONE Record** shows how parties can share a view while sources govern data. **Open Banking** makes the purpose, scope, expiry, and revocation of access explicit. [IATA ONE Record](https://www.iata.org/en/programs/cargo/e/one-record), [Open Banking consent](https://standards.openbanking.org.uk/customer-experience-guidelines/dashboards/ais-consent-dashboard-revocation-refresh/latest/)


## Blockchain precedents and what we adopt

\`\`\`mermaid
%% evidence-publication | An issuer signs a statement. A named recipient gets approved evidence and an inclusion path, while the public registry receives a batch root.
flowchart TB
    A["Issuer signs statement"] --> B["Private evidence"]
    B --> C["Authorized recipient"]
    B --> D["Salted batch"]
    D --> E["Public batch root"]
    E -.-> C
\`\`\`

| Design choice | What informed it |
| --- | --- |
| **Batch signed service receipts** | ProofChain published a home-history design with batch anchors. {{brand}} adopts the pattern for eligible installation and warranty statements. |
| **Give the recipient a portable proof** | Commonlands documented a field pilot in which an independent organization used evidence tied to a person and property. {{brand}} tests whether an independent manufacturer can use the installer’s record for warranty registration. |
| **Leave loan authority with the lender** | Figure’s Provenance implementation is a separate system for loan assets. {{brand}} keeps only a scoped project reference and the lender’s confirmed status. |

The [blockchain precedents](BLOCKCHAIN_PRECEDENTS.md) describe each project’s evidence and sources, including building logbooks, reusable credentials, title and settlement.


## The equity project from quote to warranty

A paid customer testimonial published by Figure describes a $40,000 renovation funded in part by a HELOC. The optional equity example uses a separate, fictional **$12,000 six-window replacement**. The homeowner accepts a revisioned quote and completes a lender-hosted application. The homeowner pays through the existing rail unless the partner approves direct disbursement. {{brand}} tracks the lender decision, available funding, and settled payment separately. [Figure homeowner story](https://www.figure.com/blog/figure-out-40k-home-transformation-with-a-heloc/)

| Where the data lives | What goes there |
| --- | --- |
| **Public web, off-chain** | Eligible permit facts and coverage from the public property view. Publication of a permit follows source terms and says only what the source confirms. |
| **{{brand}}, restricted off-chain** | Home and consumer profile links, quote versions, measurements, grant and disclosure records, job photos, acceptance, purchase details, and payment reconciliation. The installer sees the scope, site details and its own payment status. |
| **Lender and payment provider** | The lender keeps underwriting, application documents and the loan ledger. The processor confirms the payment movement. {{brand}} keeps scoped references and status as permitted. |
| **Manufacturer’s private warranty package** | The installer’s signed completion statement, fresh issuer status, and the case-specific {{brand}} delivery manifest. Borrower financing stays with the lender and the restricted project workflow. |
| **Public Base Sepolia, synthetic data** | One EAS attestation from a publisher for {{brand}} containing \`batchId\`, \`root\`, \`leafCount\` and \`formatVersion\`. Each eligible signed statement uses its own random salt. Addresses, project prices, identity links, grants and documents stay off-chain. |

### What the manufacturer needs

Start with one job and one product family. Ask the manufacturer which usual request an installer’s statement would replace. If an order lookup already answers it, stop this test. These public examples describe intake. Acceptance of {{brand}} would need separate confirmation.

| Requirement | Source | Purpose | Can stay outside {{brand}} |
| --- | --- | --- | --- |
| Order number, installation date, collection and counts | [Simonton registration form](https://www.simonton.com/support/warranty-information/register-your-window-and-door-warranty/) | Identify the order and installed products. | The homeowner can enter personal details directly with Simonton. |
| Sales order and line number | [Milgard service guidance](https://www.milgard.com/frequently-asked-questions) | Identify a window for service. Milgard treats registration as optional for coverage. | The manufacturer can keep the full service file. |

For the [fictional registration](EVIDENCE_SPEC.md#one-registration-request), confirm accepted installers and keys, required identifiers, minimum home match and maximum status age in \`record.warranty-share/v1\`. Agree on a delivery channel and how the manufacturer will confirm reliance or a repeat request.

The manufacturer checks the original \`installation.completed\` signature, fresh signed status and {{brand}}’s delivery manifest against the approved case. It issues \`warranty.issued\` on registration. A correction needs a new installer statement and fresh approval. [Disclosure contract](PROFILE_SPEC.md#manufacturer-warranty-disclosure) · [Pilot measures](BUILD_SCOPE.md#measure-pilot-reuse)

Agree separately on alternatives if the installer closes. For later transfers confirm the product terms, permitted transfer count, evidence, deadline and notice channel. [Warranty decisions after a sale](EVIDENCE_SPEC.md#warranty-decisions-after-a-sale)

The [first-build scope](BUILD_SCOPE.md) sets the order and the acceptance gates. The [blockchain specification](CHAIN_SPEC.md) defines the independent verifier’s inputs and what each result means.
`;export{e as default};