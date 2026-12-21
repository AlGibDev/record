var e=`# Executive overview

**Drop by Lot Lake** is a proposal for sharing evidence of work on a home. The installer already knows which six windows went in. Why should the homeowner have to find the model numbers again?

[Lot Lake](https://lotlake.com/) keeps the home’s history, with a source and date for each record. **A Drop** is a snapshot of the evidence you approve for one recipient, purpose and case. You can share a signed installation receipt for a warranty while keeping the price private.

## One project, a record the next provider can use

Follow one fictional job at 24 Juniper Point.

<!-- reader:steps -->

1. **Agree on the work.** You accept a $12,000 quote for six windows. Any extra work needs separate approval.
2. **Keep the receipt.** Northline Glass signs for six Alpine 400 windows installed on April 16. The payment provider confirms settlement separately.
3. **Approve the Drop.** Evergreen Windows gets the signed receipt and a separately approved order number for this registration. It checks the signature and current status, then decides. Keep its reply for future service.

[Ripple](EVIDENCE_SPEC.md#ripple) shows what depends on a record when it changes. If Northline corrects the kitchen window’s model, the registration needs review because Evergreen used the original receipt. The first Drop stays on file. You decide whether to share a new one. Evergreen decides whether to update the registration.

Ripple also works without a Drop. In [Lot Lake’s property history](https://lotlake.com/#repository), a county revision changes the assessed value and land share. Lot coverage stays the same.

## When the home changes hands

Imagine one window leaks eight years later. A verified buyer could use the installation history to identify it and ask for service. The manufacturer decides whether coverage transfers and whether it covers the repair. [Compare warranty terms](PROPERTY_VAULT.md#when-a-warranty-follows-the-home).

If the seller missed the handoff, the buyer can request independent review. They might recover a survey while the installation record stays locked. The seller’s private files stay separate. [Compare handoff scenarios](PROPERTY_VAULT.md#compare-the-outcomes).

## What each party can see

Access depends on the person’s role, the specific request and the source’s sharing terms.

<!-- reader:tabs -->

| Recipient | Can receive | Outside this view |
| --- | --- | --- |
| Homeowner | Quote, project history, payment, warranty and sharing history. | Another applicant’s private records without permission. |
| Installer | Site, measurements, accepted scope and payment status. | Income, competing quotes and remaining credit. |
| Lender | Approved applicant and property evidence for an equity application. | Shopping and unrelated projects. |
| Manufacturer | Approved installation details, issuer status and signed delivery record. | Price, loan and full project file. |
| Verified next owner | Eligible history they can recover and their own case receipts. | Prior household files, permissions and accounts. |
| Public lookup | Published permits and property facts with sources and dates. | Private households, financing and the existence of restricted receipts. |

## What the first pilot proves

Start with one paid job, one installer and one independent manufacturer. An ordinary payment is enough. Agree in advance on [what the manufacturer accepts](DEVELOPER_BRIEF.md#what-the-manufacturer-needs) and which request the record could replace.

Count reuse only when the manufacturer confirms it registered the warranty using the signed record and skipped its usual request for the same evidence. Report successes out of delivered cases and all completed jobs. Track repeat requests and their reasons. [Pilot measures](BUILD_SCOPE.md#measure-pilot-reuse)

> [!NOTE] Separate demonstrations
>
> The first job uses private signed receipts. Experiments with public proofs and changes of vault control use fictional data.

## What a neighborhood can learn

Homeowners could search published service areas for an installer. Approved monthly demand totals could help installers choose where to add a measurement day. Withhold small groups or unusual projects that might identify a household.

Read the [white paper](WHITEPAPER.md) for the proposal, the [developer brief](DEVELOPER_BRIEF.md) for data flow or the [market research](MARKET_RESEARCH.md) for the commercial test.
`;export{e as default};