var e=`# {{brand}} first build

**Architecture decision brief · December 2026**

**Can a homeowner register a warranty without looking up the window models twice?** Start with one paid job already on the schedule, one homeowner, one installer and one independent manufacturer. Use the existing payment provider.

> [!NOTE] Release boundary
>
> Get the manufacturer to name one request it will skip if it accepts the installer’s statement. If an order lookup already answers the question, stop and find a real gap before building.

## What this proves about the network

The first exchange tests whether one organization can use another’s evidence. It tests neither the supply of local services nor the value of connecting a second dataset. Keep one case, one named purpose and a source for the outcome. Reuse these decisions when adding [opportunity networks](NETWORK_SPEC.md). The first job needs no matching service, calendar feed or neighborhood report.

## The smallest useful build

Use a single private case. The operator matches the job manually, the homeowner reviews a {{packet}}, and the manufacturer responds in its usual workflow. The operator can verify and log that response. The job needs no new partner portal.

| Moment | What the person sees | What to save |
| --- | --- | --- |
| Review | Recipient, warranty purpose, exact receipt, extra answers, expiry, retention and excluded details. Approve or decline. | Decision, authority and approved revisions. A decline sends nothing. |
| Delivery | Sent, blocked or awaiting a status check. | Dated manifest, status, delivered revisions and any failure reason. Retry the same delivery safely. |
| Reply | Pending, registered or declined. Show the reference if supplied. | Manufacturer response, revision used, request skipped or repeated, and time. |

For [{{review}}](EVIDENCE_SPEC.md#{{reviewAnchor}}), store the inputs to each decision separately from what was delivered. On correction, look up the superseded revision in the existing case tables. Rehearse with test data before the job. A reviewer handles missing inputs. The pilot needs no subscriptions or automatic resending.

{{parent}} can supply a single matched property record. Broader imports, automated matching, financing, neighborhood analysis and ownership transfers can wait. Keep public proofs and vault exercises separate and synthetic.

## Order of implementation

<!-- reader:steps -->

1. **Agree on a request to replace.** Ask the manufacturer which evidence it normally collects and how it would confirm using the installer’s record instead.
2. **Check the job.** Manually match the property and installer’s job reference. Verify the homeowner’s role and source terms. Stop on an ambiguous match.
3. **Keep the agreement.** Check quote readiness on demand. Retain the measurements and accepted quote revision. Record work acceptance separately from payment settlement.
4. **Share with permission.** Check warranty readiness, then deliver the approved installer statement with fresh signed status and a signed manifest. An authorized operator can record the manufacturer’s decision in its existing workflow.
5. **Check recovery.** Replay acceptance, payment callbacks and delivery. Rehearse disputes, revocation, measurement corrections and a superseding claim.

## Warranty handoff

Before the first live job, confirm the manufacturer’s accepted installers and trust sources, required product and property fields, issuer status freshness, normal collection step, and how it will report decisions. Use its requirements in \`record.warranty-share/v1\`. [Manufacturer acceptance contract](DEVELOPER_BRIEF.md#what-the-manufacturer-needs)

1. **Issue the evidence.** The installer signs \`installation.completed\` with its identity, installed models and counts, work date, and the agreed minimum property binding. Evaluate the template on demand and show unresolved requirements to the homeowner or authorized operator. [Evidence readiness and corrections](EVIDENCE_SPEC.md)
2. **Deliver the {{packet}}.** Bind the manufacturer and warranty case to the approved revision. Recheck current authority and issuer status at release. Send the original signed claim, fresh signed issuer status, and the {{brand}}-signed delivery manifest. Save the delivered revision set.
3. **Capture the warranty decision.** The manufacturer verifies the issuer, signature, current status, and required fields in its own workflow. It reports the registration result, whether it relied on the installer’s statement, and which evidence it asked for again, if any. If registration succeeds, retain its separately issued warranty statement under the applicable sharing terms.

## Failure cases to rehearse

Test the handoff before the live job. Scenarios involving a sale or a closed installer belong to the separate recovery exercise.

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

Before intake, fix the observation dates, one decision cutoff and the usual evidence request for the same product and channel. Open one project and one manufacturer case per live job. Count each once across attempts and corrections. Leave missing receipts, declined grants, pending decisions and unsuccessful registrations in the applicable denominators.

| Measure | How to count it |
| --- | --- |
| **Completion** | Paid projects completed and accepted out of live pilot jobs started. |
| **Usable signed evidence** | Completed jobs with a signed installation statement that meets the case template and current issuer requirements, out of completed jobs. |
| **Approved delivery** | Cases in which the manufacturer received the usable statement under an approved grant, out of jobs with usable signed evidence. |
| **Confirmed reuse** | Delivered cases where the manufacturer confirms it registered the warranty, relied on the installer’s statement, and skipped the usual request for the same evidence. Report the count out of delivered cases and out of all completed jobs. |
| **Repeat collection** | Delivered cases where the manufacturer sought the same evidence again, out of delivered cases. Record which requirement prompted the request and why, such as an unsupported installer, missing model, property mismatch, or unresolved status. |

Use an authenticated partner callback or authorized operator entry. Record delivery and decision times, the revision relied on and the manufacturer’s answer. Never treat a missing answer as success. Report attempts, delivery, pending cases, declines, missing outcomes, corrections, repeat requests and fallbacks separately. A corrected case keeps its dated original result alongside the update and counts once. Hold and review any unauthorized release immediately.

Track quote time, remeasurement and correction-to-review time separately. Use internal references in the tally. Retain evidence and property details only in the restricted case. [White paper criteria](WHITEPAPER.md#what-the-pilot-must-prove)

## Scope gates

Each decision needs its own evidence. A demonstration cannot establish partner adoption.

| Decision | Scope | Evidence and next step |
| --- | --- | --- |
| Paid job | Live | Confirm authorized quote, accepted work, settled payment and usable signed statement. Test the private handoff. |
| Manufacturer reuse | Live | One confirmed registration with an avoided request establishes feasibility. Report the full counts before repeating. |
| Commercial continuation | Repeat cohort | Compare effort and require a [paid commitment](MARKET_RESEARCH.md#who-saves-time) before expanding. |
| Additional dataset | Fictional calendars, then an authorized second source | Compare a slot feed and a daily file with the same date query. Record setup hours, shared-code changes, unmatched rows, staleness and removal time. |
| Second use | Separately authorized application | Reuse the calendar for planning. Test denial before approval, withdrawal afterwards and continued operation of the original search. |
| Local opportunity | Limited opt-in cohort | Compare timely visits with directory search. Report all confirmed goals, misses, withdrawals and unknown results. Stop on unauthorized contact. |
| Agent assistance | Fictional roles first | [Replay a corrected inspection](NETWORK_SPEC.md#acceptance-for-the-agent) with and without {{agent}}. Require source support, isolation across roles and measurable benefit before enabling live assistance. |
| Neighborhood reporting | Conditional | Review coverage and suppression across releases. Proceed only if an operator can make and evaluate a specific staffing decision. |
| Equity handoff | Conditional | With a lending partner, test the [hosted application](DEVELOPER_BRIEF.md#the-equity-project-from-quote-to-warranty). Reconcile funds and payment independently. |
| Batch proof | Synthetic | An independent client verifies the [Base Sepolia sample](CHAIN_SPEC.md#what-the-first-blockchain-demo-must-prove) and rejects altered data and untrusted publishers. Live use needs a verifier’s request and privacy review. |
| Vault control | Synthetic | Compare [recovery and disclosure checks](PROPERTY_VAULT.md#implementation-and-acceptance) before considering custody. |

Use on-demand SQL as the readiness baseline. Add a background projection when recurring checks across real cases show a measurable need. [Evaluation and expansion gates](EVIDENCE_SPEC.md#when-to-expand)

Start with the installer, existing payment provider and manufacturer. Add another use case only when the next recipient names the evidence it accepts and the team can support and reconcile that exchange. Programmable settlement requires a partner responsible for custody, payout and reconciliation.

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

This is a separate exercise with fictional homes. The warranty pilot can proceed without it.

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

Publish a version 1 batch commitment through the existing EAS contract. Use one resolver-free schema with \`bytes32 batchId\`, \`bytes32 root\`, \`uint64 leafCount\` and \`uint16 formatVersion\`. The publisher submits one non-revocable attestation per sealed batch with a zero-address recipient and no expiry. The export includes the attestation UID and transaction hash. [Blockchain proof format](CHAIN_SPEC.md), [EAS schema registration](https://docs.attest.org/docs/tutorials/create-a-schema)

An outside verifier checks the finalized transaction, chain, EAS deployment, schema, publisher, payload and inclusion path. It checks the issuer signature and current statement status separately. A correction can supersede the signed claim while the original inclusion proof remains valid as history. [EAS attestation reads](https://docs.attest.org/docs/tutorials/get-an-attestation)

Publish only aggregate commitments and their technical metadata. Persist each batch and publication attempt before submission. Reconcile an uncertain send against the transaction and publisher nonce before retrying. A chain outage leaves the batch pending while the project can still issue and share a private receipt. [Base finality](https://docs.base.org/base-chain/specs/protocol/consensus/derivation)

The EAS deployments returned bytecode in the recorded Base Sepolia RPC check. The next milestone is registering the project schema and publishing a synthetic fixture. [Base Sepolia network verification](https://docs.base.org/base-chain/api-reference/ethereum-json-rpc-api/eth_chainId)

| Blockchain option | When it earns its place |
| --- | --- |
| **EAS batch proof** | First choice when the demo needs an Ethereum-readable proof and an independent recipient. The existing contract is enough. |
| **OpenTimestamps** | Use if the verifier only needs independent proof that a document or commitment existed by a certain time. It anchors to Bitcoin. The issuer still signs the statement. [OpenTimestamps](https://opentimestamps.org/) |
| **Custom contract or partner stablecoin payment** | Add when a qualified payer and payee need on-chain money movement, or when another smart contract has to enforce a business rule the current registry cannot express. Choose partner settlement first when available. |
| **Tokenized financing asset** | Use the capital provider’s registry when the product requires on-chain loan ownership or transfer. Figure’s Provenance implementation is a separate rail for that purpose. [Figure loan origination on Provenance](https://developer.provenance.io/docs/learn/provenance-applications/loan-origination-system-los/) |
`;export{e as default};