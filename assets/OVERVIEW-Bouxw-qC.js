var e=`# Executive overview

## A network people can use

**{{network}} begins with a question someone wants answered.** Can I get six windows measured by April 10? Should my business add a day of visits? Can a manufacturer register a warranty without asking for the same details twice?

The proposed network connects people’s stated goals with records that businesses and institutions already maintain. Each contributor describes the source, coverage, freshness and allowed uses of its data. An application can combine eligible records for one decision and return what happened. A different application can reuse the connection under its own terms.

## The {{cube}} and {{agent}}

The **{{cube}}** is the network. Each face represents a named subset of data. The Permits face could bring together records from many municipalities through one common interface. The visible set changes as the question changes. Anyone building an authorized application can use the same interfaces.

**{{agent}}** is the AI agent. It works for the person asking, within that role and case. One final inspection event could prompt an owner to prepare warranty evidence, help a listing agent document an improvement or tell an installer which job still needs a receipt. Each sees different records. A trigger starts a review. Sharing remains a separate choice.

## What changes when a dataset joins

| Contributor | What becomes possible |
| --- | --- |
| A homeowner sets a deadline | A private goal can guide a search. The owner chooses whom to involve. |
| An installer publishes a calendar | A local app can show an opening that fits. The installer still confirms the visit. |
| A local program publishes its rules | The owner can check deadlines and eligible products before ordering. |
| A manufacturer reports its decision | The owner gains a service reference and the installer learns whether its receipt saved work, where permitted. |

Together these participants form an **opportunity network** around a home project. Other groups could use the same approach for repair, training or neighborhood service planning. No participant gets a directory of private needs.

{{parent}} starts with the history of a home. A **{{packet}}** is a dated snapshot of evidence approved for one recipient, purpose and case. **{{review}}** identifies what needs review after a change. Read the [network specification](NETWORK_SPEC.md) for source onboarding and application access.

## One project, a record the next provider can use

Follow one fictional job at 24 Juniper Point.

<!-- reader:steps -->

1. **Agree on the work.** You accept a $12,000 quote for six windows. Any extra work needs separate approval.
2. **Keep the receipt.** Northline Glass signs for six Alpine 400 windows installed on April 16. The payment provider confirms settlement separately.
3. **Approve the {{packet}}.** Evergreen Windows gets the signed receipt and a separately approved order number for this registration. It checks the signature and current status, then decides. Keep its reply for future service.

[{{review}}](EVIDENCE_SPEC.md#{{reviewAnchor}}) shows what depends on a record when it changes. If Northline corrects the kitchen window’s model, the registration needs review because Evergreen used the original receipt. The first {{packet}} stays on file. You decide whether to share a new one. Evergreen decides whether to update the registration.

{{review}} also works without a {{packet}}. In [the property history demo]({{historyUrl}}), a county revision changes the assessed value and land share. Lot coverage stays the same.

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

A booking tells us a provider had work. A confirmed missed deadline can tell us where capacity was short. An unanswered request has an unknown outcome. Count projects once, even when residents compare several providers. Use approved, delayed totals with known coverage. Withhold results that could identify a household.

After the warranty pilot, test whether a second installer can supply a different calendar format without changing the application. Then test whether a separately authorized planner can reuse that connection to shorten waits. A business might pay for a maintained feed or a service that saves staff time. Measure the benefit before expanding.

Read the [white paper](WHITEPAPER.md) for the proposal, the [developer brief](DEVELOPER_BRIEF.md) for data flow or the [market research](MARKET_RESEARCH.md) for the commercial test.
`;export{e as default};