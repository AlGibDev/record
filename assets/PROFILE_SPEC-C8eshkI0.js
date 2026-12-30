var e=`# {{brand}} public and private profile protocol

*Proposed exchange contract · December 2026*

{{parent}} keeps the home’s history. Each record has a source and date. A public lookup can show a permit. **A {{packet}}** is a dated snapshot of the evidence approved for one recipient, purpose and case. An installer’s quote and a manufacturer’s warranty registration require separate approvals.

A profile assembles source-attributed claims and relationships. Each recipient specifies what it accepts, such as a dated field measurement or an income statement from an approved issuer. New application types can define their own templates and use the same request and disclosure model. [Platform specification](PLATFORM_SPEC.md)

## One model for people, homes and organizations

| Primitive | Meaning and example |
| --- | --- |
| **Subject** | The thing described. Start with a person, organization, property or physical component. A home retains its subject identity across sales, and an opening retains its identity when the installed window changes. An account authenticates an actor and can act for a subject with the appropriate authority. |
| **Claim** | A typed assertion by a source about a subject. Examples include a permit issued by a municipality, an opening measured by an installer or an address declared by a person. Keep the source, method, effective and observed times, applicable validity, evidence references, use policy and status. A derived claim cites the inputs and method. |
| **Relationship** | A scoped, dated assertion linking subjects, such as \`owns\`, \`occupies\`, \`isAuthorizedToActFor\` or \`installedIn\`. Keep the evidence and authority specific to the relationship. An owner, co-owner, tenant and property manager can appear on the same home and have different rights. |
| **Request template and case** | A versioned template defines what a named use case needs. A request instantiates it for a recipient application and its case, with explicit subject roles and an expiry. The case binds the people and property relevant to one transaction. |
| **Grant** | The recorded authority for a named recipient to obtain specified information for the case, subject to its source terms. A grant binds the approver, approved requirements or claim revisions, permitted purpose, recipient, mode and expiry. |
| **Presentation and receipt** | The presentation is the {{packet}}. A delivery receipt records which revisions went to whom and under what authority. Later corrections leave the delivered snapshot intact. |

Use opaque internal IDs and namespace the source identifiers. Resolve parcels, buildings and units using the source and jurisdiction. Resolve people using verified account or issuer bindings for the applicable assurance level. Treat email, phone, shared address and wallet control as distinct signals. For instance, authority to order windows can be established through a property role, while a lender can require separate proof of identity and authority to pledge collateral. [NIST Digital Identity Guidelines](https://pages.nist.gov/800-63-4/sp800-63.html), [RESO parcel identifiers](https://www.reso.org/universal-parcel-identifier/)

Give a public property its own reference. In a private share, use randomly mapped aliases scoped to the recipient and, by default, the case. Reuse an alias across cases only for an approved purpose. A private share may link to a public property when the case requires it.

Keep email addresses, government identifiers, wallet addresses and predictable hashes outside the alias scheme. [OpenID Connect pairwise identifiers](https://openid.net/specs/openid-connect-core-1_0.html#PairwiseAlg)

### Authority after a sale

For [registry-backed homes](PROPERTY_VAULT.md), resolve the active controller version and the current role for each disclosure. Bind the grant to that version, a recipient alias and exact evidence. Recheck holds, revocation and source restrictions before issuing or retrieving a package. A superseded key may support a [historical approval](PROPERTY_VAULT.md#check-a-historical-signature) with trusted timing evidence. It cannot authorize another read.

Keep three actions distinct in the interface. **Claim this home** requests review of a role. **Share installation evidence** presents a source statement. **Request warranty service** starts a manufacturer decision. Each has its own actor, purpose, case and outcome. Never copy a seller’s grant, invitation or case alias to the buyer.

The receipt lists only eligible revisions and their recovery outcomes. Adding a private household file must leave buyer-visible counts, errors, notification text and timing of public updates unchanged. A mixed document needs an issuer-signed summary that excludes personal details.

A [claim without a handoff](PROPERTY_VAULT.md#claim-a-home-without-a-handoff) is a private request to review control. Keep it distinct from a source’s assertion about the home. After a sale, split or merger, re-evaluate subject coverage and require new approvals. Never copy grants along lineage edges.

### When a professional is also a homeowner

Property A’s inspection records the professional role in which the inspector performed the work, including the firm and date when available. The inspection event and its report are separate records. A corrected report can have a new revision or issuer while the original event still identifies who performed the work and in what role.

\`\`\`mermaid
%% role-relationships | The inspection links Property A to the inspector’s professional role. Private identity and ownership links lead to Person B and Property B.
flowchart TB
    A["Property A"] --> B["Inspection"]
    B --> C["Inspector role"]
    B --> D["Report revision"]
    C -.-> E["Person B"]
    E -.-> F["Property B"]
    E -.-> G["Consumer profile"]
\`\`\`

Keep the professional record under its source-scoped identifier. Link it to the internal person only after the person proves control of both contexts or an accepted source verifies the match. Store the link as a private, correctable assertion with its method, evidence, scope, dates, and status. Names and addresses can suggest matches for review. If a link is corrected or withdrawn, close the path into the consumer profile and refresh any affected views. Retain the source attribution for the original inspection. Healthcare’s FHIR standard uses a similar distinction between a person, their role records, and the confidence in links between them. [FHIR Person and identity links](https://hl7.org/fhir/R5/person.html), [FHIR PractitionerRole](https://hl7.org/fhir/R5/practitionerrole.html)

In their own workspace, Person B can switch from their professional work to their consumer profile and see projects, quotes, and purchases for their own home. The identity link and the ownership link each need independent permission for the viewer, purpose, and case. Check both before following the links or computing counts. Access to the professional card and both property pages is a separate decision from access to the connection between them. Professional acts, personal ownership, and authority to act for a firm each carry their own evidence.

## What each surface can see

| Surface | Example response | Boundary |
| --- | --- | --- |
| **Public property history** | Eligible permits, physical characteristics and source coverage. | Read a separately published projection. Release individual facts under an explicit public policy. Public pages, search, counts, exports and caches all use the same published dataset. |
| **Public person or business card** | An opt-in display name, bio or provider capabilities. A checked trade credential may be displayed when permitted. | Use a dedicated public reference and chosen fields. Keep household membership and private property links outside the projection. |
| **Personal workspace** | Saved homes, project plans, activity, owned records and prior shares visible to the authorized person. | Apply property and household roles to each operation. A co-owner or delegate receives the evidence their role permits. Search and social activity serve the user’s workspace and authorized personalization. |
| **Partner application** | An installer sees dimensions and project scope. A manufacturer receives approved installation evidence for a warranty case. A lender sees selected property and applicant evidence. | The case and grant govern both the content and the existence of nonpublic information. Before submission, a partner can see request state only. A submitted package can identify that an approved requirement was unfulfilled without revealing which undisclosed data {{brand}} holds. |
| **Source-held evidence** | A lender receives verified income results from its approved provider, or an insurer retrieves an inspection document under its terms. | Keep a protected source reference and retrieve information for the specific grant. Store a receipt or narrow assertion when sufficient. Sensitive uploads and document links inherit recipient, purpose and retention restrictions. |

Build the public projection from eligible inputs before resolving conflicts, ranking or computing derived values. Review combinations too. A location, date and rare type of work can reveal a household even when each field seems harmless. Link a consumer account to a home through separately authorized evidence.

When a public claim is withdrawn, remove or replace it in the export and purge its search and cache entries. Prior public copies can still exist elsewhere.

## Access across opportunity networks

When {{agent}} assists, resolve its tools from the actor, active role, task and case. Keep prompts, evidence, derived answers, history and reminders inside that scope. Never let the model expand it or approve its own request. A switch from owner to professional starts a separate context. [Role examples](NETWORK_SPEC.md#agent-roles-and-triggers)

Treat catalog discovery, private comparison, contact, evidence delivery, aggregate planning and model training as distinct uses. The effective scope is the intersection of the source terms, current actor authority, application purpose and any required grant. Deny an unspecified use. A publisher may authorize a service area for discovery while restricting its calendar to a resident’s private comparison.

A private goal stays with the actor who expressed it. Do not attach it to a public property, share it with a co-owner by default, inherit it on sale or use it in credit or insurance decisions. A provider can see the approved request only after selection and release. Do not expose who else appeared, the user’s budget or why a different provider lost.

An aggregate report needs a reviewed population and release policy of its own. An individual disclosure never enrolls the household in analytics. Test removal from derived outputs and resistance to differencing under the [network release rules](NETWORK_SPEC.md#publish-useful-totals-safely).

## The application contract

A template pins the purpose, subject slots, response formats and the requirements for each field. For every field, define its type and units, whether it is required, accepted sources or verification methods, age limit and allowed alternatives.

Specify which date governs freshness. An installer’s measurement date or the end of a payroll period can govern even when the record is fetched later. A repeat import changes the observed date. A new source assertion can change the effective date.

Use versioned JSON Schemas for the small vocabulary {{brand}} owns. A field commits to its meaning as well as its shape. An asking price, a tax assessment and a valuation estimate are distinct assertions even if each is a dollar amount. Preserve accepted interpretations by pinning template and claim schema versions in each presentation. New integrations can map to their sector vocabulary through adapters, such as RESO for listings, MISMO for mortgage, ACORD for insurance, or FHIR where an authorized health integration needs it. Consumer activity and home commerce data have their own types and purpose boundaries. [JSON Schema](https://json-schema.org/specification), [RESO Data Dictionary](https://dd.reso.org/), [MISMO residential standards](https://www.mismo.org/standards-resources/residential-specifications), [ACORD P&C](https://www.acord.org/standards-architecture/acord-data-standards/Property_Casualty_Data_Standards), [HL7 FHIR overview](https://hl7.org/fhir/overview.html)

An installer application uses an authenticated client to request a recognized template. The server checks that this client can use the template and resolves the subject references within its case. The same request envelope works with a mortgage or KYC template. Example references are fictional.

\`\`\`json title="Installer disclosure request"
{
  "template": "record.window-quote/v1",
  "caseRef": "quote-case-9m2p",
  "subjects": { "property": "property-for-case-7zct" },
  "optionalRequirements": ["openingPhotos"],
  "expiresAt": "2026-12-15T18:00:00Z"
}
\`\`\`

In the example, the template supplies the purpose, the required dimensions and work scope, and the approved optional photo requirement. The installer cannot change the approved purpose, add a private claim field, or substitute another property. A lender template can have \`applicant\`, \`coApplicant\` and \`property\` slots. Each applicant is independently bound to the case and approves their own eligible fields, or the system verifies a delegate’s specific authority. Separate checks bind a credential to the applicant, the applicant to a property role where necessary, and each claim to an issuer acceptable for that use.

A template can also collect case-only answers, such as an applicant’s requested amount, a preferred installation date for this quote, or acceptance of a specific version of terms. Keep those answers with that transaction. Promoting a reusable assertion to the personal or property profile requires a separate, source-attributed write under the applicable policy. A sector adapter can assemble both authorized profile claims and case-only answers into the receiving application’s required submission format.

### Request, authorize, deliver

<!-- reader:steps -->

1. **Request.** A registered client calls \`POST /v1/disclosure-requests\` with the template version and scoped case references. The server stores the exact requested scope and authenticates the recipient independently of the request body. A \`caseRef\` or a notification link locates the request. Access comes from the authenticated client or holder session.
2. **Review.** The authorized person sees the named recipient, case, purpose, exact data or proof to be shared, sources, expiry and any recipient retention terms. Required fields can be declined. Optional fields require a choice. When the application needs less detail, use a narrow claim such as \`roof.replacedYear\` or a source-issued statement that an income threshold was met. If source terms or authority fail, show the person available alternatives, such as a direct provider handoff.
3. **Grant.** Persist the approved field or claim revisions, request revision, policy and template versions, expiry, and recipient binding. V0 grants are for a single disclosure. A repeat delivery of that same immutable package follows its retrieval policy. Fresh data or a material change to the scope, recipient, attachment or response format requires a renewed approval. Recurring access is a distinct, explicit later feature. Accepting a quote, placing an order, or authorizing an equity transaction each requires a separate command and authority.
4. **Deliver.** Re-evaluate active authority, source restrictions and claim status before release. Authenticate the recipient again at retrieval and bind the result to its case and original request. Serialize package issuance and revocation against the grant and make retries idempotent. Gate every later retrieval on active authority. Record the released revisions and minimized delivery metadata. The holder can revoke outstanding access. Explain that revocation governs future retrieval through {{brand}} and that already delivered copies follow the recipient’s obligations.

Apply policy to each value, relationship, attachment and proof. Release it only when the template, confirmed requester, case, holder authority and source terms all permit that use. For derived data, check the input restrictions as well as permissions on the result. Public pages read the published projection. Private cases read only their approved templates and fields.

An authorized response is a frozen case snapshot with a clear outcome and provenance for each supplied answer. The recipient sees missing approved requirements as \`notProvided\`. The holder sees actionable explanations and can supply another eligible source. Unrequested or withheld optional values are omitted. The following abbreviated example shows the kind of envelope the same recipient can retrieve idempotently.

\`\`\`json title="Frozen case response"
{
  "presentationId": "submission-v78k",
  "requestId": "request-m53r",
  "template": "record.window-quote/v1",
  "caseRef": "quote-case-9m2p",
  "issuedAt": "2026-12-10T13:15:00Z",
  "result": "complete",
  "answers": {
    "openingMeasurements": {
      "value": [{ "openingRef": "opening-for-case-j2k8", "widthMm": 914, "heightMm": 1219 }],
      "source": { "displayName": "Example Installer", "method": "site_measurement" },
      "effectiveAt": "2026-12-08T15:00:00Z"
    },
    "workScope": {
      "value": "replace_existing_window",
      "source": { "displayName": "Homeowner", "method": "self_declared" },
      "effectiveAt": "2026-12-10T13:00:00Z"
    }
  }
}
\`\`\`

### Apply the policy to a concrete case

In the example response, the installer receives one measurement and the replacement scope. The optional photo field is absent after the homeowner declines it. The manufacturer uses its own warranty case, grant and subject alias. A quote-case alias resolves only within the quote case.

The holder’s workspace can check which requirements are ready before approval. Use the same source and case policy as the disclosure, under the holder’s own authority. Recipient responses continue to use the frozen presentation contract. [Readiness states and visibility](EVIDENCE_SPEC.md#evaluate-a-case)

> [!NOTE] Retain the delivered revision
>
> If a measurement is corrected after delivery, the earlier package remains the record of what was sent. A fresh response requires the correct revision and authority for that disclosure.

### What I shared

[Try the receipt demo]({{demoUrl}}). The simulation shows how sharing and revocation work. The proposed pilot below adds signature checks and a separately approved order number.

**Evergreen Windows · Warranty case WR-7k4.** On December 19, 2026 at 14:00 UTC, you approved a {{packet}} with Northline Glass’s signed installation receipt R1 and a separate order number. The service signed the delivery manifest at 14:03 UTC. Access expires January 18, 2027. The [registration decision](PROFILE_SPEC.md#what-the-homeowner-keeps) arrived the next day.

The grant controls retrieval of that snapshot. The delivery receipt shows what Evergreen received. Evergreen’s reply says it used R1 for registration REG-42. That last link lets [{{review}}](EVIDENCE_SPEC.md#{{reviewAnchor}}) flag the registration if Northline corrects R1. A download alone leaves the decision unknown.

The receipt covers six Alpine 400 windows installed on April 16. The homeowner sees 24 Juniper Point. Evergreen gets the agreed home reference H17. The {{packet}} excludes the quote, payment, loan, permit and inspection. The signed receipt stays intact. If the only original includes the price, request a narrower signed statement from Northline before sharing.

| Your choice or event | Result | What you can do |
| --- | --- | --- |
| Awaiting approval | Nothing sent | Review the request or decline. |
| Revoked before release | Delivery blocked | Start a new request if needed. |
| Revoked after release | Future retrieval blocked | Ask the manufacturer about its retained copy. |
| Corrected receipt | New approval required | Ask Northline Glass to correct the model. Review R2 before sharing. |

In this example the manufacturer’s retention terms allow it to keep the delivered copy for the warranty term. Withdrawal stops access through {{brand}}. It cannot recall a download. Preserve the original delivery under applicable retention rules. Show only activity authorized for this role, even if the owner also works as an inspector.

### Manufacturer warranty disclosure

Before the first live job, pin the manufacturer’s accepted installers and trusted keys or trust sources, required fields, minimum property binding, and maximum status age in \`record.warranty-share/v1\`. Give the manufacturer a distinct case and property alias. The homeowner approves the exact installer claim revision for that recipient and case. At release, recheck the recipient, permitted scope, source terms, grant and issuer status. [Manufacturer acceptance requirements](DEVELOPER_BRIEF.md#what-the-manufacturer-needs)

| Live package item | Contract |
| --- | --- |
| Original installer-signed \`installation.completed\` | Carries the issuing organization, installed models and counts, work date, and agreed minimum property binding. Deliver the original signed bytes. The manufacturer verifies the signature and checks the issuer and contents against its case policy. |
| Fresh signed issuer status | Binds to the exact claim revision and has an expiry. The manufacturer checks its signature, revision, and freshness. Superseded or revoked claims require review. Stale or unavailable status leaves the check unresolved. |
| {{brand}}-signed delivery manifest | Binds the intended manufacturer, case, template version, delivery time, and approved claim revision. The manufacturer verifies {{brand}}’s signature and matches the manifest to the case and claim. |
| Separately approved case-only answer or label | When required, retain its revision in disclosure history. Keep it separate from the original signed bytes. |

Collect contact details directly with the manufacturer where possible. Exclude price, payment, borrower details and internal identifiers shared across cases. Any changed package requires fresh approval. Keep earlier deliveries under their retention rules.

### What the homeowner keeps

In the [fictional registration](EVIDENCE_SPEC.md#one-registration-request), Evergreen Windows registers six Alpine 400 windows on December 20, 2026. Its reference is REG-42. For a leak at W03, give that reference to Evergreen’s service desk and ask which terms apply.

Keep the manufacturer’s dated decision, reference, product scope, terms edition or link, service contact and transfer instructions where supplied. Mark missing details unknown. A future buyer needs a separate eligibility decision. Prior applicant details stay private.

Only the manufacturer signs \`warranty.issued\`. An authorized operator can record a verified decision. Without a signed return, show issuance evidence as outstanding even if the manufacturer confirmed registration.

## Provenance and proof are separate from access

When a recipient gets a result, distinguish an applicant declaration, an import attributed to its source, an official issuer statement, and a model estimate. Trust an issuer for a particular claim type, jurisdiction and date. An installer can assert what it installed, while a lender determines which identity or income evidence meets its application rules. Track corrections, disputed facts, source availability, issuer status and conflicting evidence. A trusted signature establishes the issuer’s authorship and integrity of that statement. Its suitability still depends on the recipient’s verification policy. [W3C Verifiable Credentials Data Model](https://www.w3.org/TR/vc-data-model-2.0/)

For v0, use a fixed issuer-signed installation or warranty claim with minimal fields. A properly scoped signed claim can be exported intact. Selective disclosure requires a format designed for that purpose, or an issuer that signs a new summary. The pilot warranty package uses a manifest signed by {{brand}} for the recipient, case, template version, delivery time, and approved claim revision. It attests to what {{brand}} delivered. Original issuer signatures remain attached to the statements they cover.

When a second ecosystem needs wallet-based portability, add OpenID4VP and its Digital Credentials Query Language (DCQL) for requesting wallet credentials. Match the credential format and status mechanism to the verifier’s requirements. Bind private presentations to the intended verifier and fresh request challenge. A repeated issuance identifier, stable signature or identifying data can let independent recipients correlate presentations. For correlation-sensitive cases, use recipient-specific issuance or an appropriate unlinkable format after interoperability and privacy review. For enterprise API access, use a supported OAuth authorization service, rich authorization requests when needed, and the FAPI security profile where the partner requires high-assurance access. Keep these transport mechanisms separate from the profile and disclosure policy. [OpenID4VP and DCQL](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html#section-6), [SD-JWT privacy considerations](https://www.rfc-editor.org/rfc/rfc9901.html#section-10), [OAuth Rich Authorization Requests](https://datatracker.ietf.org/doc/rfc9396/), [FAPI 2.0](https://openid.net/specs/fapi-security-profile-2_0-final.html)

The Base Sepolia fixture publishes an aggregate commitment to fictional receipts through EAS and supplies an inclusion path to an independent verifier. Identity and financial records, grants, application packages and cross-subject links stay off-chain. A historical proof can still verify after a claim is superseded or revoked. Keep the delivered status with the frozen presentation. The live manufacturer checks that status is still fresh when it decides and obtains a fresh signed response through an authorized path when needed. A future credential ecosystem can use a shared, cacheable status list to limit issuer tracking. Private shares avoid unique public status URLs and public redirects to private replacement identifiers. If status is unavailable, report it separately from valid inclusion. [Blockchain specification](CHAIN_SPEC.md), [W3C Bitstring Status List](https://www.w3.org/TR/vc-bitstring-status-list/), [EDPB blockchain guidance](https://www.edpb.europa.eu/documents/guideline/guidelines-022025-on-processing-of-personal-data-through-blockchain_en)

## Smallest implementation and acceptance checks

Implement the exchange as a profile module over the existing \`subjects\`, \`subject_relationships\`, \`claims\`, \`claim_evidence\`, \`access_grants\` and \`disclosures\` tables. Validate each enabled template at the boundary. Use distinct database permissions for the public projection and private grants. [Pilot scope and acceptance gates](BUILD_SCOPE.md#scope-gates), [PostgreSQL row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)

Store external references and attachments under access controls. Send private payloads with \`Cache-Control: no-store\`. Serve attachments through an authenticated endpoint when revocation must take effect immediately for future downloads. Minimize audit identifiers and keep evidence values and URLs out of telemetry and notifications. Apply retention and deletion policy to stored files, caches and jobs.

Use \`record.window-quote/v1\` and \`record.warranty-share/v1\` for the live job. Use synthetic cases to test privacy with \`record.property-public/v1\` and extensibility with a fictional mortgage co-applicant. The implementation passes when the following are true.

- A private claim or relationship changing status leaves the publicly visible result, search counts and order, timestamps, ETags and proof links identical. A partner cannot distinguish a hidden claim from an unavailable one before the authorized disclosure. Inspect notifications, webhooks and object URLs as well as API output.
- A signed-in inspector can follow their own verified professional identity to their consumer profile and personally owned home. A reader of the inspection who lacks authority for the ownership relationship sees only the permitted professional path, even when the inspector’s home has a public property page of its own.
- Two inspectors with matching names remain separate until the evidence supports a link. Correcting a mistaken identity link removes the private path. Later firm membership changes stop new authority through that firm while preserving the role and firm attributed to completed work.
- A tenant with a valid quote grant cannot submit owner-only financing authority. One co-applicant’s grant leaves the other person’s records private. Cross-case and cross-recipient replay fails even when the property is the same.
- A source restriction blocks disclosure despite homeowner approval. A stale source, conflicting issuer, changed claim or revoked grant produces the correct release decision. Verify that a revocation committed before release wins the race, and compare the released field set and revisions with the approved preview. Existing delivered bytes remain an exact historical snapshot.
- Live warranty delivery succeeds with the anchor worker and public RPC unavailable. The manufacturer verifies the original installer signature, fresh issuer status, and {{brand}}-signed manifest. Altered signatures, an untrusted installer, a mismatched revision, and cross-case delivery fail the corresponding check. Unknown status leaves the case pending.
- A superseding installer claim retains the earlier snapshot and requires a new approval before delivery. For the separate synthetic publication fixture, valid inclusion for an earlier revision can survive supersession.
- In a separate synthetic mortgage fixture, the same request and grant mechanism applies to a different vocabulary and case authority. Its case-only answers remain with the mortgage submission.

Count a live warranty case as reuse when the manufacturer confirms registration, reliance on the approved installer record, and that it skipped its usual request for the same evidence. [Pilot measures](BUILD_SCOPE.md#measure-pilot-reuse)
`;export{e as default};