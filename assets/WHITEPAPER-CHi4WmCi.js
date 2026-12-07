var e=`# {{brand}} white paper

## Verified evidence for homes, people, and the transactions that connect them

*Concept white paper · December 2026*

Replacing six windows creates a quote, financing and payment decisions, a record of the work, and a warranty. Months later, the homeowner may need those facts again. The installer, lender and manufacturer each hold a different part of the file.

Record is a proposed protocol for connecting those facts and sharing them for a specific purpose. A property profile describes a home and its history. A consumer profile describes a person’s authorized activity and roles. The project connects both profiles while keeping each recipient’s access scoped to its own case.

> [!NOTE] Proposal status
>
> The project, participants and amounts in this paper are illustrative. The pilot would test the workflow with independent providers.

## Start with an equity-funded project

In an illustrative $12,000 window replacement, the homeowner shares the work scope and measurements with an installer and accepts a specific quote version. The homeowner applies for equity financing through the lender. Record distinguishes the lender’s approval, funds becoming available, and the installer being paid. If the scope or price changes, the homeowner approves the revised work and any additional funding before it proceeds.

The installer signs a completion record identifying the installed products and the work performed. The payment provider confirms settlement separately. With the homeowner’s authorization, a manufacturer can use the signed record to register a warranty. The manufacturer’s own warranty statement can then be added to the home history. Eligible installation and warranty evidence can follow the home to its next owner under the applicable terms and sharing rules.

<!-- reader:figure:window-sashes -->

| Who needs the record | What they can see |
| --- | --- |
| Homeowner | Their project, quote, financing status, payment, completion record, warranty, and sharing history. |
| Installer | Site and work details, accepted scope, milestone approvals, and payment status for its job. |
| Lender | The property and borrower evidence required for its application. The lender keeps its underwriting and loan ledger. |
| Manufacturer or insurer | The approved installation or warranty evidence relevant to its own decision. |
| Public property lookup | Facts approved for publication, such as eligible permits, with their sources, dates, and coverage. |

If damaged framing adds $900, Record keeps the original $12,000 agreement and logs a separate amendment. The homeowner approves the extra work and how to pay for it. The installer and homeowner can still see when the work was accepted while payment is pending.

Equity gives the first project a reason to bring together the property, the work and the money. The next provider tests whether the evidence is worth keeping.

## How the protocol works

A **property profile** connects parcels, buildings, units, components, and their histories. Ownership and occupancy are dated relationships. An address helps find a property, and local identifiers and geography help resolve which property it is. Installed products can change while the underlying component, such as a window opening, keeps its history.

A **consumer profile** connects activity, purchases, preferences, and credentials to the person and the roles in which they act. The same person might own a home, buy a product, and inspect another home professionally. An app that can see that person’s role on an inspection gets only the relationships it is allowed to see. Each link has its own evidence and access rules.

A **claim** records what a source stated or observed, when it applied, and what supports it. A permit shows what the authority recorded. A listing carries the seller’s or agent’s description. An estimate retains its method and date. An issuer-signed statement lets a recipient check the source directly. Conflicting claims keep their provenance, and a correction preserves the earlier statement as history while updating its status.

A homeowner’s tape measurement may be enough for a budget estimate. Fabrication calls for the installer’s dated site measurement. Record retains the methods and units for both, and the accepted quote points to the specific revision it used.

If the installer corrects a site measurement, Record flags the product selection and any quote that relied on the earlier measurement. The accepted agreement stays on record, and the homeowner approves a revision if the correction changes the work or price.

A versioned request spells out the recipient’s purpose, required fields, acceptable sources and freshness. The recipient gets a dated snapshot of the evidence the holder approved, with any gaps identified. Revocation ends future retrieval through Record. The audit record preserves what was delivered under the applicable retention rules.

The same exchange can support a mortgage application with property, income, and asset evidence, or a narrower identity check with a reusable credential and a current issuer status. Each takes its fields from the relevant records under its own policy. Consumer search, shopping, and social activity support the person’s private experience and stay outside mortgage and identity-check requests.

## What the blockchain does

Record keeps profiles, evidence, permissions and the project ledger in a private database. Public lookup reads an approved property view. Authorized applications receive scoped records in a versioned exchange format.

For independent publication proof, Record gives each eligible signed receipt a random salt and commits to the batch with a Merkle root. The public registry receives the root and technical metadata. Addresses, identities, loan details, prices, files and permissions stay off-chain.

A recipient checks who signed the statement, whether it is still current, and whether those exact signed bytes appeared in the batch. Each check answers a different question. The recipient still decides whether the issuer and the evidence meet its requirements.

\`\`\`mermaid
%% evidence-publication | An issuer signs a statement. A named recipient gets approved evidence and an inclusion path, while the public registry receives a batch root.
flowchart TB
    A["Issuer signs statement"] --> B["Private evidence"]
    B --> C["Authorized recipient"]
    B --> D["Salted batch"]
    D --> E["Public batch root"]
    E -.-> C
\`\`\`

The prototype uses synthetic installation receipts with the Ethereum Attestation Service on Base Sepolia. Live projects begin with private signed receipts. Public publication for live records depends on an independent recipient needing it and on a privacy review of batch timing and metadata. The pilot uses the existing payment rail. A future settlement integration can support milestone payouts through a qualified partner that owns disbursement and reconciliation.

## From one project to neighborhood intelligence

With permission, a completed installation can become evidence for maintenance, an insurance quote or a later sale. At neighborhood scale, providers can share the areas they serve and use approved demand totals to decide where to offer work.

A service-area summary needs a clear time window and known coverage. Precise dates, small areas or unusual work can reveal a household, so the pilot would review which groups to combine, delay or withhold.

The pilot brings together one installer, one capital provider, and one independent recipient in one service area. It measures how many projects complete, how often they produce a usable signed record, and whether a second organization can accept that record in place of asking for the same evidence again. The commercial hypothesis is that partners will pay for maintained integrations and evidence they can use in their own workflows, while the exchange format stays open.
`;export{e as default};