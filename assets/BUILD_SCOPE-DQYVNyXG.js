var e=`# {{brand}} first build

**Architecture decision brief · December 2026**

Follow one paid window replacement from the first measurement through an independent review of its signed completion record. The pilot needs one installer, one service area and one payment provider. Add a lender-hosted handoff when a capital partner is ready.

> [!NOTE] Release boundary
>
> Live projects use the existing payment rail and private signed installation evidence. The Base Sepolia demonstration uses fictional records and a public batch commitment.

## Order of implementation

<!-- reader:steps -->

1. **Resolve a property.** Import a single local dataset with known coverage and review ambiguous matches.
2. **Check evidence for the next step.** Evaluate the window quote and warranty share templates on demand. Show the homeowner or authorized operator which requirements still need attention. Record the measurement revisions used for the quote. [Evidence readiness and corrections](EVIDENCE_SPEC.md)
3. **Run a real handoff.** Record one accepted scope and the lender and payment provider’s distinct statuses. Issue a private installation summary and capture a separate warranty decision.
4. **Exercise recovery.** Replay the acceptance, payment callback and delivery. Test a disputed milestone, a revoked share, a corrected site measurement and a corrected signed statement.
5. **Demonstrate independent inclusion.** Publish a synthetic batch only when an outside verifier can check it from the exported package and a public node.

## Five cross-industry patterns to borrow

Each pattern addresses a decision the pilot has to handle.

| Pattern | Use in {{brand}} |
| --- | --- |
| **Supply chain asset lifecycle** | GS1 EPCIS can associate an item with a parent or location and later remove that association. Keep a window opening as a stable record, and log each installation, removal or correction with the actor, date and evidence. The same model works for an appliance, HVAC unit or roof assembly. Adopt the full EPCIS vocabulary when a supplier asks for it. [GS1 EPCIS AssociationEvent](https://ref.gs1.org/standards/epcis/2.0.1/#page=96) |
| **Aviation cargo data sharing** | IATA ONE Record gives participants a shared shipment view while contributors govern access to their data. {{brand}} can assemble a project view using adopted facts and partner references. Fetch a restricted file from its source when the recipient needs it and has permission. [IATA ONE Record](https://www.iata.org/en/programs/cargo/e/one-record) |
| **Open banking permissions** | Show the homeowner who can access which fields, for what purpose and until when. The grant is scoped to one project and recipient. Ending the grant stops new access. Reuse that pattern for an installer’s quote request or a lender’s application handoff. [Open Banking consent and revocation](https://standards.openbanking.org.uk/customer-experience-guidelines/dashboards/ais-consent-dashboard-revocation-refresh/latest/) |
| **Automotive history reports** | CARFAX gives owners a route to request a correction. Give the home record a coverage statement and an owner-visible correction process. A superseding signed claim updates the current view while the earlier proof remains verifiable as historical evidence. [CARFAX correction workflow](https://support.carfax.com/article/request-a-correction-to-a-carfax-report) |
| **Procurement matching** | Accounts payable teams match the purchase order, receipt and invoice before releasing payment. Use the accepted quote revision, accepted work or milestone, and actual payment amount as {{brand}}’s equivalent. Compare line scope and amount. Route discrepancies to a person. [Oracle procurement matching](https://docs.oracle.com/en/cloud/saas/procurement/26b/oapro/implementing-procurement.pdf) |

## Blockchain that works with an existing contract

Publish the Record Anchor v1 batch commitment through the existing EAS contract. Use one resolver-free schema with \`bytes32 batchId\`, \`bytes32 root\`, \`uint64 leafCount\` and \`uint16 formatVersion\`. The publisher submits one non-revocable attestation per sealed batch with a zero-address recipient and no expiry. The export includes the attestation UID and transaction hash. [Blockchain proof format](CHAIN_SPEC.md), [EAS schema registration](https://docs.attest.org/docs/tutorials/create-a-schema)

An outside verifier checks the finalized transaction, chain, EAS deployment, schema, publisher, payload and inclusion path. It checks the issuer signature and current statement status separately. A correction can supersede the signed claim while the original inclusion proof remains valid as history. [EAS attestation reads](https://docs.attest.org/docs/tutorials/get-an-attestation)

Publish only aggregate commitments and their technical metadata. Persist each batch and publication attempt before submission. Reconcile an uncertain send against the transaction and publisher nonce before retrying. A chain outage leaves the batch pending while the project can still issue and share a private receipt. [Base finality](https://docs.base.org/base-chain/specs/protocol/consensus/derivation)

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
- **The installer corrects a site measurement.** Flag the affected product selection and quote for review. Resolve an affected draft before acceptance. Preserve an accepted agreement and record any material change as a separately approved amendment.
- **The current evidence status cannot be confirmed.** Show the homeowner or authorized operator that the check is unresolved. Re-evaluate when the source is available. A previous readiness result carries no authority for release.
- **The payment callback arrives twice.** Store the provider event ID once per connection. Reconcile one obligation and one settlement. A timeout keeps the movement pending until the rail confirms its state.
- **A grant is revoked before delivery.** Reject future retrieval and retain the minimized audit event. When delivery already occurred, record what was sent and apply the recipient’s retention terms.
- **The recipient rejects the signed receipt.** Capture the reason, such as an unsupported issuer or missing item model, and whether the recipient collected the same evidence again. Count acceptance only when the recipient used the evidence in its decision.

## Scope gates

Use these gates to decide whether the pilot is ready to expand. Run the private exchange first. Consider public publication for live records after a verifier identifies a need and the batch policy passes privacy review. [Project walkthrough](DEVELOPER_BRIEF.md#the-equity-project-from-quote-to-warranty), [Proof contract](CHAIN_SPEC.md), [Design precedents](BLOCKCHAIN_PRECEDENTS.md)

1. **Prove the transaction.** Record one real quote revision, authorization, hosted payment or funding handoff, accepted installation and exportable warranty. Verify a synthetic project proof on Base Sepolia from a separate client, including rejection of a changed statement and a proof from an untrusted publisher.
2. **Prove reuse.** Ask a second organization to use the authorized record for a real task. Add the exact fields it needs and measure the time or duplicate work saved. Add GS1, OpenID credential exchange, insurance adapters or other interchange standards when a receiving partner can use them.
3. **Expand with evidence.** Add a second use case when a recipient can name the evidence it will accept and the team can meet its support and reconciliation needs. Add programmable settlement when the payment partner can own custody, payout and reconciliation.

Measure time to an actionable quote, remeasurement, time from a recorded correction to review, and evidence requests avoided. Use the on-demand SQL check as the baseline. Add a background readiness projection when recurring checks across real cases show a measurable need. [Evaluation and expansion gates](EVIDENCE_SPEC.md#when-to-expand)

The decisions needed before implementation are the pilot installer, the first independent verifier, and whether the first live transaction uses ordinary payment or a lender-hosted handoff. Use fictional project records for testnet work while those partners are selected.
`;export{e as default};