var e=`# Record property vault and permanent on-chain identity

*Proposed protocol · December 2026 · Synthetic examples*

A buyer moves in and discovers a leak around one of six replacement windows. The installer has closed. The manufacturer wants the model, installation date and evidence that its warranty follows the home. The seller never handed over the vault.

With Record, the buyer would find the existing property, prove their authority, register a fresh key and request the eligible installation record. If the file cannot be recovered, the buyer can still control the vault and ask the manufacturer to reissue evidence. The previous owner’s loan application stays private throughout.

**The home keeps its identity. Each controller keeps their own private keys.** A sale changes who can authorize future use. The issuer decides whether a warranty transfers. A court or land authority can resolve a title question outside Record.

> [!NOTE] Scope of the proposal
>
> These are design and test requirements. The examples use fictional homes, approvals and keys. The proposed registry tracks control of a Record vault. It has no power to convey real estate, settle a loan or resolve a legal dispute.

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

### Six handoff scenarios

<!-- reader:vault -->

| Scenario | Current control | What the buyer can do |
| --- | --- | --- |
| Before sale | Seller at v7 | See public facts. A due diligence package requires a separate, expiring grant. |
| Normal closing | Buyer at v8 after finality | Use approved property records released to the new encryption key. Create fresh grants. |
| Sale canceled | Seller remains at v7 | Pending handoff expires. Destroy staged access and revoke transaction-specific invitations. |
| Missed transfer | v7 remains recorded, sensitive actions held after a verified signal | Submit evidence privately and track review. No access to protected records yet. |
| Disputed claim | v7 under review | Respond to challenges. Neither side can bypass the hold by submitting another request. |
| Claim approved | Buyer at v8 after finality | Start new work immediately. Recover eligible files where possible and request reissue for the rest. |

The last two successful paths are alternatives. Starting from v7, at most one can produce v8. A later correction requires another authorized version.

## Identity, vault and exchange

\`\`\`mermaid
%% vault-boundaries | The registry authenticates a key binding. Record checks authority and source terms before the vault releases a case-specific package.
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

The proposed **property registry** records identity and control over time. **Record Anchor v1** publishes a batch commitment for independently checking evidence inclusion. The **payment provider** records settlement. Each has its own identifiers, authorization and failure handling.

| Public field | Meaning and limit |
| --- | --- |
| \`propertyId\` | Stable within a registry namespace. Never derive it from a street address, owner, deed or parcel number. |
| \`version\` and \`previousState\` | Monotonic revision and binding to the prior finalized state. Creation starts at one. |
| \`controllerCommitment\` | Commitment to a property-specific public verification key or authorized set and its version. A resolver supplies the public descriptor and opening proof. No signing or decryption secret appears here. |
| \`policyCommitment\` | Binds the accepted rules and authorized decision makers to a version. Private evidence and trustee contact details stay off-chain. |
| \`status\` and \`lineageCommitment\` | Minimal lifecycle state such as active or retired, and an optional commitment to validated succession edges. Keep claim reasons and the detailed graph private. |

A resolver answers a lookup by registry and property ID with the finalized checkpoint, descriptor, version and proof. Verify the trusted chain, contract, domain, key purpose and commitment independently. A verifier can validate a historical signature against the then-effective binding while refusing the same key for a fresh disclosure. Unknown freshness yields **unknown** for current authority.

Never publish addresses, owner identities, household links, grants, claim submissions, custody details, document URLs, financial data, unsalted document hashes or a per-home document inventory. Keep evidence roots in separate salted batches. Use independent property keys, recipient aliases and a submitting service to reduce easy linkage. Persistent IDs, timing, reused keys, fees and public events can still correlate households. Inspect transaction inputs and logs as well as state. Block live rollout if those risks are unacceptable.

### Change one version at a time

Each signed transition binds the registry domain, property ID, action, expected version and state digest, next controller or lineage commitment, policy version, one-use operation ID and expiry. Keep the evidence bundle private. The registry enforces the applicable signer set and version. A service submitting a transaction cannot authorize it alone.

- Record reserves the transition, persists its audit entry and queues an opaque operation reference together. Place a hold before a verified change can invalidate authority.
- An identical retry returns the saved outcome after authorization. Reject changed input under the same ID. Competing transitions from the same version cannot both succeed.
- Track submitted, observed, finalized and applied separately. On timeout or reorganization, reconcile the canonical transaction and registry state before resubmission. Keep sensitive reads and changes on hold during disagreement.
- Once finalized, apply the new controller, invalidate previous grants and sessions, advance the local version and enqueue eligible recovery tasks in one private transaction. Recovery can finish later. A crash between chain and application leaves work pending and resumable.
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
    G --> H["Confirm and retire v7"]
    H --> I["Release eligible keys"]
\`\`\`

1. **Prepare.** Verify all required sellers or representatives and collect buyer key proofs. Sign the exact manifest of eligible revisions, exceptions, expiry, target keys and current version. Recheck changed evidence before closing.
2. **Confirm the event.** An approved source independently confirms the closing and effective authority under the local policy. Payment, a signed offer or a wallet signature alone cannot trigger the handoff. If closing fails before submission, expire the invitation and discard staged material.
3. **Cut over.** Pause sensitive actions, reconcile the registry change and commit the new authority. Invalidate seller sessions, delegations, pending invitations, retrieval links and outstanding grants tied to the old role. Preserve prior decisions and the seller’s separate personal account.
4. **Deliver.** Release eligible wrapped keys to the buyer only after finalization and current approval. Issue an itemized receipt of available, restricted, pending and unavailable property records. Never reveal the existence of excluded personal files in that receipt.
5. **Resume.** The buyer grants the manufacturer access to the signed installation evidence for a new case. The manufacturer checks its policy and issues a new decision. A reversal after finality needs independent review and a new recorded transition.

## Claim a home without a handoff

The buyer can choose **Claim this home** even if the seller is absent, refuses to cooperate or lost every device. A control claim asks Record to recognize a new controller. A source claim in the profile protocol is a statement of fact that may support that request.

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

### Review and appeal

| Stage | Required action | Access while pending |
| --- | --- | --- |
| Intake | Authenticate the claimant, resolve the exact subject privately, collect consent and issue a private tracking reference. Rate-limit repeated submissions. | An unverified request cannot freeze a home, disclose its owner or change permissions. |
| Corroboration | Verify the claimant and jurisdiction-specific source independently. Check dates, unit, scope, co-owners and later contradictory evidence. Validate an uploaded document with its issuing source. | A credible, independently verified change places a scoped hold on transfers, key changes, recovery and sensitive disclosure. |
| Notice | Notify existing controllers and required parties through previously verified channels. Log delivery failures. Apply a configured challenge window, accessible alternate channel and escalation deadline. | Give parties a private way to respond. Silence and failed delivery never establish authority. |
| Decision | Require independent reviewers under the active policy. Exclude the claimant and conflicted reviewers. Record evidence versions, reasons, decision expiry and appeal route. | Keep contested or uncertain cases under review. A timer can escalate, never approve. |
| Approval | Recheck authority, restrictions, expected version and fresh key possession. Use the authorized succession path even without the old signer. | Only a finalized, applied change enables new grants. An approval alone cannot decrypt an old file. |
| Denial or appeal | Give a reason and route to supply corrected evidence. Reassess other holds before restoring access. Reopen a finalized mistake as a new reviewed transition. | No automatic reinstatement of compromised keys or expired grants. Preserve the decision trail. |

Choose accepted evidence, notice intervals, review quorum and appeals with local partners before use. A recorder entry, title professional or closing attorney may supply evidence where appropriate. Record defers unresolved ownership questions to the competent authority.

| Situation | What reviewers need to establish |
| --- | --- |
| Missed sale or unavailable seller | Match a recorded conveyance or an independently confirmed closing to the claimant, effective date and subject. |
| Death or inheritance | Verify the representative’s powers, limits and duration. Distinguish estate administration from authority of a successor. |
| Divorce, court order or foreclosure | Check the operative order or transfer, scope, effective date and active stays or challenges. Escalate ambiguity. |
| Co-owners, trust or organization | Check the required combination of signers and current appointment evidence. A single account cannot override joint approval rules. |
| Lost device, same owner | Verify continuity of the existing role and revoke the compromised device. Rotate the key without inventing a sale. |
| Competing claims, suspected fraud or wrong unit | Preserve evidence, restrict affected operations after corroboration and route to independent review. Do not choose the first submission by default. |

## Recover keys and records separately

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

### What travels with the home

| Record | Seller participates | Approved claim without seller |
| --- | --- | --- |
| Published permit | Public under source rules | Same public view |
| Transferable survey or installation record | Approved revision rewrapped for the buyer | Recover only if eligible and enrolled, otherwise request reissue |
| Warranty | Share permitted evidence and seek issuer confirmation | Same issuer decision required even with recovered evidence |
| Eligible file without a recovery envelope | Seller may authorize release while the original key works | Remains encrypted unless another authorized key path exists |
| Seller’s loan, identity, tax and payment files | Excluded | Excluded |
| Old grants, invitations and delegations | End at cutover | End at cutover |

For a document mixing household details with property facts, ask the issuer for a minimized attestation. A new owner cannot inherit the original personal file through a property classification.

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

### Proposed success measures

| Check | Target and denominator |
| --- | --- |
| Authority | Run at least 1,000 seeded races among release, revocation, disputed holds, sale and recovery. Zero unauthorized releases or double successors at the same version. |
| Reliability | At least 100 interruptions at each boundary before submission, after chain acceptance and before local application. Zero duplicate changes. Each operation applied or visibly pending within 60 seconds of dependency restoration. |
| Recovery | Report readable revisions divided by eligible revisions with a working key path. Target 100% in fixtures. Separately count eligible files lacking a path, reissues and failures. |
| Privacy | Zero prohibited fields or secrets in public state, transactions, events, workflow history, logs or recipient output. Report residual correlation risk separately. |
| Lineage | Match every expected historical and current resolution. Reject cycles, incomplete changes and undeclared inheritance of grants. |
| Reuse | Start all four synthetic cases and reuse one survey twice under separate grants. Measure repeat requests, skipped fields, time to a usable packet and actual recipient acceptance separately. |

For every run retain fixture versions, policies, seed, independent verdicts, fault boundaries, counts and unresolved cases. Measure claim review time, challenge rate, reversals and recovery coverage without exposing claimants. Label empty cohorts unmeasured. Synthetic results cannot establish real partner adoption.

### Before any live deployment

Decide who can register a property, which authorities can attest or override a change, how notices and appeals work, how to handle coercion, who operates recovery infrastructure and who pays for durable archival access. Select a chain, finality policy, privacy model and migration procedure only after independent legal, security and operational review. No live identity, public registry deployment or custody scheme is implied by this proposal.

### Design references

The distinction between a subject and its controller and the risks of persistent public identifiers are informed by [W3C DID Core](https://www.w3.org/TR/did-core/) and its [privacy considerations](https://www.w3.org/TR/did-core/#privacy-considerations). Key separation and lifecycle review follow the [OWASP key management guidance](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html). The proposed policy does not require a specific DID method, wallet or custody provider.

Read the [platform specification](PLATFORM_SPEC.md), [profile exchange](PROFILE_SPEC.md), [evidence and corrections](EVIDENCE_SPEC.md), [blockchain specification](CHAIN_SPEC.md) and [pilot plan](BUILD_SCOPE.md) for the surrounding contracts.
`;export{e as default};