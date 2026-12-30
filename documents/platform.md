# Cube

*Proposed platform architecture · December 2026*

**NIC · Neighborhood Intelligence Cube** starts with one handoff. A homeowner approves a signed installation receipt for a manufacturer’s warranty case. Cube supplies the property history. Cube checks authority, delivers the approved evidence and saves the recipient’s response. The [first build](build.md) can use a manually matched job and the manufacturer’s existing process.

The proposed data network connects multiple publishers and applications. A dataset can serve several decisions. Each decision has a named audience, authorized inputs, an explanation, an action and a source responsible for reporting the result. The [network specification](network.md) defines these contracts. This document describes their shared storage, exchange and optional commerce services.

A participant can publish a permitted schedule without running orders here. A developer can query authorized service coverage without storing the homeowner’s profile. Existing provider systems can report outcomes without moving their negotiation or payment workflows.


## The Cube as a set of interfaces

Each [face](network.md#how-faces-connect) advertises a small set of permitted reads, events and actions. Compose faces by explicit identifiers and accepted relationships. Keep individual source histories intact. A case-specific application and the NIC agent use the same permission checks. A different professional role changes which faces and tools the service exposes. It creates no new authority.

## Design around the homeowner’s next job

[Explore the interactive architecture](../#architecture)

```mermaid
%% project-lifecycle | The project tracks agreement, work acceptance, funding and settlement. The manufacturer uses the signed installation record for its own warranty decision.
flowchart TB
    A["Home and component"] --> B["Scope and quote"]
    B --> C["Accepted agreement"]
    D["Funding available"] --> E["Payment request"]
    C --> E
    E --> F["Rail confirms settlement"]
    C --> G["Work accepted"]
    G --> H["Installer signs installation record"]
    H --> I["Manufacturer decides warranty under approved grant"]
    H --> A
    I -->|"Registered warranty"| A
```

| Use case | Inputs used for fit | What the transaction produces |
| --- | --- | --- |
| Paint | Room, square footage, surface, finish, color and prior product | Retail order for paint and supplies, or a painter’s site-specific quote and work order |
| Upholstery | Furniture item, dimensions, photos, fabric preference and pickup availability | A quote for reupholstery with measured scope and pickup or a retail order for a replacement item |
| Windows | Window openings, ownership authority, site measurements, product configuration and local provider coverage | Survey, signed scope, installation milestones, funding where applicable, installed-unit record and warranty |
| Insurance | Owner-authorized property facts, relevant improvements and information requested for the application | Referral or application to a licensed partner. The carrier or authorized producer supplies the quote and confirms if and when coverage binds. [ACORD homeowners quote standards](https://www.acord.org/standards-architecture/acord-data-standards/Property_Casualty_Data_Standards), [NAIC producer licensing](https://content.naic.org/insurance-topics/producer-licensing) |

Start with window replacement. Physical fit, local installer coverage, an exact quote revision, a change order and a warranty all fit within one project. Begin with an eligible installer’s site-measured quote, then add a lender handoff when the partner can supply the required statuses.

## Domain model

- **Property** represents the location a homeowner manages. It links to parcels, buildings, units, addresses and geometry through dated relationships. A street address is a lookup input. A condominium owner can manage their unit while the association controls a common roof. [RESO Universal Parcel Identifier](https://www.reso.org/universal-parcel-identifier/)
- **Space** represents a room, facade or other physical area. A **component** is an opening, surface, appliance or other physical item. A window opening persists when the installed window is replaced. An appliance can move between homes and has its own external model or serial identifiers when available.
- **Party** represents a person or organization. A **household** is a group with dated memberships. An **account** authenticates an actor. A **role** describes a relationship to a particular property or transaction, such as owner, occupant, authorized delegate, installer, insurer or capital provider. The system checks authority for each action. Occupancy, ownership, permission to order work and eligibility to pledge collateral require distinct evidence.
- **Claim** is a source’s assertion about a subject at a time. Example claims include assessed value, an MLS asking price, an insurer’s roof question, a homeowner’s window photo and an installer’s measured opening. **Evidence** supports a claim. Source, method, dates, verification status, permitted uses and correction history travel with it. Multiple sources can disagree. Preserve both and select using the policy for that use case.
- **Dataset** identifies a versioned collection from a publisher. Record the key, mapping, coverage, freshness, purpose restrictions, revision stream and steward. A source can support several applications.
- **Activity** is an observed interaction. A **need** is a possible task with its origin attached. **Intent** records the outcome an actor explicitly wants within stated constraints and dates. A **project** groups related work. One intent can reach multiple providers. A search alone creates no confirmed intent or right to contact.
- **Opportunity** is an explained possible action for an audience. A rule compares allowed evidence with requirements and current capabilities. Keep the inputs, rule and expiry. Contact, disclosure and acceptance need separate decisions.
- **Commercial events** preserve requests, revisions, decisions, withdrawals and fulfillment with their source, actor role and time. An **outcome** belongs to a particular decision. An installer’s decline leaves other requests open.
- **Catalog item**, **variant** and **service capability** describe what partners can sell or do. An **offer** packages commercial terms. A **quote** is a versioned offer scoped to a project, location and recipient. An **agreement** records who accepted a particular revision. An **order** organizes fulfillment of the agreement, with separate line items, work orders and milestones. Stock, supplier price, labor, freight, permit fees, taxes, expiry and cancellation terms have distinct fields.

## PostgreSQL reference architecture

Keep state, authority, money and identity links in relational columns. Use `jsonb` for typed claim payloads, source data and category-specific quote fields. Store files separately in an encrypted object store and authorize each retrieval. Use TypeScript for the application and workers, with PostgreSQL and PostGIS for persistence and spatial queries. [PostGIS](https://postgis.net/)

Give the public property projection its own data access, search index and cache policy. Keep personal and financial views behind their separate authorization checks. [PostgreSQL row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)

| Concern | Relations | Storage and invariants |
| --- | --- | --- |
| Identity and home | `parties`, `accounts`, `households`, `household_memberships`, `subjects`, `subject_identifiers`, `subject_relationships`, `spaces`, `components`, `property_roles` | Canonical subject ID plus namespaced source keys. Keep links from a source-scoped professional role to a person restricted, evidence-backed, and correctable. Preserve the role and organization in effect when work occurred. A household role scopes to a property or project and carries verified authority for action when required. [Professional and homeowner identity](profiles.md#when-a-professional-is-also-a-homeowner) |
| Property vault | `property_bindings`, `controller_versions`, `control_cases`, `authority_holds`, `lineage_edges`, `key_envelopes`, `registry_operations` | Reserve the source binding and expected version. Persist private review evidence and an outbox reference. Scope grants to the active controller version. [Vault contract](vault.md) |
| Warranty | `product_installations`, `warranty_terms`, `warranty_cases`, `notice_receipts` | Link the opening, product and component to dated terms. Store the applicable triggering event, notice deadline and receipt separately from the service decision. |
| Claims and profiles | `claims`, `claim_evidence`, `evidence`, `claim_resolutions`, `profile_views`, `activity_events`, `needs` | Store observed and effective times separately. Claims can supersede earlier ones. Version resolver policies. Retain only the permitted scope and duration. Scoped resolution selects eligible claims before filtering, search or aggregation. |
| Dataset registry | `datasets`, `dataset_versions`, `source_mappings`, `source_use_policies`, `import_runs` | Pin the publisher, schema, effective rights, coverage and last complete watermark. Preserve source keys and revisions on claims. |
| Intent and opportunities | `intents`, `intent_revisions`, `opportunity_rules`, `opportunity_evaluations`, `evaluation_inputs` | Scope to actor, purpose and active revision. Store reusable evaluations only when needed. Invalidate them on withdrawal, correction or expiry. |
| Commercial history | `commercial_events`, `decision_outcomes` | Reference inbound events or local commands and the authoritative domain revision. Deduplicate by connection and event ID. Keep late results and cutoff dates separate. |
| Catalog and providers | `organizations`, `provider_capabilities`, `service_areas`, `provider_credential_checks`, `catalog_items`, `variants`, `offers`, `external_references` | Geography, category, availability and credentials are independent checks. Map ordinary retail products to GTIN or supplier SKU when present. Provider-specific service identifiers remain namespaced. [Google product variant vocabulary](https://developers.google.com/search/docs/appearance/structured-data/product-variants/) |
| Projects and sales | `projects`, `quote_requests`, `quotes`, `quote_revisions`, `quote_lines`, `agreements`, `orders`, `order_lines`, `work_orders`, `milestones`, `change_orders`, `returns`, `disputes` | Store the evidence revision references used by the quote. Snapshot terms, seller, currency and tax at acceptance. Unique accepted revision per contracting intent. A material scope or price change creates a signed amendment and any additional spending approval. [Measurement correction rules](evidence.md#correct-a-measurement) |
| Equity and funds | `equity_snapshots`, `funding_applications`, `funding_agreements`, `funding_authorizations`, `order_allocations`, `payment_attempts`, `transfers`, `refunds`, `journal_entries`, `journal_lines`, `reconciliation_items` | Partner external IDs are unique within a connection. Monetary values are integer minor units with explicit currency. A balanced, append-only journal records financial movements Cube is responsible for tracking. Provider balances reconcile to independent statements. |
| Disclosure and proofs | `access_grants`, `disclosures`, `issuer_keys`, `attestations`, `anchor_batches`, `anchor_members`, `anchor_transactions` | Recipient, fields, subject, purpose and expiry scope each grant. Store status and issuer-key history and keep proof bytes as long as policy allows. Anchor membership stays off-chain. |
| Integration | `partner_connections`, `commands`, `inbound_events`, `outbox_events`, `delivery_attempts` | A mutation writes its state and outbox event in the same database transaction. Unique operation keys and provider event IDs prevent duplicate effects. Append external observations and reconcile mismatches. |

Use foreign keys for referenced subjects and version checks for concurrent changes. Index spatial boundaries with GiST and index lookup paths for `(subject_id, claim_type, effective_at)`, provider coverage and tenant-scoped external IDs.

Enforce tenant isolation with database row security and apply field and purpose rules in the application. Compute `home_profile`, `household_profile`, `provider_profile` and `project_profile` from authorized claims and relationships. Suppliers get project-scoped references. Keep marketing permissions separate from transaction permissions and private activity outside underwriting, insurance eligibility and partner access by default.

The network tables describe the expansion path. The pilot needs only a receipt, case, delivery, reliance references and decision beside existing job records. Keep one authoritative record for each quote, agreement and payment. Events reference those records so an import cannot duplicate an order or move money.

### Enrichment and matching

1. **Identify.** Normalize addresses and maintain local parcel, building, and unit identifiers. Auto-link unambiguous matches inside the relevant jurisdiction. Send low-confidence matches and conflicting unit identities to review. An incorrect parcel match can affect quote scope, insurance or collateral, so preserve the matching rationale and its version.
2. **Enrich.** Ingest permit, assessor and geographic feeds, licensed listing and valuation feeds, homeowner edits and evidence produced during service. Each source defines allowed display, downstream disclosure and retention. Use purpose-specific precedence. An installer’s field measurement is useful for fabrication. A portal estimate is useful for early planning. Preserve measurements with units, tolerance, collection method and the component they describe.
3. **Suggest.** A home component’s service interval, a confirmed condition or an explicit saved project can generate a need candidate with a reason and timestamp. Inferred values carry model and source lineage. A homeowner can correct, dismiss or confirm them. Suggestions can use the user’s own preferences within their authorized use. A recommendation changes neither a lender decision nor a carrier’s rating inputs.
4. **Connect.** Filter providers by category, service area, availability and required credentials before ranking by fit, lead time and homeowner preferences. Preserve a rank explanation and label paid placement when used. At the homeowner’s request, send the selected provider only the quote fields needed for its stage. Obtain separate authority for a site visit, disclosure to another provider or marketing outreach.
5. **Close the loop.** Preserve the installer’s work claim and the manufacturer’s warranty claim with their respective issuers and revisions. Link them to the home and project alongside quote and invoice references. The customer can see and dispute added facts. Future owners can receive eligible property claims under a new authorization. The previous household’s activity and financing stay private.

## Cube exchange protocol

The [public and private profile protocol](profiles.md) defines subject references, request templates, per-case authority, and the exact disclosure boundary for partner applications.

Use versioned JSON Schemas and HTTPS commands described with OpenAPI. Send asynchronous events in a CloudEvents envelope on authorized partner subscriptions. An event describes an occurrence and references the affected resource. An authenticated resource request returns the recipient’s permitted fields. Unknown optional fields can be ignored within a version. Breaking semantic changes require a new schema version. [JSON Schema](https://json-schema.org/specification), [OpenAPI](https://spec.openapis.org/oas/), [CloudEvents](https://cloudevents.io/)

| Command or read | Contract |
| --- | --- |
| `POST /v1/control-cases` | Open a private transfer, claim or device replacement case. Intake creates a tracking reference. Only a verified signal can impose a hold. |
| `POST /v1/recovery-requests` | Request recovery for an eligible file revision under the active controller version and recipient encryption key. Return a scoped result for this revision alone. |
| `POST /v1/claims` and `POST /v1/profile-queries` | Submit source-attributed claims or request a named projection with subject, purpose, effective time and requested fields. Authentication determines who can publish or read. |
| [Network operations](network.md#access-for-applications) | Discover eligible datasets, record goals, query private options and receive scoped outcomes. Matching never sends a request. |
| `POST /v1/projects` and `POST /v1/projects/{id}/quote-requests` | Open a scoped project and ask chosen providers for quotes. Only share the details authorized for that request. |
| `POST /v1/quotes/{id}/revisions` and `POST /v1/quote-revisions/{id}/acceptances` | Submit a project quote or accept one exact version. Before accepting, check scope, actor authority, validity, availability, signed terms and agreed cancellation rules. |
| `POST /v1/orders/{id}/funding-requests` and `POST /v1/orders/{id}/payment-allocations` | Start a partner funding flow or apply an approved payment source to an agreement. Return permitted amounts and next actions. Provider capability determines whether funds can be drawn, reserved or disbursed for that order. |
| `POST /v1/work-orders/{id}/milestones/{milestoneId}/submissions` | Receive evidence from an authorized provider. Homeowner acceptance or dispute is a separate recorded action. Source evidence persists according to retention terms. |
| `POST /v1/disclosure-requests` | Ask an authorized holder to share evidence for a named recipient and case. The approved warranty delivery contains signed private evidence and the delivery manifest. [Warranty disclosure](profiles.md#manufacturer-warranty-disclosure) |
| `GET /v1/attestations/{id}/proof` | Fetch an inclusion proof for an authorized or publicly disclosable published attestation. The pilot exercises proof retrieval with synthetic Base Sepolia records. [Blockchain design](chain.md) |

Every mutation accepts an `Idempotency-Key`. Store the organization, action, key and request hash. Return the saved outcome for an identical replay and `409` if the same key is reused with a changed body. An external operation returns `202` with an operation ID and status location. Use machine-readable errors for stale versions and expired grants.

Verify webhook signatures, deduplicate events per connection and handle out-of-order delivery. Fetch the authoritative state when an event lacks a version. Use OpenID4VP and DCQL for private credential requests. [ServiceTitan webhook verification](https://developer.servicetitan.io/docs/getting-started/webhooks), [OpenID4VP](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html)

An illustrative request for a provider’s first project view carries only the fields required to scope the job. The server resolves the grant, including recipient and expiry, against the authenticated connection and current project state.

```json title="Provider project request"
{
  "template": "record.window-quote/v1",
  "projectRef": "project_7zct",
  "purpose": "quote_preparation",
  "requestedFields": ["component.opening_dimensions", "component.installation_constraints", "property.service_region"]
}
```

Events such as `record.quote.accepted.v1`, `record.work.milestone-accepted.v1` and `record.payment.settled.v1` carry an opaque resource reference, the resource version and the occurrence time. Finance and commerce integrations subscribe to the events in their authority. An installer receiving `payment.settled` can read its remittance details without seeing the borrower’s funding application, income or available credit.

### Apply a change of control

Lock the verified subject and expected version when reserving an operation. Give each hold a separate ID, scope, evidence reference, reviewer and escalation time. Record the effective event, first verified signal, registry finality and local application separately. A delayed signal triggers review of releases between the event and the hold.

Apply a finalized change and retire superseded sessions, links and grants in one transaction. Preserve concurrent holds. A recorded binding can remain suspended. Each retrieval and recovery worker checks the current version, approvals, policy, destination and holds again at release. A stale job cannot carry a grant into the next sale. [Cancellation during submission](vault.md#when-cancellation-arrives-late)

## Equity and commerce lifecycle

**Estimated equity** is a dated estimate based on a stated valuation method and known debt or lien information. Show coverage gaps and unavailable inputs. **Funding agreement** is the contract granted by a capital provider. **Funding authorization** is approval to apply eligible funds to an allowed purpose, up to a limit, under stated conditions. **Payment** is an actual movement of money. The product can use the same project and order flow for an existing HELOC draw, new financing, an equity contract, or ordinary payment. Each instrument keeps its own contract, servicing and rules. [CFPB home equity loans and HELOCs](https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-home-equity-loan-and-a-home-equity-line-of-credit-heloc-en-247/), [CFPB home equity contracts](https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-home-equity-contracts-market-overview/)

The initial capital-provider adapter assumes an external provider is the source of truth for approvals and balances. Capabilities must be explicit. Examples include a borrower handoff, an approved funding reference, a full initial draw, merchant disbursement, staged disbursement and reversal. Use only supported operations that the partner contract permits. The partner returns restrictions and release conditions. Country, state, contracting channel and product policy determine the scheduling and release gates. The project records their source and evaluation rather than having the installer compute credit eligibility or release timing. [Figure partner integration](https://www.figure.com/partner-heloc/affiliates-and-apis/), [GreenSky authorized progress payments](https://www.greensky.com/merchant-faq/), [CFPB Regulation Z rescission provision](https://www.consumerfinance.gov/rules-policy/regulations/1026/15/), [California home improvement contract guidance](https://www.cslb.ca.gov/consumers/hire_a_contractor/Contracts_And_Binding_Agreements.aspx)

Track the quote, funding, work and payment independently. A project can have an accepted quote and funds still pending. A payment can be submitted while settlement is pending. Even after a refund settles, the lender may still need to update its servicing ledger.

Use durable operation IDs and provider idempotency keys. Lock funding authorization and allocation rows before committing amounts. Reconcile each provider-confirmed movement against the journal. Keep an uncertain result pending until the provider confirms it, and record processor refunds, payout reversals and lender credits as distinct movements. [Marketplace transfer reversals](https://docs.stripe.com/api/transfer_reversals)

| Lifecycle | Representative states | Authority for consequential transitions |
| --- | --- | --- |
| Quote and agreement | Draft → offered → accepted, superseded or expired | A verified party accepts one current revision. Supplier amendments preserve the accepted original. |
| Funding | Application created → provider decision → usable, expired or suspended | The capital provider sets availability. Completed disclosures, holds and release conditions are tracked independently. |
| Work | Awaiting start → active → submitted → accepted or disputed | The work provider submits evidence. The authorized customer or a contractually designated reviewer accepts it. A dispute holds the affected unpaid milestone. |
| Payment | Requested → authorized → submitted → settled, failed or pending reconciliation | A rail confirms the movement. Refunds and reversals are linked compensating records. |
| Warranty case | Pending → registered or declined | The manufacturer decides registration. Cube tracks its decision and the version of the installation evidence it relied on. |

### Example from measurement to warranty

This fictional project includes optional equity financing and a later sale. An ordinary payment skips the lending steps. The first pilot ends at the manufacturer’s registration decision.

1. **Measure the openings.** The homeowner selects six openings and asks for replacement quotes. An installer records dimensions and any unresolved conditions. Cube exposes only the minimum relevant profile data to that installer.
2. **Accept the scope.** The installer issues a site-measured quote for $12,000, with fabrication and acceptance milestones. The homeowner signs the exact revision, chooses an eligible funding option and completes the partner flow. Cube displays quoted price separately from financing cost.
3. **Confirm available funds.** The capital provider confirms usable funding and conditions. If the funding agreement supports milestone draws, approved amounts are allocated against the order. A payment request links the signed agreement, actual payee, approved milestone and amount. Fabrication and release follow the applicable contract gates.
4. **Approve changes.** An unexpected opening repair raises the quote by $900. The installer submits a change order. Execution of additional scope requires a separate acceptance and funding approval or payment choice. The original agreement still explains the initial commitment.
5. **Complete the work.** The installer signs `installation.completed` with its organization, the work date, installed models and counts, and the agreed minimum property binding. The homeowner can accept or dispute line items. The payment rail reports settlement independently.
6. **Share for warranty registration.** The homeowner approves a packet for the independent manufacturer’s warranty case. The manufacturer verifies the approved package and decides whether to register. It signs its own warranty statement if registration succeeds.
7. **Carry eligible history forward.** After a [confirmed sale](vault.md#transfer-at-closing) or [reviewed claim](vault.md#claim-a-home-without-a-handoff), activate fresh buyer keys only when all required checks pass. Evaluate each eligible record independently. The seller’s personal data, payment history and account authorizations remain scoped to the seller. Warranty transfer eligibility follows the issuer’s terms. [Follow one window](platform.md#one-window-over-time).

### Record the manufacturer’s decision

Open one case per live job. The homeowner approves a specific installation revision under `record.warranty-share/v1`. Cube timestamps delivery of the [approved packet](profiles.md#manufacturer-warranty-disclosure).

An authenticated callback or authorized operator records the manufacturer’s dated decision. Keep pending or declined cases without creating a warranty. For a registration, link the manufacturer’s signed `warranty.issued` when received. Registration alone never decides a later repair. [What the homeowner keeps](profiles.md#what-the-homeowner-keeps)

Record which approved revision the manufacturer relied on, which request it skipped and any repeat request with its reason. Preserve the original delivery and obtain fresh approval for corrections. Count the case once across retries. Test private delivery while the public node is offline. [Pilot measures](build.md#measure-pilot-reuse) · [Separate proof exercise](chain.md#what-the-first-blockchain-demo-must-prove)

### One window over time

W03 is the kitchen opening at 24 Juniper Point in the [six-window job](evidence.md#one-registration-request). Only authorized participants see product references. Later work here leaves the other five windows unchanged.

| Event | Responsible party | What changes | Next action |
| --- | --- | --- | --- |
| Inspection | Inspector | Reports a cracked frame at W03. | Owner requests a quote. |
| Measurement | Northline Glass | Records the opening dimensions. | Owner accepts the measured scope. |
| Installation | Northline Glass | Signs for U1 at W03. The label matches order 700042, line 003. | Close the finding only after the inspector confirms resolution. |
| Registration | Evergreen Windows | Returns REG-42 for case WR-7k4. | Owner keeps the service reference. |
| Sale | Independent closing partner | Confirms the transfer of ownership. | Buyer requests eligible records and checks [transfer terms](vault.md#when-a-warranty-follows-the-home). |
| Leak eight years after installation | Buyer | Reports a new issue at W03. | Check the label and request a manufacturer assessment. |
| Service decision | Manufacturer | Identifies U1 and requests an inspection. | Technician checks the leak before quoting work. |
| Repair | Technician | Documents a dated sash repair on U1. | Owner keeps the service report. |

If the technician replaces the entire window instead, end U1’s association and record U2 at W03. Neither the sale nor service counts as another first registration.

### Reconcile a delayed payment

For the $12,000 project, suppose the rail times out on the first payment submission. Keep the attempted movement pending with its operation ID and original idempotency key. A second callback for the same provider event should leave the journal unchanged. If the rail confirms settlement before an older authorization event arrives, attach that event as history without rolling the payment back. Compare the provider’s statement, the internal allocation and the expected payee before closing the exception.

Store the $900 change as an amendment with its own authority and funding source. The original quote, the approved change, the installer’s work acceptance and confirmed settlements should remain independently legible in the project history.

## Launch and verification

Start with one paid job in one service area, one installer and one independent manufacturer. An ordinary payment through the existing provider supplies settlement confirmation. An authorized operator can record the manufacturer’s response without a second portal. Add a capital provider only for the equity example. Vault and publication tests use separate synthetic projects.

Reserve commerce, field service and licensed insurance integrations for specific partner needs. [Shopify fulfillment interfaces](https://shopify.dev/docs/apps/build/orders-fulfillment/order-management-apps/build-fulfillment-solutions), [ServiceTitan estimates and sales](https://help.servicetitan.com/v1/docs/estimates-and-sales)

Measure quote turnaround, signed conversion, contribution margin after returns and support, funding completion, settlement errors and manufacturer-confirmed warranty reuse. Rehearse duplicate callbacks, replayed acceptance, disputed work, extra scope, charge reversals, owner transfers and expired authorization before adding another category.

Before the first job, choose the jurisdiction and clarify merchant responsibilities and manufacturer acceptance and reporting. Decide the equity instrument and finance liability with a lending partner if that trial proceeds. Choose an outside verifier separately for the synthetic proof.
