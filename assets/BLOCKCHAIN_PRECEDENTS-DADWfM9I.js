var e=`# Blockchain precedents for Neighborhood Intelligence

Research brief · December 7, 2026

The closest examples cover different parts of Record. ProofChain published a home-history design. Commonlands took person-and-property documentation into a lending pilot. Figure operates a marketplace and registry for loan assets. The evidence behind each claim is described below.

## Closest attempts

### Home and building records

**ProofChain.** Owner-controlled home history with attestations attributed to contractors, inspectors, insurers and municipalities. Its published design batches signed events into Merkle roots anchored to Bitcoin and Ethereum. Public sample report for a demo home. Its linked sample property returned an error during review. Live issuer relationships, production anchors and transaction volume remain unverified. [How it works](https://proofchain.world/how-it-works), [Anchor design](https://proofchain.world/trust-tech), [Sample report](https://proofchain.world/sample-report)

**ReCheck Green Box / OriginTrail.** A queryable building logbook combines documents, maintenance records and sensor data. The EU-funded project used OriginTrail's Decentralized Knowledge Graph for provenance and timestamps and kept private commercial real estate data on premises. Completed R&D project with a user portal and report generator. The deliverable documents cross-vendor queries and graph provenance. It provides an architectural precedent for a building graph with a separate proof layer. [ONTOCHAIN project report](https://ontochain.ngi.eu/sites/default/files/deliverables/D4.9.pdf#page=21), [ReCheck project summary](https://recheck.io/blog/events/digital-building-logbook-for-buildings)

### Portable credentials and lending

**Commonlands.** Community-verified land-use and identity claims support portable certificates. Its current verification instructions describe matching the certificate PDF to a hash in a Hedera transaction. This is a real precedent for institutions accepting evidence that connects people, land and a local community. CARE reports that its Uganda pilot documented more than 2,500 plots and that partner Nile Microfinance issued more than 160 cash loans. The pilot covered community land documentation and microfinance. [CARE pilot report](https://www.care.org/wp-content/uploads/2024/07/CARE_Brief-4_Commonlands_Digital.pdf#page=7), [Commonlands](https://commonlands.org/), [Certificate verification instructions](https://commonlands.org/legal)

**Figure / Provenance.** Figure's DART registry uses Provenance to track loan ownership and servicing rights. Figure Connect provides a marketplace for loans including home-equity lines of credit. The object tracked is the loan asset. Production. Figure reported about $3.9 billion in cumulative third-party HELOC volume on Figure Connect through December 31, 2025. That figure measures the loan marketplace. [Figure 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/2064124/000206412426000009/figr-20251231.htm)

**FinClusive / Verida / cheqd.** A holder can receive a reusable KYC or KYB credential, store it privately, and share it with an application that can check its status. This is the person-side precedent for reusing verification with different recipients. The partners announced an end-to-end solution following an earlier proof of concept. The announcement gives no cross-institution adoption figures. [Launch announcement](https://cheqd.io/blog/introducing-the-first-regulatory-compliant-reusable-kyc-kyb-digital-credential-solution/)

### Title and settlement

**Propy.** Blockchain-based recording for deeds and property transactions. This covers a property transaction or title milestone in the broader lifecycle. Propy reports a 2018 South Burlington recording pilot and describes its subsequent on-chain title registry. [South Burlington pilot](https://medium.com/propy/first-government-sanctioned-blockchain-recorded-real-estate-deal-in-the-us-bb83e8292a7f), [Title registry white paper](https://propy.com/home/static/PropyWhitepaper2025.pdf)

**SmartRenovate.** Homeowner, contractor and inspector workflow for milestone approval, document hashes and USDC escrow. A direct precedent for the renovation payment design. ETHGlobal HackMoney 2026 project built on Arc Testnet. The showcase demonstrates a prototype workflow. [ETHGlobal project](https://ethglobal.com/showcase/smartrenovate-nuoid)

Two other published designs help place this proposal in context. Property Passport UK markets a public verification page and a blockchain identity badge for eligible home passports. A published U.S. patent application describes an NFT-linked home record that can hold renovations, insurance and warranties and allow selected professionals to contribute. These sources establish product and design precedents, respectively. [Property Passport UK](https://www.propertypassport.uk/blockchain-verification), [Published patent application US20260065389A1](https://patents.google.com/patent/US20260065389A1/en)

Other examples cover narrower parts of the concept. Ottó described privacy-preserving identity attestations for financial services. HM Land Registry and its partners replayed a completed property sale in a Corda prototype covering identity, payments, conveyancing and a registry update. CommonsHood researchers tested a blockchain wallet with local initiatives, including community exchange and a library of things. Each is a precedent for a workflow with a defined set of participants. [Ottó project description](https://ottoblockchain.medium.com/about), [HM Land Registry Digital Street](https://hmlandregistry.blog.gov.uk/2019/05/24/could-blockchain-be-the-future-of-the-property-market/), [CommonsHood researchers' report](https://academic.oup.com/policyandsociety/article/41/3/373/6540164)

### How to read the evidence

<!-- reader:accordions -->

- **A public design or sample report.** It can show a proposed data model and a convincing interface. Independent adoption requires evidence of real issuers, recipients and completed exchanges.
- **A defined field pilot.** It can demonstrate use within a particular population, jurisdiction and workflow. Identify which steps were exercised and which organization relied on the outcome.
- **Production in a related market.** Volume tells you the size of the activity measured. For Figure Connect, it measures loan assets on a marketplace. Look for a separate measure of home-service evidence reuse before drawing conclusions about this proposal.
- **A prototype or published patent application.** It can establish prior design work. Evidence of commercial adoption, interoperability or issuer acceptance comes from observing those outcomes in use.

## What the vault must demonstrate

The projects above document parts of a handoff. None of the sources reviewed demonstrates a new buyer recovering selected private records without the seller while unrelated personal history stays undiscoverable. That is the test for [Record’s vault](PROPERTY_VAULT.md#compare-the-outcomes).

| Evidence | Design decision | How to test it |
| --- | --- | --- |
| [ReCheck’s logbook](https://recheck.io/blog/events/digital-building-logbook-for-buildings) describes continuity across a sale. [HomeZada](https://www.homezada.com/faq) describes a publisher transferring a selected copy of the published Zada File. | Compare a cooperative handoff with a missing seller. | Remove the seller and restore a survey with an independent quorum. An unenrolled revision stays locked. |
| [Commonlands](https://commonlands.org/legal#appendix-d) checks certificate integrity. [HM Land Registry](https://www.gov.uk/government/publications/encouraging-the-use-of-digital-technology-in-identity-verification-pg81/practice-guide-81-encouraging-the-use-of-digital-technology-in-identity-verification) separately checks the transferor’s connection to the property under its digital identity standard. | Check the document, person, unit and current capacity independently. | Present a genuine document for the neighboring unit. It confers no control. |
| [Digital Street](https://hmlandregistry.blog.gov.uk/2019/05/24/could-blockchain-be-the-future-of-the-property-market/) used a copy of the register to replay a completed sale. | Require an independent closing event and model cancellation while the registry update is pending. | A disputed change reaches finality. Both parties remain on hold until review. |
| [EAS batch timestamping](https://github.com/ethereum-attestation-service/eas-docs-site/blob/main/docs/developer-tools/verify-timestamp.md) establishes prior inclusion. Figure’s DART tracks rights over a loan. | Give evidence, loan rights and vault authority separate histories. | A loan sale leaves vault control unchanged. A home sale ends the seller’s grant while historical inclusion still verifies. |

The [warranty comparison](PROPERTY_VAULT.md#when-a-warranty-follows-the-home) adds a separate commercial test. Can a manufacturer use the recovered evidence for the next owner under the applicable terms? Record the manufacturer’s actual decision, including any repeat collection.

## What Record would need to show

**Start with one real handoff.** Run an equity-funded window replacement. The installer signs the completion statement, and the manufacturer issues its own warranty statement. With the homeowner’s authorization, an independent recipient checks the signature, current status and publication proof as applicable. Track whether the evidence helps with a real decision and whether eligible home history remains usable after an authorized transfer.

**The chain gives an outside party a way to verify the receipt.** Keep the graph, contact information, permissions and documents off-chain. Publish a batch commitment for eligible signed records. A recipient receives the disclosed statement and its inclusion proof and can verify that it was committed by a particular time. The issuer's signature identifies who made the claim and the status check says whether it still stands. The recipient sets the standards it uses to accept the claim. Ethereum Attestation Service already documents batch timestamping and independently checking inclusion. [EAS batch timestamping](https://docs.attest.org/docs/developer-tools/verify-timestamp), [Record chain design](CHAIN_SPEC.md)

**A relationship can be useful in one context and private in another.** For example, a service recipient can verify the contractor's role in a particular job without receiving that contractor's personal property relationships. Keep permissions on the relationship as well as on the fields. Neighborhood intelligence can use appropriately aggregated service patterns and authorized provider coverage. The cross-application design is tested when partners can reuse evidence while receiving only the relationships and facts they are allowed to see. [Record profile model](PROFILE_SPEC.md)

**Count real reuse.** Measure completed jobs, usable issuer-signed receipts and cases where a second organization accepted the evidence and skipped collection. Count publication separately as a technical milestone.
`;export{e as default};