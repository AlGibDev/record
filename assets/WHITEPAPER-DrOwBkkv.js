var e=`# {{brand}} white paper

## Verified evidence for homes, people, and the transactions that connect them

*Concept white paper · December 2026*

A homeowner replaces six windows. The installer knows which models went in. The manufacturer needs those details to register the warranty. Could the homeowner approve sharing the installer’s signed record and skip a second round of paperwork?

Record is a proposed way to carry that evidence from one decision to the next. A project connects a home, the people acting in specific roles and the facts each source can confirm. The property profile keeps the installation history. The consumer profile keeps the buyer’s purchase. A recipient sees only the evidence authorized for its own case.

A manufacturer’s reply can be as useful as the original receipt. A product reference and the applicable terms could help a homeowner identify a leaking window years later, even if the installer has closed.

> [!NOTE] Proposal status
>
> All participants, amounts and outcomes are illustrative. The first test needs one paid job, one installer and one independent manufacturer. An ordinary payment is enough.

## An optional equity example

Suppose the homeowner accepts a $12,000 quote and a lending partner offers home equity financing. The homeowner applies directly with the lender. Record tracks three events separately. The lender approves the application and confirms when funds become available. The payment provider confirms when the installer gets paid.

After installation the installer signs the work date, models, quantities and the details needed to identify the home. The homeowner approves that specific record for the manufacturer’s warranty case. The manufacturer checks the signature and current issuer status under its own policy, decides whether to register and issues its own warranty statement if it does.

<!-- reader:figure:window-sashes -->

| Who needs the record | What they can see |
| --- | --- |
| Homeowner | Their project, quote, financing status, payment, completion record, warranty, and sharing history. |
| Installer | Site and work details, accepted scope, milestone approvals, and payment status for its job. |
| Lender | The property and borrower evidence required for its application. The lender keeps its underwriting and loan ledger. |
| Manufacturer or insurer | The approved installation or warranty evidence relevant to its own decision. |
| Public property lookup | Facts approved for publication, such as eligible permits, with their sources, dates, and coverage. |

If damaged framing adds $900, Record keeps the original $12,000 agreement and logs a separate amendment. The homeowner approves the extra work and how to pay for it. The installer and homeowner can still see when the work was accepted while payment is pending.

## The next homeowner

Years later a different owner may need to prove which windows were installed. The [property vault](PROPERTY_VAULT.md) keeps the home’s identity stable across that sale. The buyer and required sellers approve the same handoff, an independent source confirms the event and the buyer proves possession of fresh keys. The original product terms govern coverage. A warranty notice may be due while control is still under review.

If nobody completed the handoff, the buyer can claim the existing home. Reviewers check independent evidence, notify affected parties and resolve challenges before any key change. The buyer may then recover eligible records through previously arranged protection or ask an issuer for a replacement. Personal records stay with each person.

Consider a buyer who can open the installer’s original statement years after the company closes. The manufacturer may be unable to check its current status. Record preserves the historical evidence and stops the standard delivery. The manufacturer may instead find its own registration or require a new inspection. We count that outcome separately from reuse of the original statement. [Worked warranty cases](PROPERTY_VAULT.md#when-a-warranty-follows-the-home)

## What prior projects teach us

- **ProofChain and ReCheck Green Box.** ProofChain describes a home history built from statements signed by the parties responsible for the work or observation. ReCheck built a logbook that brings together documents, maintenance records, and sensor readings. Record combines those ideas in a private home history that preserves each statement alongside its source and supporting evidence. [ProofChain design](https://proofchain.world/how-it-works) · [ReCheck project summary](https://recheck.io/blog/events/digital-building-logbook-for-buildings)
- **Commonlands.** CARE’s Uganda pilot connected community-verified land and identity evidence to a microfinance partner’s lending workflow. Record borrows the order of operations. Start with one recipient, agree up front whose evidence it will accept and what decision it will support, then test the handoff in that workflow. [CARE pilot brief](https://data.unhcr.org/en/documents/details/111023) · [Commonlands verification](https://commonlands.org/legal)
- **Figure and Provenance.** Figure uses a blockchain-backed registry to track loan ownership and servicing rights in production. In the optional equity example, the capital provider keeps the loan and its ledger. Record carries the funding and payment status needed to coordinate the work. [Figure 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/2064124/000206412426000009/figr-20251231.htm)
- **FinClusive, Verida, and cheqd.** The partners announced reusable identity and business verification credentials with private sharing and current status checks. Record applies that pattern to a specific case, where the holder approves a disclosure and the recipient checks issuer status under its own policy. [Credential launch announcement](https://cheqd.io/blog/introducing-the-first-regulatory-compliant-reusable-kyc-kyb-digital-credential-solution/)

The precedents range from published designs to field pilots and production systems. Record’s pilot tests whether these ideas can support a single handoff from installation to a manufacturer’s warranty decision. [Precedents review](BLOCKCHAIN_PRECEDENTS.md)

## How the protocol works

A **property profile** connects parcels, buildings, units, components, and their histories. Ownership and occupancy are dated relationships. An address helps find a property, and local identifiers and geography help resolve which property it is. Installed products can change while the underlying component, such as a window opening, keeps its history.

A **consumer profile** connects activity, purchases, preferences, and credentials to the person and the roles in which they act. The same person might own a home, buy a product, and inspect another home professionally. An app that can see that person’s role on an inspection gets only the relationships it is allowed to see. Each link has its own evidence and access rules.

A **claim** records what a source stated or observed, when it applied, and what supports it. A permit shows what the authority recorded. A listing carries the seller’s or agent’s description. An estimate retains its method and date. An issuer-signed statement lets a recipient check the source directly. Conflicting claims keep their provenance, and a correction preserves the earlier statement as history while updating its status.

A homeowner’s tape measurement can support a budget estimate. A site-measured quote requires the installer’s dated measurements, with units, method, and applicable tolerance. If the installer corrects an opening from 914 mm to 900 mm, Record flags the product selection that used the earlier measurement. An open quote goes back for review before acceptance. A signed agreement stays on file with the measurement revision it used. A change to the work or price requires an approved amendment.

A versioned request defines the purpose, required fields, acceptable sources, and freshness. The homeowner or authorized operator can see whether the case is ready, which required evidence is missing, or whether readiness is unknown because a source’s status is unavailable or a conflict needs review. Record evaluates readiness against the relevant revisions in PostgreSQL. Release requires its own authorization and a fresh check of source status. [Evidence readiness and corrections](https://algibdev.github.io/record/read/evidence/)

A disclosure binds the recipient and case to the approved evidence revisions under the subject’s authority and the source’s sharing terms. The recipient gets a dated snapshot with the approved evidence and any gaps it is allowed to see. A corrected package requires fresh approval. Revoking a grant blocks new delivery and future retrieval through Record. The audit record preserves what was delivered under the applicable retention rules.

The same exchange can support a mortgage application with property, income, and asset evidence, or a narrower identity check with a reusable credential and a current issuer status. Each takes its fields from the relevant records under its own policy. Consumer search, shopping, and social activity support the person’s private experience and stay outside mortgage and identity-check requests.

## What the blockchain does

The proposed [identity registry](PROPERTY_VAULT.md#what-goes-on-chain) lets a verifier check the home’s controller version. A separate batch proof answers whether a signed statement was included at publication. The two demonstrations use fictional data and have independent acceptance criteria. Before exposing a persistent home identifier, compare the registry with a [signed directory checked by independent observers](CHAIN_SPEC.md#what-the-registry-must-prove).

Record keeps profiles, evidence, permissions and the project ledger in a private database. Public lookup reads an approved property view. Authorized applications receive scoped records in a versioned exchange format.

For independent publication proof, Record gives each eligible signed receipt a random salt and commits to the batch with a Merkle root. The public registry receives the root and technical metadata. Addresses, identities, loan details, prices, files and permissions stay off-chain.

An authorized recipient receives the signed statement and, for a published receipt, its salt and inclusion path. The signature establishes which key signed the statement. A current status check establishes whether the issuer still stands behind it. The recipient checks the inclusion path against the public root to establish that those exact signed bytes were committed by the time the batch was published. A corrected statement can retain valid historical inclusion. When current status cannot be established, the verifier reports it as unknown. The recipient decides whether the issuer is authorized for the claim and whether the evidence meets its requirements.

Sharing the same signed receipt across cases lets recipients link those cases. Where that matters, the issuer can sign a statement scoped to the new purpose, with its own salt and proof if published. [Blockchain specification](CHAIN_SPEC.md)

\`\`\`mermaid
%% evidence-publication | An issuer signs a statement. A named recipient gets approved evidence and an inclusion path, while the public registry receives a batch root.
flowchart TB
    A["Issuer signs statement"] --> B["Private evidence"]
    B --> C["Authorized recipient"]
    B --> D["Salted batch"]
    D --> E["Public batch root"]
    E -.-> C
\`\`\`

The prototype uses synthetic installation receipts with the Ethereum Attestation Service on Base Sepolia. Live projects begin with private signed receipts. Publishing live commitments would require a clear recipient need and a privacy review of batch timing and metadata. The pilot uses the existing payment rail. A future settlement integration can support milestone payouts through a qualified partner that owns disbursement and reconciliation.

## From one project to neighborhood intelligence

With permission, a completed installation can become evidence for maintenance, an insurance quote or a later sale. At neighborhood scale, providers can share the areas they serve and use approved demand totals to decide where to offer work.

A service-area summary needs a clear time window and known coverage. Precise dates, small areas or unusual work can reveal a household, so providers would need to combine, delay or withhold some totals.

## What the pilot must prove

Before the first job, an independent manufacturer names the evidence it usually requests and the installer records it would accept instead. Count reuse only when the manufacturer confirms it registered the warranty, relied on the approved installer record and skipped that request. Report successes against both delivered cases and all completed jobs, including failures and pending decisions. [Pilot measures](BUILD_SCOPE.md#measure-pilot-reuse)

One successful exchange establishes feasibility. To decide whether to repeat it, compare the work each party does under the usual process and under Record. Do homeowners save time? Does the installer take on extra work? Would a partner pay for the savings? Test financing, public proof and changes of vault control separately. [Commercial tests](MARKET_RESEARCH.md#pilot-and-commercial-tests)
`;export{e as default};