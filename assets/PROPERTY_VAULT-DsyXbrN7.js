var e=`# {{brand}} property vault and identity

*Proposed protocol · December 2026 · Synthetic examples*

A buyer moves in and discovers a leak around one of six replacement windows. The installer has closed. The manufacturer wants the model, installation date and evidence that its warranty follows the home. The seller never handed over the vault.

With {{brand}}, the buyer could find the existing property, prove their authority, register a fresh key and request the eligible installation record. If the file cannot be recovered, the buyer can still control the vault and ask the manufacturer to reissue evidence. The previous owner’s loan application stays private throughout.

**The home keeps its identity. Each controller keeps their own private keys.** A sale changes who can authorize future use. The terms for each product determine what coverage continues and what the buyer must do. The manufacturer assesses the request. A court or land authority can resolve a title question outside {{brand}}.

> [!NOTE] Scope of the proposal
>
> These are design and test requirements. The examples use fictional homes, approvals and keys. The proposed registry tracks control of a property vault. It has no power to convey real estate, settle a loan or resolve a legal dispute.

**What the evidence supports.** [ReCheck](https://recheck.io/blog/events/digital-building-logbook-for-buildings) describes a transferable building logbook. [HM Land Registry](https://hmlandregistry.blog.gov.uk/2019/05/24/could-blockchain-be-the-future-of-the-property-market/) replayed a completed sale. [Commonlands](https://commonlands.org/legal#appendix-d) documents how to verify a land certificate against a published hash. Each answers a different question. The [precedents reviewed](BLOCKCHAIN_PRECEDENTS.md#what-the-vault-must-demonstrate) leave the full missing-seller case unproven. {{brand}} must show that a verified buyer can recover eligible evidence while the seller’s private history remains undiscoverable.

## What happens to open requests

End seller-specific matching against the property when authority ends. Stop queued disclosures and review active cases. Keep personal goals, provider shortlists, declined proposals and private budgets with the person. A buyer may start a new service request using recoverable installation evidence under a new permission. An outstanding agreement follows its actual terms and the responsible parties’ decisions.

## One home across two owners

Use \`7F3A·9C21\` as a short display label for an opaque, randomly assigned identifier. The full identifier includes a registry namespace and a collision-resistant random value. A new address, owner, device or storage provider leaves that identifier intact.

\`\`\`mermaid
%% vault-continuity | The home keeps one identity while the seller and buyer authorize different periods of its history.
flowchart TB
    P["Home 7F3A · 9C21"] --> A["Version 7 · seller"]
    A --> B["Verified change of control"]
    B --> C["Version 8 · buyer"]
    A --> D["Signed installation"]
    D --> E["Eligible history"]
    C --> E
    E --> F["New warranty request"]
\`\`\`

**What the homeowner sees.** Open the home to see the verified property match, current role and key status, available property records, pending requests, active grants and recovery coverage. Choose **Start a project**, **Transfer control**, **Claim this home** or **Replace a key**. Show the consequences of each approval before signing. Keep disputes, evidence and recovery contacts visible only to authorized participants.

**What an outsider sees.** A person with the registry reference can check the current version and verify a presented public key against its commitment. A public property search can separately show permitted facts with sources and coverage dates. Neither view lists private files, applicants, requests or recovery contacts.

### Compare the outcomes

Choose a transfer, control claim, recovery or warranty case. The examples show the reviewer’s reasoning alongside the buyer’s permitted result. A real buyer sees only their own case and authorized items.

<!-- reader:vault -->

| Scenario | Current control | What the buyer can do |
| --- | --- | --- |
| Before sale | Seller at v7 | See public facts. A due diligence package requires a separate, expiring grant. |
| Normal closing | Buyer at v8 after finality | Use approved property records released to the new encryption key. Create fresh grants. |
| Sale canceled | Seller remains at v7 | Pending handoff expires. Destroy staged access and revoke transaction-specific invitations. |
| Cancellation after submission | Last confirmed v7, outcome pending | Neither party can obtain protected files. If v8 finalizes under dispute, the hold follows it. |
| Missed transfer | v7 remains recorded, sensitive actions held after a verified signal | Submit evidence privately and track review. No access to protected records yet. |
| Disputed claim | v7 under review | Respond to challenges. Neither side can bypass the hold by submitting another request. |
| Claim approved | Buyer at v8 after finality | Start new work immediately. Recover eligible files where possible and request reissue for the rest. |

A normal closing and an approved control claim are alternative paths. Starting from v7, at most one can produce v8. A later correction requires another authorized version.

## Identity, vault and exchange

\`\`\`mermaid
%% vault-boundaries | The registry authenticates a key binding. {{brand}} checks authority and source terms before the vault releases a case-specific package.
flowchart TB
    A["On-chain property version"] --> B["Verify public key binding"]
    C["Owner signs one request"] --> B
    B --> D["Check current authority"]
    E["Roles and source terms"] --> D
    D --> F["Enforce grant at release"]
    G["Encrypted vault"] --> F
    F --> H["Named recipient and case"]
\`\`\`

| Responsibility | What it holds | What it establishes |
| --- | --- | --- |
| Identity registry | Opaque ID, version, prior state commitment, controller key commitment, policy commitment, lifecycle status and optional lineage commitment | Which binding is current in an approved registry and which versions preceded it |
| Private property resolver | Jurisdiction, source identifiers, parcel, building and unit matches, dated aliases and supporting evidence | Which real-world subject the ID refers to, with explicit uncertainty |
| Authority service | Dated roles, co-owner rules, verified decisions, challenges, holds and revocations | Who can approve a specific action now |
| Encrypted vault | Signed revisions, encrypted files or permitted source references, per-file wrapped keys and recovery eligibility | Which evidence is available and how an authorized party can access it |
| Exchange | Recipient-specific aliases, templates, signed grants, delivery manifests, status and reliance receipts | Exactly what was shared with whom and why |
| Independent verifier | Trusted registry and issuer configuration, version proofs and the received package | Separate verdicts on integrity, current authority, evidence status and disclosure scope |

### Enroll a home once

1. **Resolve the subject.** Search approved sources by jurisdiction and source reference. Distinguish parcel, structure, unit and common elements. An address locates candidates. An address match alone cannot authorize enrollment.
2. **Check for an existing identity.** Lock the canonical source binding and dated aliases while checking for matches. Resume an existing claim if appropriate. Route ambiguity, reused parcel numbers or duplicate registrations to review. Do not disclose another claimant’s identity.
3. **Verify the initial controller.** Check identity, role, underlying property authority and co-owner policy independently of key possession. Require proof of possession of a fresh signing key and a separate encryption key binding. A registrar attests to the decision under a versioned policy.
4. **Register and confirm.** Submit one creation for the reserved ID. Reconcile an uncertain result by operation ID. Enable registry-dependent authority only after the approved chain reaches finality and the private binding agrees. An unclaimed subject can remain without an active controller.
5. **Set recovery choices.** Explain which records are recoverable, who can assist and what happens if every device is lost. Test the recovery route before reporting coverage.

The registry can enforce unique IDs. Detecting two IDs for the same physical home depends on the resolver and its sources. For a confirmed duplicate, preserve both histories, retire the duplicate with a reviewed reference to the canonical subject and reassess each affected grant.

### What goes on-chain

The proposed **property registry** records identity and control over time. A separate [batch commitment](CHAIN_SPEC.md#batch-commitment-format-v1) lets a recipient check inclusion independently. The **payment provider** records settlement. Each has its own identifiers, authorization and failure handling.

| Public field | Meaning and limit |
| --- | --- |
| \`propertyId\` | Stable within a registry namespace. Never derive it from a street address, owner, deed or parcel number. |
| \`version\` and \`previousState\` | Monotonic revision and binding to the prior finalized state. Creation starts at one. |
| \`controllerCommitment\` | Commitment to a property-specific public verification key or authorized set and its version. A resolver supplies the public descriptor and opening proof. No signing or decryption secret appears here. |
| \`policyCommitment\` | Binds the accepted rules and authorized decision makers to a version. Private evidence and trustee contact details stay off-chain. |
| \`status\` and \`lineageCommitment\` | Minimal lifecycle state such as active or retired, and an optional commitment to validated succession edges. Keep claim reasons and the detailed graph private. |

A resolver answers a lookup by registry and property ID with the finalized checkpoint, descriptor, version and proof. Verify the trusted chain, contract, domain, key purpose and commitment independently. A historical check needs the key binding then in force and trustworthy timing evidence. A retired key cannot authorize a fresh disclosure. Unknown freshness yields **unknown** for current authority.

Never publish addresses, owner identities, household links, grants, claim submissions, custody details, document URLs, financial data, unsalted document hashes or a per-home document inventory. Keep evidence roots in separate salted batches. Use independent property keys, recipient aliases and a submitting service to reduce easy linkage. Persistent IDs, timing, reused keys, fees and public events can still correlate households. Inspect transaction inputs and logs as well as state. Block live rollout if those risks are unacceptable.

### Check a historical signature

Suppose a key was retired on June 1. A signature first seen on June 5 carries a May 12 date. That date alone cannot establish when the signature was made. A trusted May 14 receipt over those exact signed bytes can establish an upper bound. Check whether the available evidence places signing within the accepted key interval, including any reported compromise. Report historical authority as unknown if timing remains ambiguous. Check current status separately. [DID Core §9.8](https://www.w3.org/TR/did-core/#verification-method-revocation) and [RFC 3161](https://www.rfc-editor.org/rfc/rfc3161.html#section-1) explain these limits.

### Change one version at a time

Each signed transition binds the registry domain, property ID, action, expected version and state digest, next controller or lineage commitment, both destination key bindings and a salted commitment to the approved manifest where applicable, policy version, one-use operation ID and expiry. Keep the evidence bundle private. The registry enforces the applicable signer set and version. A service submitting a transaction cannot authorize it alone.

- {{brand}} reserves the transition, persists its audit entry and queues an opaque operation reference together. Place a hold before a verified change can invalidate authority.
- An identical retry returns the saved outcome after authorization. Reject changed input under the same ID. Competing transitions from the same version cannot both succeed.
- Track submitted, observed, finalized and applied separately. On timeout or reorganization, reconcile the canonical transaction and registry state before resubmission. Keep sensitive reads and changes on hold during disagreement.
- Once finalized, record the new binding, advance the local version and invalidate previous grants and sessions in one private transaction. Preserve all active holds. Activate the new role and queue recovery only when permitted. Recovery can finish later. A crash between chain and application leaves work pending and resumable.
- Private projects that have independent current authority can continue during an outage. Block any release that depends on an unconfirmed change or stale evidence. Never open a second writable registry as an outage workaround.

A migration requires a reviewed, signed checkpoint of the old registry, a single activation boundary and a verifiable mapping to the new deployment. Retain the original namespace and history. Permanence is an operational commitment to preserving the mapping, keys for verification, proofs and readable archives.

## Transfer at closing

A seller selects the property and starts a transfer. The buyer accepts an invitation through a verified channel. Each party sees the proposed effective date, which records are eligible and what still requires issuer approval. Neither party needs to reveal a seed phrase.

\`\`\`mermaid
%% vault-closing | An invitation grants no rights. Closing evidence and buyer key possession are checked before the controller changes.
flowchart TB
    A["Seller proposes handoff"] --> B["Buyer proves fresh key"]
    B --> C["Review eligible records"]
    C --> D{"Closing confirmed?"}
    D -->|Canceled| E["Expire invitation"]
    D -->|Pending| F["Wait for evidence"]
    D -->|Verified| G["Hold and submit v8"]
    G --> H{"Final and clear?"}
    H -->|Conflict| J["Hold both parties"]
    H -->|Yes| I["Apply v8 and check each file"]
\`\`\`

1. **Prepare.** Verify all required sellers or representatives and collect buyer key proofs. Have the required sellers and buyer sign the same manifest of eligible revisions, exceptions, expiry, target keys and current version. Display material terms before signing. A changed target, scope, policy or revision requires fresh approval.
2. **Confirm the event.** An approved source independently confirms the closing and effective authority under the local policy. Payment, a signed offer or a wallet signature alone cannot trigger the handoff. If closing fails before submission, expire the invitation and discard staged material.
3. **Cut over.** Pause sensitive actions, reconcile the registry change and commit the new authority. Invalidate seller sessions, delegations, pending invitations, retrieval links and outstanding grants tied to the old role. Preserve prior decisions and the seller’s separate personal account.
4. **Deliver.** Release eligible wrapped keys to the buyer only after finalization and current approval. Issue an itemized receipt of available, restricted, pending and unavailable property records. Never reveal the existence of excluded personal files in that receipt.
5. **Resume.** The buyer grants the manufacturer access to the signed installation evidence for a new case. The manufacturer checks its policy and issues a new decision. A reversal after finality needs independent review and a new recorded transition.

### When cancellation arrives late

At 10 a.m. the closing professional confirms the transfer. {{brand}} submits the signed change from v7 to v8. At 10:04 a.m. the professional reports a conflicting order. {{brand}} immediately holds both parties’ sensitive actions. A private cancellation cannot recall a transaction already in flight.

| Registry outcome | Required action |
| --- | --- |
| Unknown or reorganized | Keep the hold and reconcile the same operation. Never infer failure from a timeout. |
| v7 remains final | Prove that the submitted authorization can no longer execute. Verify current authority and clear each applicable hold before resuming. |
| v8 finalizes during review | Record v8 and retire v7 grants. Block activation, key release and disclosure until independent review. Confirm v8 under fresh authority or correct it at v9. |

Immediately before delivery, check the current role, binding, policy, hold set, grant, evidence status and destination key as applicable. Serialize this decision with changes to those inputs. A worker queued before the dispute receives no exception. See [OWASP transaction authorization](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) and the [registry comparison](CHAIN_SPEC.md#what-the-registry-must-prove).

## Claim a home without a handoff

The buyer can choose **Claim this home** even if the seller is absent, refuses to cooperate or lost every device. A control claim asks {{brand}} to recognize a new controller. A source claim in the profile protocol is a statement of fact that may support that request.

\`\`\`mermaid
%% vault-claim | An unverified request changes nothing. A credible conflict pauses sensitive actions until an independent decision.
flowchart TB
    A["Private claim"] --> B{"Verified signal?"}
    B -->|No| C["Request evidence or deny"]
    B -->|Yes| D["Hold and notify"]
    D --> E{"Challenge or conflict?"}
    E -->|Yes| F["Independent review"]
    E -->|No| G["Check authority and policy"]
    F --> G
    G -->|Denied| H["Record decision and reassess hold"]
    G -->|Approved| I["Verify fresh key and finalize"]
    I --> J["Assess files individually"]
\`\`\`

### Who can decide

Choose one jurisdiction and document which events establish authority there. [The CFPB’s US closing example](https://www.consumerfinance.gov/ask-cfpb/im-about-to-close-on-a-real-estate-purchase-transaction-with-a-mortgage-what-can-expect-in-the-mortgage-closing-process-en-1905/) distinguishes payment, deed and recording. [HM Land Registry’s requirement 4](https://www.gov.uk/government/publications/encouraging-the-use-of-digital-technology-in-identity-verification-pg81/practice-guide-81-encouraging-the-use-of-digital-technology-in-identity-verification) illustrates checking the connection between a transferor and a property in England and Wales. These examples inform the questions a local partner must answer.

For each action, version the accepted sources, independent verification method, effective event, freshness limit, capacity, signer combinations, review quorum, conflicts, notice routes and appeal owner. Test the following policy on fictional homes only.

- **First enrollment.** Two people request the same unit using different address formats. Resolve both against the same source binding. Verify authority as rigorously as for a handoff. Arrival order gives neither applicant priority.
- **Joint ownership.** Both owners must approve this example sale. A single owner may request a repair quote. An expired representative appointment cannot supply the second approval.
- **Contested succession.** Two unconflicted reviewers must agree in this fixture. A different reviewer hears an appeal. A custodian who can assist with decryption has no vote on control.

### Review and appeal

| Stage | Required action | Access while pending |
| --- | --- | --- |
| Intake | Authenticate the claimant, resolve the exact subject privately, collect consent and issue a private tracking reference. Rate-limit repeated submissions. | An unverified request cannot freeze a home, disclose its owner or change permissions. |
| Corroboration | Verify the claimant and jurisdiction-specific source independently. Check dates, unit, scope, co-owners and later contradictory evidence. Validate an uploaded document with its issuing source. | A credible, independently verified change places a scoped hold on transfers, key changes, recovery and sensitive disclosure. |
| Notice | Notify existing controllers and required parties through previously verified channels. Log delivery failures. Apply a configured challenge window, accessible alternate channel and escalation deadline. | Give parties a private way to respond. Silence and failed delivery never establish authority. |
| Decision | Require independent reviewers under the active policy. Exclude the claimant and conflicted reviewers. Record evidence versions, reasons, decision expiry and appeal route. | Keep contested or uncertain cases under review. A timer can escalate, never approve. |
| Approval | Recheck authority, restrictions, expected version and fresh key possession. Use the authorized succession path even without the old signer. | Only a finalized, applied change enables new grants. An approval alone cannot decrypt an old file. |
| Denial or appeal | Give a reason and route to supply corrected evidence. Reassess other holds before restoring access. Reopen a finalized mistake as a new reviewed transition. | No automatic reinstatement of compromised keys or expired grants. Preserve the decision trail. |

Give each hold a scope, owner, next review date, escalation deadline and release decision. A claimant can respond during a hold. If two independently verified conflicts exist, denying one leaves the other in force. Escalate unsafe notice, suspected coercion and failed delivery to a trained reviewer without exposing another party’s address.

Record the effective event and the time {{brand}} first verified it. If a Monday sale comes to light on Thursday, identify intervening disclosures for incident review. Measure that delay separately from releases after the hold. A later decision cannot retract a delivered copy.

Choose accepted evidence, notice intervals, review quorum and appeals with local partners before use. A recorder entry, title professional or closing attorney may supply evidence where appropriate. {{brand}} defers unresolved ownership questions to the competent authority.

| Situation | What reviewers need to establish |
| --- | --- |
| Missed sale or unavailable seller | Match a recorded conveyance or an independently confirmed closing to the claimant, effective date and subject. |
| Death or inheritance | Verify the representative’s powers, limits and duration. Distinguish estate administration from authority of a successor. |
| Divorce, court order or foreclosure | Check the operative order or transfer, scope, effective date and active stays or challenges. Escalate ambiguity. |
| Co-owners, trust or organization | Check the required combination of signers and current appointment evidence. A single account cannot override joint approval rules. |
| Lost device, same owner | Verify continuity of the existing role and revoke the compromised device. Rotate the key without inventing a sale. |
| Competing claims, suspected fraud or wrong unit | Preserve evidence, restrict affected operations after corroboration and route to independent review. Do not choose the first submission by default. |

## Recover keys and records separately

For a lost device, verify continuity of the same role, retire the lost credential, bind a replacement and notify a previously verified channel. A help desk cannot redirect both notices and decryption to a new destination on the strength of one reset. Offer an accessible dispute route. [NIST identity proofing and redress](https://pages.nist.gov/800-63-4/sp800-63a.html) and [NIST account recovery and notices](https://pages.nist.gov/800-63-4/sp800-63b.html) inform this policy.

A homeowner can regain the ability to sign future requests while an old file remains encrypted. Report **controller restored** and **files recovered** separately. Recovery replaces a signing credential. No reviewer retrieves the former owner’s signing secret.

\`\`\`mermaid
%% vault-recovery | Each eligible file needs a usable key path. An approved claim alone cannot unlock ciphertext.
flowchart TB
    A["New controller active"] --> B{"Eligible revision?"}
    B -->|No| C["Exclude from handoff"]
    B -->|Yes| D{"Authorized key path?"}
    D -->|Seller| E["Rewrap for buyer"]
    D -->|Recovery| F["Check independent quorum"]
    F -->|Approved| E
    F -->|Unavailable| G["Request reissue"]
    D -->|None| G
    E --> H["Verify readable revision"]
    G --> I["New signed revision or unavailable"]
\`\`\`

| Key or proof | Holder and use | Change or loss |
| --- | --- | --- |
| Owner signing key | Owner-controlled device approves exact requests. A public verification key is resolvable. | Rotate with an authorized device or verified recovery decision. Keep historical public keys and their validity intervals. |
| Encryption key pair | The authorized holder uses a separate private key to open wrapped file keys. | Bind the replacement public key to the verified handoff. Validate possession before release. |
| Per-revision data key | Encrypts a specific file revision. The vault stores ciphertext and authorized wrapped copies of this key. | Rewrap only eligible keys. Generate fresh keys for future revisions. Re-encrypt affected content when compromise requires it. |
| Recovery material | Optional independent custodians protect a recovery path for enrolled property files. | Require the configured quorum, current authority and a per-item decision. Log each release and rotate custody after a change. |
| Issuer signature | Installer, surveyor or manufacturer attests to its own statement. | Preserve original signed bytes. A reissue has its own revision, provenance and status. |

### Three ways to get an eligible file

**Cooperative handoff.** The current holder can authorize rewrapping a file key for the buyer. Keep any staged envelope inaccessible until finalization. A file with no backup may still transfer this way.

**Prearranged recovery.** As a test policy, two of three independent custodians must participate in recovering an enrolled file key. Use separate roles for deciding authority and assisting decryption. Bind the request to the finalized version, file revision, approved recipient key, purpose, expiry and unique request ID. Reject duplicate participants, revoked custodians and an insufficient quorum. No one reviewer or service should hold an unrestricted recovery secret.

**Reissue or unavailable.** If no authorized key path remains, request a fresh signed copy from the source. If the source cannot reissue, report the revision as unavailable. Neither registry history nor a new account can recreate missing key material.

The two-of-three example is a test assumption. It requires a reviewed threshold design, custody separation, compromise response, replacement and restore drills before any real use. Document which client or service can access plaintext and when. A workflow engine receives opaque references only. Prior recipients may retain copies they already downloaded.

### Partial recovery at v8

The buyer has authority to start a new project. The recovery service evaluates three eligible revisions independently.

| Revision | Evidence of recovery | Buyer receipt |
| --- | --- | --- |
| Survey 3 | Two independent custodians approve. Decryption and integrity checks pass. | Recovered |
| Installation 1 | One valid approval, one revoked custodian and one unavailable. | Pending a second valid approval or an alternative source |
| Site drawing 2 | No usable envelope and no source able to reissue. | Unavailable |

Test who controls each custodian’s administrators and who can see plaintext. Two accounts under one administrator cannot demonstrate independence. Restore an older backup and verify that revoked participants and obsolete keys remain ineligible. If the home sells again before the installation job finishes, the v8 worker stops. A new request at v9 needs a fresh decision and recipient key.

### What travels with the home

| Record | Seller participates | Approved claim without seller |
| --- | --- | --- |
| Published permit | Public under source rules | Same public view |
| Transferable survey or installation record | Approved revision rewrapped for the buyer | Recover only if eligible and enrolled, otherwise request reissue |
| Warranty | Share permitted evidence and seek issuer confirmation | Same issuer decision required even with recovered evidence |
| Eligible file without a recovery envelope | Seller may stage a release before cutover while the original key works | Remains encrypted unless another authorized key path exists |
| Seller’s loan, identity, tax and payment files | Excluded | Excluded |
| Old grants, invitations and delegations | End at cutover | End at cutover |

For a document mixing household details with property facts, ask the issuer for a minimized attestation. A new owner cannot inherit the original personal file through a property classification.

## When a warranty follows the home

The product terms determine whether coverage continues. Opening a file, registering a product, transferring coverage and approving a repair are four separate outcomes. Identify the affected opening, product, component, purchase date, installation date and applicable terms edition before giving an answer.

| Published terms | Consequence for the buyer |
| --- | --- |
| [Andersen E-Series, February 2015 edition](https://www.andersenwindows.com/-/media/Project/AndersenCorporation/AndersenWindows/AndersenWindows/files/technical-docs/warranty/warranty-windows-patiodoorsincludingstormwatch--e-series-9060302-feb2015.pdf#page=3) provides for transfer on a qualifying sale. Covered factory glazing and hardware have respective 20-year and 10-year terms from retail purchase. | A sale after 12 years leaves eight years on the illustrated glass term. The hardware term has elapsed. A leak still needs a defect assessment under the applicable exclusions. |
| [Simonton replacement warranty, residential 5500 example](https://www.simonton.com/wp-content/uploads/Widen%20Assets/Documents/SIM25_Replacement-Warranty_7106249991101_MS_IMG_WEB-SPREAD.pdf#page=3) allows one transfer by the original residential holder for specified coverage. It requires notice within 30 days of the ownership change, the online transfer form and the product order number. | Check the transfer history. Count from the ownership change even if {{brand}} approves the buyer weeks later. Keep proof of submission and the response. |

These editions illustrate two policies. Confirm the actual terms with the manufacturer for every product and case. A replacement sash may have a different history from the other five windows.

**Day 29 of a disputed handoff.** The buyer has a copy of the terms. Direct them to the manufacturer with their own documents. The dispute stays open. When a claimant lacks access, show general guidance only. A personalized deadline requires authorized evidence of the terms and dates. {{brand}} cannot extend it.

**Seller contact unavailable.** [Simonton’s transfer form](https://www.simonton.com/support/warranty-information/transfer-your-window-and-door-warranty/) marks the previous homeowner’s email as required. {{brand}} cannot infer it or fill it from a private file. Ask the manufacturer promptly whether it accepts another route using your own documents. Keep proof of any submission. An exception or extension is never automatic.

**Reply arrives after closing.** Keep the response with the original case under its retention rules. An authorized operator checks the original applicant’s independent rights while access is pending. Never forward the reply to the buyer or use the seller’s expired property grant. A separate eligible disclosure needs the new buyer’s approval. A seller-only file must leave buyer-visible messages and counts unchanged.

**The installer has closed.** In the [fictional kitchen window example](PLATFORM_SPEC.md#one-window-over-time), the buyer identifies W03 from the label or an authorized record. The last signed status has expired. Show “File readable. Current installer status unknown.” Block standard delivery. With fresh authorization, the manufacturer may check its own registration, accept a successor’s statement or request an inspection. Keep the repair unresolved while transfer is pending. [Review a corrected model or later repair](EVIDENCE_SPEC.md#after-registration).

**A second sale.** Suppose this fictional policy permits one transfer. Show “Transfer limit reached” only if the manufacturer confirms the first transfer. If the history is unknown, request issuer review.

### If {{brand}} closes

Could a homeowner still request service? In this proposed synthetic exercise, start on a clean device with no {{brand}} account, connection or cached data.

Use a copy the owner obtained earlier under the source’s export terms. Include the signed installation, permitted product details, dated verification material and any applicable terms and registration reference such as REG-42. A readable summary gives the source, dates and service instructions. Exclude signing keys, bearer links, grants and seller data. A saved manifest documents only the earlier delivery. A buyer needs separate authority.

| Test | Expected result | Who checks and what remains open |
| --- | --- | --- |
| Permitted copy | Readable offline | Owner locates W03 and the service contact. Authenticity still needs checking. |
| Missing trust material | Authenticity unknown | Reviewer can open the file but lacks an independently trusted issuer reference. |
| Expired status | Standard delivery blocked | Reviewer checks the historical signature against a trusted reference. Archived status cannot establish current standing. |
| Changed statement | Verification fails | Reviewer checks the altered bytes against the trusted key and requests an authentic replacement. |
| Export prohibited | No copy | Owner checks the restriction and asks the source about reissue. |

Report readability, historical verification, current status and service outcome separately. The owner could contact the manufacturer directly. Its decision may remain pending.

## Property lineage

A sale changes the controller. A subdivision changes the set of subjects. Preserve what each source described at the time, including the parcel boundaries and building or unit to which a document applied.

\`\`\`mermaid
%% vault-lineage | A parcel splits into two successors. Only one later merges with a neighbor. The surviving parcel keeps its own history.
flowchart TB
    A["Original parcel A"] -->|Split| B["Parcel B"]
    A -->|Split| C["Parcel C"]
    C -->|Merge| E["New parcel E"]
    D["Neighbor D"] -->|Merge| E
    B --> F["B remains active"]
\`\`\`

| Event | Identity decision | Effect on evidence |
| --- | --- | --- |
| Sale, key rotation, renaming or corrected address | Retain the ID. Version control or the dated alias as appropriate. | Recheck grants affected by authority or binding changes. |
| Parcel split | Retire A for new activity. Create B and C with dated \`splitFrom\` edges. | A survey of A remains historical. Review each successor’s coverage separately. |
| Merge | Retire C and D. Create E with both \`mergedFrom\` edges. | B stays independent. No access passes from one predecessor to another. |
| Demolition and rebuild | Keep the parcel if unchanged. Retire the old structure. Bind the replacement to a new building ID. | Keep old installations and warranties with the old structure. |
| Condominium conversion | Distinguish building, common elements and separately identified units. Record effective containment relationships. | Unit control cannot grant access to another unit or association files. |
| Duplicate or mistaken mapping | Preserve the original, add a reviewed correction or canonical reference and retire invalid bindings. | Identify affected decisions, hold uncertain disclosures and request fresh approval where needed. |

An edge records a typed relationship, endpoints, effective date, observed date, source revision, decision, status and superseding reference. Check the full successor graph for cycles, missing predecessors and contradictory effective intervals. Keep containment separate from succession. Reserve all affected versions together. Apply a split or merge as one validated change set, or hold all related operations until reconciliation confirms the complete set.

A historical query can reconstruct what was known on a prior date. A current query follows only validated edges. Return ambiguous when a mapping has several candidates. **Lineage never grants access.** Re-evaluate authority, geographic relevance, issuer terms and the recipient’s purpose per revision. Suppress restricted branches and counts in public responses.

## Start a project from the vault

\`\`\`mermaid
%% vault-reuse | A signed survey can support two different applications. Each recipient needs its own grant and makes its own decision.
flowchart TB
    A["Signed survey revision 3"] --> B["Permit grant"]
    A --> C["Finance grant"]
    B --> D["Permit office"]
    C --> E["Lender"]
    D --> F["Permit decision"]
    E --> G["Credit decision"]
\`\`\`

| Project | Reuse with permission | Decision that stays with the recipient |
| --- | --- | --- |
| Survey | Property match, site plan and dated observations | Surveyor decides whether another visit is required. |
| Permit | Approved survey revision, plans and contractor credentials | Authority decides on submission, issuance and inspection. |
| Financing | Approved property evidence and separately consented applicant data | Lender owns underwriting, funding and servicing decisions. |
| Warranty | Signed installation, product identifiers, date and minimum home binding | Manufacturer confirms eligibility, transfer terms and reliance. |

Show which requirements are ready, missing or unknown before requesting new information. An owner signs the recipient, case, purpose, property alias, current control version, exact revisions and attachments, expiry, policy and one-use challenge. Verify the grant, issuer status, current role and source terms at release, retry and retrieval. Serialize those checks with holds, cutover and revocation. A stored success receipt cannot reopen an expired download.

If the surveyor corrects revision 3, flag the permit and finance cases that relied on it. Retain earlier deliveries and request new approval before sharing revision 4. The unrelated window warranty stays unchanged.

## Implementation and acceptance

Build the private warranty exchange and the synthetic registry demonstration as independently testable paths. The property vault milestone requires a working on-chain identity demonstration on an isolated chain with fictional data. A signed directory is a useful comparison. A batch inclusion proof alone cannot pass this milestone.

| Phase | Deliverable | Exit evidence |
| --- | --- | --- |
| 1. Policy and fixtures | Pick one illustrative jurisdiction, signer policy, recovery modes and source hierarchy. Freeze versioned inputs and expected decisions. | Two consumers reproduce the same outcomes for home, unit, co-owner, sale, disputed claim and lineage cases. |
| 2. Identity and authority | Enroll, resolve, rotate and retire synthetic identities. Implement private holds, scoped grants and key history. | A separate reader verifies the finalized chain and rejects a wrong registry, stale key, missing approval and duplicate identity binding. |
| 3. Sale and succession | Rehearse cooperative transfer, cancellation, no handoff, disputed and denied claims, appeals and lost devices. | One control change per accepted operation. Zero protected releases during a hold or through a superseded grant. |
| 4. Recovery and lineage | Exercise seller release, adequate and inadequate custody, absent backup, reissue, splits, merges, rebuilds and units. | All eligible test files with a valid key path open correctly. Every unavailable file is accounted for. No automatic cross-subject access. |
| 5. Independent review | Test fault recovery, metadata leakage and four project types. Compare with the private exchange baseline. | Reproducible results, failure log, privacy review and separate decisions for the registry, batch proof and live pilot. |

### Failure cases to reproduce

| Test | Required result |
| --- | --- |
| Cancellation after submission followed by finality | Both parties remain blocked until review. The confirmed version is recorded. |
| Denied claim with a second hold | Remaining hold persists. A stale approval fails after policy or key change. |
| Three-day reporting delay | Intervening releases are traceable. The measured delay starts at the effective event. |
| Resale during recovery | No v8 job releases to either party at v9. |
| Closed installer and expired status | Standard delivery stays blocked even if the file opens. Any alternative has independent provenance. |
| Corrected unit or split parcel | Preserve historical context. Reassess dependent cases without copying grants. |
| Added private seller file | Buyer output, counts, errors and notifications stay identical. No per-home public event reveals the addition. |

### Proposed success measures

| Check | Target and denominator |
| --- | --- |
| Authority | Run at least 1,000 seeded races among release, revocation, disputed holds, sale and recovery. Zero unauthorized releases or double successors at the same version. |
| Reliability | At least 100 interruptions at each boundary before submission, after chain acceptance and before local application. Zero duplicate changes. Each operation applied or visibly pending within 60 seconds of dependency restoration. |
| Recovery | Report readable revisions divided by eligible revisions with a working key path. Target 100% in fixtures. Also report readable revisions divided by all eligible revisions. Count missing paths, reissues and failures separately. |
| Privacy | Zero prohibited fields or secrets in public state, transactions, events, workflow history, logs or recipient output. Report residual correlation risk separately. |
| Lineage | Match every expected historical and current resolution. Reject cycles, incomplete changes and undeclared inheritance of grants. |
| Reuse | Start all four synthetic cases and reuse one survey twice under separate grants. Measure repeat requests, skipped fields, time to a usable packet and actual recipient acceptance separately. |

For every run retain fixture versions, policies, seed, independent verdicts, fault boundaries, counts and unresolved cases. Measure review time, challenges, reversals and recovery coverage without exposing claimants. Report timely notices among cases requiring notice, confirmed transfers among transfer requests and unresolved cases separately from first registrations. Label empty cohorts unmeasured. Synthetic results cannot establish real partner adoption.

### Before any live deployment

Keep live identity private until a partner demonstrates a verification benefit over the [witnessed directory](CHAIN_SPEC.md#what-the-registry-must-prove) that justifies the privacy and operating costs. Decide who can register a property, which authorities can attest or override a change, how notices and appeals work, how to handle coercion, who operates recovery infrastructure and who pays for durable archival access. Select a chain, finality policy, privacy model and migration procedure only after independent legal, security and operational review. No live identity, public registry deployment or custody scheme is implied by this proposal.

### Design references

The distinction between a subject and its controller and the risks of persistent public identifiers are informed by [W3C DID Core](https://www.w3.org/TR/did-core/) and its [privacy considerations](https://www.w3.org/TR/did-core/#privacy-considerations). Key separation and lifecycle review follow the [OWASP key management guidance](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html). The proposed policy does not require a specific DID method, wallet or custody provider.

Read the [platform specification](PLATFORM_SPEC.md), [profile exchange](PROFILE_SPEC.md), [evidence and corrections](EVIDENCE_SPEC.md), [blockchain specification](CHAIN_SPEC.md) and [pilot plan](BUILD_SCOPE.md) for the surrounding contracts.
`;export{e as default};