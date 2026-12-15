var e=`# {{brand}} market research

*Market research · December 2026*

## The opportunity to test

A homeowner already works with separate installers, retailers and financing providers. The opportunity is to carry approved evidence between them. The first commercial test is whether an independent manufacturer can register a window warranty using the installer’s signed record and skip its usual request for the same evidence.

Start with window replacement, one service area, and an installer already receiving homeowner demand. Windows test several difficult handoffs at once, including sizing, labor and materials, quote revisions, funding, installation, and warranty. A later category, such as closets or storage, would need its own operator and a defined use for the resulting evidence. Harvard’s remodeling research offers a way to size category spend in the relevant geography and household segment. Its national home improvement and repair figures cover a much wider market than this product could initially serve. [Harvard Joint Center for Housing Studies remodeling research](https://www.jchs.harvard.edu/research-areas/remodeling/lira)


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

Recruit one window installer with an existing queue and a historical quote baseline, one capital provider with an approved equity workflow, and one independent manufacturer in one service area. Agree on the manufacturer’s accepted installers, required fields, issuer-status freshness, and normal registration steps before the first live job. An ordinary-payment job can rehearse the handoff while the lender integration is prepared. Track it as ordinary payment. Keep the lead, quote, contract, installation, and dispute counts alongside the warranty measures. [Manufacturer acceptance requirements](DEVELOPER_BRIEF.md#what-the-manufacturer-needs)

1. **Provider value.** Time a minimum of 30 qualified projects across the existing and proposed flows. A suggested target is a 25% reduction in median intake-to-actionable-quote time with no increase in remeasurement or scope disputes. Record where installers still need to collect details or remeasure and why.
2. **Evidence reuse.** The installer signs a completion record with the work date, installed models and counts, and the minimum information the manufacturer needs to tie the installation to the home. The homeowner approves it for that warranty case. The manufacturer receives the signed record, fresh issuer status and Record’s signed delivery manifest. It checks them under its own policy, decides whether to register the warranty, and issues its own warranty statement if it does. The pilot aims to observe at least one registration that used the installer’s record in place of the usual request for the same evidence.
3. **Economics and funding.** Ask the operator to pay for continued use after the pilot. Track contribution per completed job after processor costs, incentives, support, refunds, disputes, and incremental fulfillment labor. Measure financing selection, applications, approvals, funding, and settlements separately. Keep the commercial case testable with ordinary payments, and include any compensation tied to financing only after review of the actual role, product, and jurisdiction.

Expansion follows the strongest observed source of demand. Repeat transactions from the same property test the long-term homeowner proposition. Manufacturer-confirmed warranty registrations with a skipped evidence request test whether the record saves work across organizations. Funded projects test the incremental value and operational cost of embedding equity.

### Measure the second handoff

Count one manufacturer warranty case per live job. Retries and corrected deliveries stay with that case. Keep pending decisions and unsuccessful registrations in the applicable denominators.

| Measure | Definition | Illustrative tally |
| --- | --- | --- |
| Completion | Paid projects completed and accepted, out of live pilot jobs started. | 10 of 12 jobs started. |
| Usable signed evidence | Completed jobs with a signed installer record that meets the warranty template and issuer requirements, out of completed jobs. | 8 of 10 completed jobs. |
| Approved delivery | Cases where the manufacturer received the usable signed record under a grant, out of jobs with usable signed evidence. | 5 of 8 jobs with usable records. |
| Reuse without repeat collection | Delivered cases where the manufacturer confirms it registered the warranty, relied on the installer’s record, and skipped the usual request for the same evidence. Report against delivered cases and all completed jobs. | 3 of 5 delivered cases and 3 of 10 completed jobs. |
| Repeat collection | Delivered cases where the manufacturer requested the same evidence again, out of delivered cases. Record what it requested and why. | 1 of 5 delivered cases drew a repeat request to confirm the model. |

The tally is fictional. In this example, one delivered case was still pending. Before the pilot, document the manufacturer’s usual intake for comparable installations. Record registration outcomes and elapsed time from delivery to decision. Compare staff time or manual steps for the same evidence collection and review with the usual intake. Log why a case stopped or needed more work, including a declined grant, unsupported installer, missing field, or unavailable issuer status. [Pilot measures and outcome capture](BUILD_SCOPE.md#measure-pilot-reuse)
`;export{e as default};