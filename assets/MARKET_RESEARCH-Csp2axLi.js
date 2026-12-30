var e=`# {{brand}} market research

*Market research · December 2026*

## The opportunity to test

A homeowner already works with separate installers, retailers and financing providers. A {{packet}} could carry approved evidence between them. The first commercial test is whether an independent manufacturer can register a window warranty using the installer’s signed record and skip its usual request for the same evidence.

Start with window replacement, one service area, and an installer already receiving homeowner demand. Start by asking the warranty team which step takes the most repeat work. Compare the {{packet}} with the cheapest existing route, including an order lookup or an emailed receipt. A later category, such as closets or storage, would need its own operator and a defined use for the resulting evidence. Harvard’s remodeling research offers a way to size category spend in the relevant geography and household segment. Its national home improvement and repair figures cover a much wider market than this product could initially serve. [Harvard Joint Center for Housing Studies remodeling research](https://www.jchs.harvard.edu/research-areas/remodeling/lira)


## The closest existing products

| Existing capability | Implication for {{brand}} |
| --- | --- |
| Hometap combines equity tracking, estimated improvement costs and returns, personalized insights, and partner offers. It may consider receipts and photos for certain renovation adjustments under its investment terms. [Hometap](https://www.hometap.com/faqs) | A homeowner dashboard and a document upload have direct precedents. Test whether an independent manufacturer can use the installer’s signed completion evidence in its existing registration workflow. |
| Haven, formerly HomeBinder, starts with the inspection, coordinates services for a specific household, and shops home insurance through partners. [Haven](https://www.haven.living/about) | Inspection-led onboarding and service matching already exist. Measure how often authorized evidence prefill produces a usable quote or avoids re-collection. |
| The Home Depot’s window service offers professional measurement, a project quote including materials and labor, financing options, and installation. Its process includes confirming measurements before placing a custom order. [The Home Depot](https://www.homedepot.com/services/c/window-installation/e57e696e1) | A single-brand installation journey sets the baseline. A multi-provider record has value if comparable quote scopes and confirmed measurements can travel with permission and providers accept them. |
| GreenSky documents customer authorization and progress payments subject to staged funding limits. Trovy offers a card linked to a home-equity line. [GreenSky merchant FAQ](https://www.greensky.com/merchant-faq/), [Trovy](https://trovy.com/trovy-card/) | Project-stage disbursement and card access are distinct existing funding patterns. Product terms dictate what the platform can authorize or reconcile against the order. |

Figure publishes partner paths for private-label borrower experiences and embedded HELOC offers. Its inquiry guide describes prefill, quote generation, handling exceptions, and handing the borrower to Figure. Its advertised fixed- and variable-rate lines draw the full initial amount net of the origination fee, with terms for additional draws. Its partner page also limits mortgage solicitation or applications for New York properties through that site. A first integration should use the partner’s contracted product and jurisdiction rules. A funded applicant and a contractor’s settled invoice each require evidence from the relevant provider. [Figure partner documentation](https://docs.figure.com/), [Figure HELOC partner product disclosures](https://www.figure.com/partner-heloc/affiliates-and-apis/)

### What becomes useful at neighborhood scale

<!-- reader:figure:service-tiles -->

A provider can publish its service area, work categories and availability. An approved monthly demand total could help it decide where to add a measurement day. Record the period, geography and coverage for each aggregate. Keep individual quotes, addresses and applicant details in their own approved workflows.

Compare the signal with the provider’s existing site-visit-to-quote rate. Filter inputs before counting or ranking, and withhold small groups whose unusual work or narrow time window could identify a home.

### Value to the next owner

[HomeZada](https://www.homezada.com/faq) describes a seller or agent transferring the published portion of a home file. A harder commercial question is whether a manufacturer will accept eligible private history when the seller is unavailable. Rehearse one cooperative handoff and one [reviewed control claim](PROPERTY_VAULT.md#claim-a-home-without-a-handoff) with the same product. Ask what the manufacturer needs, how long a decision takes and whether another inspection is required. Count first registrations, subsequent transfers and service decisions separately.

## The on-chain case

Figure’s loan origination system uses Provenance Blockchain for recording and managing loan assets. Its developer material describes storing underlying loan records in an encrypted object store. This is a precedent for a capital provider managing the loan asset while private material remains access-controlled. The live warranty handoff uses the private signed installer record and current issuer status. The Base Sepolia demonstration uses fictional receipts to test independent verification of publication. A partner may separately choose on-chain settlement when its payment terms and capabilities support it. Loan ownership, evidence verification, and settlement each need their own authoritative record and reconciliation path. [Provenance loan origination system](https://developer.provenance.io/docs/learn/provenance-applications/loan-origination-system-los/), [Provenance Figure loan model](https://developer.provenance.io/docs/learn/provenance-applications/loan-origination-system-los/assets/)

## Pilot and commercial tests

Start with one installer’s existing job in one service area. An ordinary payment qualifies. For one product family, ask an independent manufacturer which [registration request](DEVELOPER_BRIEF.md#what-the-manufacturer-needs) it could skip and how it would confirm reliance. One success establishes feasibility. Repeat business at the same home tests longer-term value.

Keep two other questions separate from registration.

- **Quote speed.** Compare at least 30 qualified projects across existing and proposed flows. An illustrative target is a 25% reduction in median intake-to-actionable-quote time with no increase in remeasurement or scope disputes. Retain lead, quote, contract, installation and dispute counts.
- **Optional equity financing.** Track selection, applications, approvals, funding and settlements independently. Compare contribution per completed job after fees, incentives, support, disputes, refunds and incremental labor. Review the actual role, product and jurisdiction before including financing compensation.

### Measure the second handoff

Count one manufacturer warranty case per live job. Retries and corrected deliveries stay with that case. Keep pending decisions and unsuccessful registrations in the applicable denominators.

| Measure | Definition | Illustrative tally |
| --- | --- | --- |
| Completion | Paid projects completed and accepted, out of live pilot jobs started. | 10 of 12 jobs started. |
| Usable signed evidence | Completed jobs with a signed installer record that meets the warranty template and issuer requirements, out of completed jobs. | 8 of 10 completed jobs. |
| Approved delivery | Cases where the manufacturer received the usable signed record under a grant, out of jobs with usable signed evidence. | 5 of 8 jobs with usable records. |
| Reuse without repeat collection | Delivered cases where the manufacturer confirms it registered the warranty, relied on the installer’s record, and skipped the usual request for the same evidence. Report against delivered cases and all completed jobs. | 3 of 5 delivered cases and 3 of 10 completed jobs. |
| Repeat collection | Delivered cases where the manufacturer requested the same evidence again, out of delivered cases. Record what it requested and why. | 1 of 5 delivered cases drew a repeat request to confirm the model. |

The five fictional deliveries break down as 3 confirmed, 1 repeat, 1 pending. That gives 3/5 delivered cases and 3/10 completed jobs. Registration after a repeat request still counts as a repeat. Mark an empty denominator unmeasured. Track subsequent repairs, transfers and manufacturer lookups separately. [Pilot measures and outcome capture](BUILD_SCOPE.md#measure-pilot-reuse)

### Who saves time

Compare jobs of similar complexity for the same product and channel. From evidence preparation to the decision or cutoff, time consent, signing, follow-up, corrections and support. Count operator minutes once. Report elapsed waiting time, pending cases and completion rates separately.

| Participant | Usual | With a {{packet}} |
| --- | --- | --- |
| Homeowner | 12 | 3 |
| Installer | 2 | 4 |
| Manufacturer | 8 | 5 |

In this fictional example, active effort falls from 22 to 12 minutes. The 10 minutes saved include nine for the homeowner and three for the manufacturer, offset by two extra minutes for the installer.

If the manufacturer pays, value its three minutes at its labor rate. Add direct costs avoided and subtract incremental support, integration cost per case and the offered price. Count each cost once. The homeowner’s time has independent value.

Before repeating, agree on the payer, price, cohort size, observation period, baseline, minimum savings and acceptable error and repeat rates. These remain open. Proceed only with repeatable savings, acceptable quality, positive payer value and a paid commitment. Revise the process if it shifts uncompensated work to the installer. Stop if no genuine request disappears.

### After the pilot

In the [FORTIFIED process](https://fortifiedhome.org/getting-started/), an evaluator documents the work and IBHS reviews the evidence. Could an authorized label and installation record save a step during evaluation or [renewal](https://fortifiedhome.org/renew-your-designation/)? Investigate only if an evaluator identifies the specific item it could replace, the expected saving and any independent inspection still required. This question assumes no partnership, designation or premium reduction.

## Who might pay for a data network

These are hypotheses for separate trials. A single registration cannot establish demand for any of them.

| Possible payer | Service to test | Baseline and reason to stop |
| --- | --- | --- |
| Application developer | Maintained access to multiple permitted scheduling sources | Compare hours to connect, refresh and retire each feed with direct vendor work. Stop if each mapping requires a new application. |
| Manufacturer | Verified installation handoffs | Compare total cost per successful registration with the existing order lookup. Stop if evidence gets collected twice. |
| Service operator | A delayed report of unmet demand by service area | Compare the resulting visit rate and cost with a route planned from existing bookings. Withhold reports when coverage or privacy is inadequate. |

### Test a local decision

For one service area, compare ordinary directory search with a date-aware search. Agree on a minimum improvement, observation window and acceptable effort before enrollment. Use distinct confirmed goals at entry as the denominator. Count a timely visit only when the responsible participant confirms it. Report missed deadlines, withdrawals, unknowns and provider time separately. Invitations and views measure activity.

Measure whether a second source improves coverage at a lower incremental cost and whether a second application can reuse it under independent permissions. Include mapping, verification, corrections, support, licensing and removal costs. Count paid renewals separately from trial adoption. A speculative market for household data is unnecessary to this test. See [network acceptance tests](NETWORK_SPEC.md#acceptance-tests).
`;export{e as default};