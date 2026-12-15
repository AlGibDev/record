var e=`# {{brand}} first build

**Architecture decision brief · December 2026**

Follow one paid window replacement from the accepted quote through the manufacturer’s warranty decision. Use one installer, one service area, one payment provider, one capital provider for the equity handoff, and one independent manufacturer. An ordinary-payment job can rehearse the same installation and warranty workflow before the lender integration is ready. Track it as ordinary payment in the pilot.

> [!NOTE] Release boundary
>
> Live projects use the existing payment rail and private signed installation evidence. The Base Sepolia demonstration uses fictional records and a public batch commitment.

## Order of implementation

<!-- reader:steps -->

1. **Agree on the warranty workflow.** Confirm what the manufacturer accepts and how it reports reliance and repeat requests.
2. **Resolve a property.** Import a single local dataset with known coverage and review ambiguous matches.
3. **Check readiness.** Evaluate the quote and warranty templates on demand and retain the measurement revisions used in the quote.
4. **Run a real handoff.** Record the accepted scope and the lender and payment provider’s distinct statuses. Deliver authorized installation evidence and capture the manufacturer’s warranty decision.
5. **Exercise recovery.** Replay acceptance, payment callbacks, and delivery. Rehearse a disputed milestone, a revoked share, a corrected measurement, and a superseding claim.
6. **Demonstrate independent inclusion.** Publish a synthetic batch and verify it from a separate client using the exported package and a public node.

## Warranty handoff

Before the first live job, confirm the manufacturer’s accepted installers and trust sources, required product and property fields, issuer status freshness, normal collection step, and how it will report decisions. Use its requirements in \`record.warranty-share/v1\`. [Manufacturer acceptance contract](DEVELOPER_BRIEF.md#what-the-manufacturer-needs)

1. **Issue the evidence.** The installer signs \`installation.completed\` with its identity, installed models and counts, work date, and the agreed minimum property binding. Evaluate the template on demand and show unresolved requirements to the homeowner or authorized operator. [Evidence readiness and corrections](https://algibdev.github.io/record/read/evidence/)
2. **Deliver under an approved grant.** Bind the manufacturer and warranty case to the approved revision. Recheck current authority and issuer status at release. Send the original signed claim, fresh signed issuer status, and the Record-signed delivery manifest. Save the delivered revision set.
3. **Capture the warranty decision.** The manufacturer verifies the issuer, signature, current status, and required fields in its own workflow. It reports the registration result, whether it relied on the installer’s statement, and which evidence it asked for again, if any. If registration succeeds, retain its separately issued warranty statement under the applicable sharing terms.

## Five cross-industry patterns to borrow

Each pattern addresses a decision the pilot has to handle.

| Pattern | Use in {{brand}} |
| --- | --- |
| **Supply chain asset lifecycle** | GS1 EPCIS can associate an item with a parent or location and later remove that association. Keep a window opening as a stable record, and log each installation, removal or correction with the actor, date and evidence. The same model works for an appliance, HVAC unit or roof assembly. Adopt the full EPCIS vocabulary when a supplier asks for it. [GS1 EPCIS AssociationEvent](https://ref.gs1.org/standards/epcis/2.0.1/#page=96) |
| **Aviation cargo data sharing** | IATA ONE Record gives participants a shared shipment view while contributors govern access to their data. {{brand}} can assemble a project view using adopted facts and partner references. Fetch a restricted file from its source when the recipient needs it and has permission. [IATA ONE Record](https://www.iata.org/en/programs/cargo/e/one-record) |
| **Open banking permissions** | Show the homeowner who can access which fields, for what purpose and until when. The grant is scoped to one project and recipient. Ending the grant stops new access. Reuse that pattern for an installer’s quote request or a lender’s application handoff. [Open Banking consent and revocation](https://standards.openbanking.org.uk/customer-experience-guidelines/dashboards/ais-consent-dashboard-revocation-refresh/latest/) |
| **Automotive history reports** | CARFAX gives owners a route to request a correction. Give the home record a coverage statement and an owner-visible correction process. A superseding signed claim updates the current view while the earlier proof remains verifiable as historical evidence. [CARFAX correction workflow](https://support.carfax.com/article/request-a-correction-to-a-carfax-report) |
| **Procurement matching** | Accounts payable teams match the purchase order, receipt and invoice before releasing payment. Use the accepted quote revision, accepted work or milestone, and actual payment amount as {{brand}}’s equivalent. Compare line scope and amount. Route discrepancies to a person. [Oracle procurement matching](https://docs.oracle.com/en/cloud/saas/procurement/26b/oapro/implementing-procurement.pdf) |

## Property identity demonstration

Run the [vault acceptance suite](PROPERTY_VAULT.md#implementation-and-acceptance) on an isolated chain using fictional homes. It has its own release decision. The private warranty pilot can proceed independently.

1. Register one property and verify its public binding outside the application. Start survey, permitting, financing and warranty cases with distinct approvals.
2. Rehearse a sale, cancellation, missed handoff, challenge, denial, appeal and approved change with fresh keys. Repeat with an unavailable seller and with a lost device.
3. Prove which files can be recovered under each custody policy. Check for forbidden reads during holds, after cutover and across parcel successors.
4. Reconcile an interrupted chain update and report recovery coverage, unresolved files and unauthorized disclosure counts separately from live warranty adoption.

### Evidence required for expansion

Run the [seven failure cases](PROPERTY_VAULT.md#failure-cases-to-reproduce) against both the isolated registry and the [witnessed directory](CHAIN_SPEC.md#what-the-registry-must-prove). Retain the fixture, policy version, event order, independent verdicts and reasons for every difference. Require zero double successors and zero unauthorized releases. Report the gap between effective sale and detection separately.

| Measure | Denominator |
| --- | --- |
| Recovery coverage | Readable revisions out of all eligible revisions. Also report success among those with a working key path. Count reissues separately. |
| Timely notice | Notices submitted on time out of cases requiring notice. Identify missing dates and unresolved deadlines explicitly. |
| Continued coverage | Manufacturer-confirmed transfers out of all transfer requests, with pending and denied cases visible. |
| Alternative evidence | Cases resolved by another source out of cases where standard status could not be established. Exclude them from first-registration reuse. |

Mark empty groups unmeasured. A live custody trial requires an independent review and restore drill. A public identifier needs an outside verifier who demonstrates a benefit over the private directory and an acceptable privacy assessment. Neither follows from a successful warranty registration.

## Blockchain that works with an existing contract

Publish the Record Anchor v1 batch commitment through the existing EAS contract. Use one resolver-free schema with \`bytes32 batchId\`, \`bytes32 root\`, \`uint64 leafCount\` and \`uint16 formatVersion\`. The publisher submits one non-revocable attestation per sealed batch with a zero-address recipient and no expiry. The export includes the attestation UID and transaction hash. [Blockchain proof format](CHAIN_SPEC.md), [EAS schema registration](https://docs.attest.org/docs/tutorials/create-a-schema)

An outside verifier checks the finalized transaction, chain, EAS deployment, schema, publisher, payload and inclusion path. It checks the issuer signature and current statement status separately. A correction can supersede the signed claim while the original inclusion proof remains valid as history. [EAS attestation reads](https://docs.attest.org/docs/tutorials/get-an-attestation)

For Record Anchor v1, publish only aggregate commitments and their technical metadata. Persist each batch and publication attempt before submission. Reconcile an uncertain send against the transaction and publisher nonce before retrying. A chain outage leaves the batch pending while the project can still issue and share a private receipt. [Base finality](https://docs.base.org/base-chain/specs/protocol/consensus/derivation)

The EAS deployments returned bytecode in the recorded Base Sepolia RPC check. The next milestone is registering the project schema and publishing a synthetic fixture. [Base Sepolia network verification](https://docs.base.org/base-chain/api-reference/ethereum-json-rpc-api/eth_chainId)

| Blockchain option | When it earns its place |
| --- | --- |
| **EAS batch proof** | First choice when the demo needs an Ethereum-readable proof and an independent recipient. The existing contract is enough. |
| **OpenTimestamps** | Use if the verifier only needs independent proof that a document or commitment existed by a certain time. It anchors to Bitcoin. The issuer still signs the statement. [OpenTimestamps](https://opentimestamps.org/) |
| **Custom contract or partner stablecoin payment** | Add when a qualified payer and payee need on-chain money movement, or when another smart contract has to enforce a business rule the current registry cannot express. Choose partner settlement first when available. |
| **Tokenized financing asset** | Use the capital provider’s registry when the product requires on-chain loan ownership or transfer. Figure’s Provenance implementation is a separate rail for that purpose. [Figure loan origination on Provenance](https://developer.provenance.io/docs/learn/provenance-applications/loan-origination-system-los/) |

## Failure cases to rehearse

<!-- reader:accordions -->

- **An accepted quote expires during fabrication.** Keep the accepted agreement and its terms. Prevent a new acceptance of the expired revision. A revised scope requires a new approval under the relevant contract.
- **The installer corrects a site measurement.** Rehearse 914 mm to 900 mm for the same opening before and after quote acceptance. Flag affected selections and quotes. Review an open quote before acceptance. Keep the signed revision and approve an amendment if work or price changes.
- **The manufacturer cannot confirm issuer status.** Keep the case unresolved until the current status is established. Recheck before release and at the manufacturer’s decision under its status policy.
- **The installer closes.** Recover the installation file with expired status. Block standard delivery. Try a separately approved manufacturer lookup or inspection and record the outcome.
- **Notice is due during review.** Give general guidance while protecting the file. A buyer with their own records can contact the manufacturer directly. Preserve any authorized submission receipt.

- **The payment callback arrives twice.** Store the provider event ID once per connection. Reconcile one obligation and one settlement. A timeout keeps the movement pending until the rail confirms its state.
- **A grant is revoked before release.** Block new delivery when revocation has already committed. Preserve the exact earlier delivery under the applicable retention terms.
- **The manufacturer requests the same evidence again.** Capture the requirement and reason in the case outcome. If the installer supersedes a claim, preserve the earlier delivery and obtain fresh approval before releasing the new revision.

## Measure pilot reuse

Agree on the manufacturer’s usual registration steps before the first job. At intake, open one pilot project per live job. Track one manufacturer warranty case for that project. Count each project or case once across retries and corrected deliveries. Keep jobs with missing receipts, declined grants, pending decisions, and unsuccessful registrations visible in the counts.

| Measure | How to count it |
| --- | --- |
| **Completion** | Paid projects completed and accepted out of live pilot jobs started. |
| **Usable signed evidence** | Completed jobs with a signed installation statement that meets the case template and current issuer requirements, out of completed jobs. |
| **Approved delivery** | Cases in which the manufacturer received the usable statement under an approved grant, out of jobs with usable signed evidence. |
| **Reuse without repeat collection** | Delivered cases where the manufacturer confirms it registered the warranty, relied on the installer’s statement, and skipped the usual request for the same evidence. Report the count out of delivered cases and out of all completed jobs. |
| **Repeat collection** | Delivered cases where the manufacturer sought the same evidence again, out of delivered cases. Record which requirement prompted the request and why, such as an unsupported installer, missing model, property mismatch, or unresolved status. |

Record whether the decision is pending, registered, or declined. For a decision made, record whether the manufacturer relied on the statement and which delivered revision it used. Capture the outcome through an authenticated partner callback or an authorized operator’s entry from the manufacturer’s workflow. Record delivery and decision times and compare the usual collection step with what happened in each case. Track intake-to-actionable-quote time, remeasurement, and time from a recorded correction to review. Use internal case and project references in the pilot tally. Keep the signed evidence and property details in the restricted case record. [Whitepaper pilot criteria](WHITEPAPER.md#what-the-pilot-must-prove)

## Scope gates

Use these gates to decide whether the pilot is ready to expand. Run the private exchange first. Consider public publication for live records after a verifier identifies a need and the batch policy passes privacy review. [Project walkthrough](DEVELOPER_BRIEF.md#the-equity-project-from-quote-to-warranty), [Proof contract](CHAIN_SPEC.md), [Design precedents](BLOCKCHAIN_PRECEDENTS.md)

1. **Prove the transaction.** Record one real quote revision, authorization, hosted payment, accepted installation, and usable signed installer statement. Exercise the lender-hosted handoff for the equity-funded case. Verify a synthetic project proof on Base Sepolia from a separate client, including rejection of a changed statement and a proof from an untrusted publisher.
2. **Prove reuse.** Obtain at least one real warranty registration where the independent manufacturer confirms it relied on the approved private evidence and skipped its usual collection of the same facts. Report the full pilot counts and reasons for repeat requests. Add interchange adapters when a receiving partner can use them.
3. **Expand with evidence.** Add a second use case when a recipient can name the evidence it will accept and the team can meet its support and reconciliation needs. Add programmable settlement when the payment partner can own custody, payout and reconciliation.

Use on-demand SQL as the readiness baseline. Add a background projection when recurring checks across real cases show a measurable need. [Evaluation and expansion gates](https://algibdev.github.io/record/read/evidence/#when-to-expand)

Select the installer, payment rail, capital provider, and independent manufacturer. Confirm the manufacturer’s acceptance policy and outcome reporting before the first live job. Use fictional project records for testnet work while those partners are selected.
`;export{e as default};