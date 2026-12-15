var e=`# Executive overview

{{brand}} gives homeowners a way to carry evidence from one project to the next. The proposed pilot follows a window replacement through an equity handoff, installation and warranty registration.

## One project, a record the next provider can use

A homeowner accepts a fictional $12,000 quote for six replacement windows. Each party records the decision it owns. When the work is complete, the homeowner can share the installer’s signed record with an independent manufacturer for warranty registration.

<!-- reader:steps -->

1. **Agree on the work.** A dated quote names six openings, the proposed units and the labor. The homeowner accepts one revision. Extra work, such as an unexpected opening repair, needs a signed change and its own payment decision.
2. **Confirm funds and payment.** The lender owns its approval and confirms availability. The payment rail reports whether the installer was paid. The homeowner can see both milestones.
3. **Register the warranty.** The installer signs a record with the work date, installed models and counts, and enough information to tie the work to the home. The homeowner approves sharing it for the warranty case. The manufacturer checks the installer’s signature and current issuer status under its own rules. It decides whether to register the warranty and issues its own warranty statement if it does.

## When the home changes hands

The proposed [property vault](PROPERTY_VAULT.md) gives the home a permanent on-chain identity. At closing, the buyer registers a fresh key. Eligible installation records can follow the home while the seller’s personal files remain separate. A buyer who missed the handoff can submit a private claim for independent review. Access to an old encrypted file depends on how it was protected.

## What each party can see

Explore what each recipient can see for the same project. Private access depends on the case, the homeowner’s authorization and the source’s terms.

<!-- reader:tabs -->

| Recipient | Can receive | Outside this view |
| --- | --- | --- |
| Homeowner | The accepted quote, project history, finance and payment status, warranty and sharing choices available under their role. | Another applicant’s private evidence unless separately authorized. |
| Installer | Site details, measurements, accepted scope, and status of its own payment. | Income documents, other providers’ quotes and remaining credit. |
| Lender | Authorized applicant and property evidence for the equity application. | Shopping, social activity and unrelated home projects. |
| Manufacturer | The signed installation record, fresh issuer status, and Record’s signed delivery record linking the approved evidence to its warranty case. | The price, loan and full project file. |
| Public lookup | Eligible permits and published property characteristics with source and coverage dates. | Private households, financing and the existence of restricted receipts. |

## What the first pilot proves

> [!NOTE] Scope of the pilot
>
> Live projects use privately shared signed receipts. A separate testnet demonstration uses synthetic records and a public batch commitment.

The pilot brings together one installer, one capital provider, and one independent manufacturer in one service area. Before the first job, the manufacturer confirms which installers it trusts, which fields it needs, and how fresh issuer status must be. It also confirms how it normally collects the same information. [Manufacturer acceptance requirements](DEVELOPER_BRIEF.md#what-the-manufacturer-needs)

Reuse counts when the manufacturer confirms it registered the warranty using the installer’s signed record and skipped its usual request for the same evidence. The pilot tracks jobs started and completed, usable signed records, and approved deliveries. It reports successful reuse out of both delivered cases and all completed jobs, and records why the manufacturer asked for evidence again. [Pilot measures](BUILD_SCOPE.md#measure-pilot-reuse)

## What a neighborhood can learn

A homeowner could use published coverage to find an installer that serves their area. A provider could use approved monthly demand totals to decide where to add a measurement day. The pilot would withhold small groups or rare projects that could identify a household.

Read the [white paper](WHITEPAPER.md) for the full proposal, the [developer brief](DEVELOPER_BRIEF.md) for data flow, or the [market research](MARKET_RESEARCH.md) for the commercial test.
`;export{e as default};