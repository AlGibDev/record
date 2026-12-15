var e=`# {{brand}}

**A profile engine for property and consumers**

*Developer discussion draft · December 2026*

{{brand}} connects a **property profile**, which describes a place and its history, with a **consumer profile**, which holds a person’s authorized activity, preferences, purchases and credentials. A person can act in different roles across different homes.

**Record** connects evidence to those profiles and applies a recipient’s access policy. The same model can supply an eligible permit for public lookup, measurements for a quote or approved property and applicant evidence for financing.

## How data moves through {{brand}}

A connector resolves the subject, records what its source asserted, and attaches dates and permissions. The destination reads only the claims and relationships the policy allows.

\`\`\`mermaid
%% connector-flow | Source data becomes dated claims and relationships. A policy check controls what reaches public, personal and partner views.
flowchart TB
    A["Parcel, permit and listing"] --> C["Connect and attribute"]
    B["Purchases and credentials"] --> C
    C --> D["Claims and relationships"]
    D --> E["Check disclosure policy"]
    E --> F["Public and personal views"]
    E --> G["Named partner case"]
\`\`\`

[Explore the interactive architecture](#architecture)

**What a recipient can verify.** A signature identifies the issuer and detects changes to their statement. Imported and derived facts carry sources and methods. An optional blockchain receipt proves inclusion in a published batch. Personal data stays off-chain.


## The Record protocol

A profile is assembled from **subjects, claims, and relationships**. A connector emits a typed claim or relationship with a source reference, effective and observed times, evidence, and a sharing policy. A permit, a measured dimension, and a consumer’s stated preference can each keep their provenance when displayed together.

**The application case is the unit of sharing.** A versioned template defines what the recipient requires, which sources it accepts, and how fresh the evidence must be. A request binds the recipient, case, and subjects. A grant records what an authorized person approved. The response is an exact, dated snapshot of the values and evidence delivered.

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

Start with one paid window replacement in one service area, with one installer, one capital provider, and one independent manufacturer. An accepted installation adds a signed completion record to the home and a purchase to the consumer’s history, each with its own sharing rules. The manufacturer uses the homeowner-authorized installation evidence in its warranty workflow. Use a lender-hosted handoff for the equity-funded project. Track the lender’s decision, available funds, and payment settlement as distinct events.

### Stack and graph

Use **TypeScript, one Next.js app, and PostgreSQL** for subjects, typed relationships, transactions, and permissions. Add PostGIS when parcel boundaries and service areas matter. Start with named queries for known paths. Prototype **Neo4j** as a rebuildable view of approved relationships if open-ended navigation becomes central. Keep private identity links and live authorization in PostgreSQL. **Apache AGE** is worth testing if graph queries in one database are important and the host supports it. [Neo4j path queries](https://neo4j.com/docs/cypher-manual/current/patterns/reference/variable-length-paths/), [Apache AGE](https://age.apache.org/), [PostGIS](https://postgis.net/)

### Evidence readiness and corrections

Evaluate the quote and warranty templates on demand in TypeScript against authorized rows in PostgreSQL. Show the holder or authorized operator whether the case is ready, a required item is missing, or current evidence cannot be established. Keep the input revisions so a correction can flag affected selections and quotes for review. An agreement keeps the revisions it was accepted against. Material changes use the amendment flow. Accepting a quote, issuing a disclosure, and retrieving it each require a current authority check. Add a background readiness view when repeated checks show a measured need. [Evidence readiness and corrections](https://algibdev.github.io/record/read/evidence/)

### Implement the property vault

Start with the [property vault contract](PROPERTY_VAULT.md). Keep the public ID distinct from private subject aliases. Model transfer, missed handoff and device recovery as separate commands with an expected version, operation ID, approval policy and expiry. Persist the decision and outbox reference together. Reconcile the finalized registry state before applying new authority. Keep recovery of individual encrypted files independently retryable.

Test a canceled closing, a disputed sale and an approved claim without backups. Reconstruct a parcel before and after a split, then prove that successor roles cannot read a sibling’s private records. The synthetic identity registry is a separate implementation from the batch publisher.

Model the recorded version and permission to act separately. On a disputed finalization, store v8, end v7 grants and leave both parties blocked. In a second run, let v8 activate, then complete a sale to v9 while a recovery job is pending. A fresh check at release must stop the obsolete v8 job. [Fault scenarios](PROPERTY_VAULT.md#failure-cases-to-reproduce)

Document who administers the recovery services, where plaintext appears and how an old backup is restored without reactivating revoked keys. Prove independence by removing a provider and by revoking a custodian. An approval count alone gives no assurance about common administrators.

### What blockchain verifies

The installer and manufacturer issue their own signed statements. Live warranty exchange uses private signatures and fresh issuer status. For the synthetic demonstration, Record groups salted commitments into a Merkle tree and publishes one batch root through the existing **Ethereum Attestation Service on Base Sepolia**. An outside verifier checks synthetic inclusion using the exported proof and a public node. The chain carries batch metadata and a root. Personal identities, documents, and grants stay off-chain. A correction can supersede a claim while its old inclusion proof still verifies as historical evidence. [EAS deployments](https://docs.attest.org/docs/quick--start/contracts), [Merkle inclusion proofs](https://www.rfc-editor.org/rfc/rfc9162.html#section-2.1)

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

| Design choice | What informed it |
| --- | --- |
| **Batch signed service receipts** | ProofChain published a home-history design with batch anchors. Record adopts the pattern for eligible installation and warranty statements. |
| **Give the recipient a portable proof** | Commonlands documented a field pilot in which an independent organization used evidence tied to a person and property. Record tests whether an independent manufacturer can use the installer’s record for warranty registration. |
| **Leave loan authority with the lender** | Figure’s Provenance implementation is a separate system for loan assets. Record keeps only a scoped project reference and the lender’s confirmed status. |

The [blockchain precedents](BLOCKCHAIN_PRECEDENTS.md) describe each project’s evidence and sources, including building logbooks, reusable credentials, title and settlement.


## The equity project from quote to warranty

A paid customer testimonial published by Figure describes a $40,000 renovation funded in part by a HELOC. The proposed pilot uses a separate, fictional **$12,000 six-window replacement**. The homeowner accepts a revisioned quote and completes a lender-hosted application. The homeowner pays through the existing rail unless the partner approves direct disbursement. Record tracks the lender decision, available funding, and settled payment separately. [Figure homeowner story](https://www.figure.com/blog/figure-out-40k-home-transformation-with-a-heloc/)

| Where the data lives | What goes there |
| --- | --- |
| **Public web, off-chain** | Eligible permit facts and coverage from the public property view. Publication of a permit follows source terms and says only what the source confirms. |
| **Record, restricted off-chain** | Home and consumer profile links, quote versions, measurements, grant and disclosure records, job photos, acceptance, purchase details, and payment reconciliation. The installer sees the scope, site details and its own payment status. |
| **Lender and payment provider** | The lender keeps underwriting, application documents and the loan ledger. The processor confirms the payment movement. Record keeps scoped references and status as permitted. |
| **Manufacturer’s private warranty package** | The installer’s signed completion statement, fresh issuer status, and the case-specific Record delivery manifest. Borrower financing stays with the lender and the restricted project workflow. |
| **Public Base Sepolia, synthetic data** | One EAS attestation from a Record publisher containing \`batchId\`, \`root\`, \`leafCount\` and \`formatVersion\`. Each eligible signed statement uses its own random salt. Addresses, project prices, identity links, grants and documents stay off-chain. |

### What the manufacturer needs

Agree on the manufacturer’s normal registration workflow before the first live job. Record its accepted installer organizations and signing keys or trust sources, required fields, minimum property binding, and how fresh issuer status must be. Confirm the evidence it ordinarily collects so the pilot can tell which request the signed record replaced. Record those requirements in the versioned \`record.warranty-share/v1\` template for the pilot. [Evidence readiness and corrections](https://algibdev.github.io/record/read/evidence/#first-templates)

Agree on a separate fallback for an installer that closes. Record which source the manufacturer will accept, whether an inspection is needed and how the decision will be recorded. For later transfers, pin the applicable terms edition, transfer count, clock start, required evidence and notice channel. [Warranty decisions after a sale](EVIDENCE_SPEC.md#warranty-decisions-after-a-sale)

| What the manufacturer receives | What it checks |
| --- | --- |
| **Installer’s original signed \`installation.completed\` statement** with the issuing organization, installed models and counts, work date, and the agreed minimum property binding. | Verify the signature on the original bytes against a trusted key. Confirm that the installer is an acceptable issuer for this work and that the product and property details meet the case requirements. |
| **Fresh signed issuer status** for that claim revision. | Check the status signature, revision reference, and expiry. Confirm the statement is current under the agreed policy. A superseded or revoked claim requires review. Stale or unavailable status leaves the check unresolved. |
| **Record-signed delivery manifest** identifying the manufacturer, case, template version, delivery time, and approved claim revision. | Verify Record’s signature and match the package to the intended case and revision. Record checks the case-specific grant and source status at release. The installer’s signature covers the installation facts, and Record’s manifest identifies what it delivered. |

The manufacturer decides whether to register the warranty and issues its own \`warranty.issued\` statement when it does. If it flags a wrong model, the installer issues a superseding claim. Keep the earlier delivery as sent and obtain fresh approval before releasing the corrected package. The live pilot uses private signed evidence. Inclusion proof accompanies the synthetic Base Sepolia fixture.

Record the manufacturer’s decision, whether it relied on the installer’s claim, and any request to collect the same evidence again. The pilot counts reuse when the manufacturer registers the warranty using the authorized claim in place of its usual collection step. [Pilot measures](BUILD_SCOPE.md#measure-pilot-reuse)

The [first-build scope](BUILD_SCOPE.md) sets the order and the acceptance gates. The [blockchain specification](CHAIN_SPEC.md) defines the independent verifier’s inputs and what each result means.
`;export{e as default};