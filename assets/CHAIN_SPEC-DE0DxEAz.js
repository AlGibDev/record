var e=`# {{brand}} blockchain design

*Proposed protocol · December 2026*

The live window pilot shares the installer’s signed record privately with an independent manufacturer under a homeowner grant. The manufacturer applies its own issuer and evidence rules and makes the warranty decision. The Base Sepolia demonstration uses fictional receipts to test independent publication proof. Project payouts have their own authorization and reconciliation process. [Platform specification](PLATFORM_SPEC.md#equity-and-commerce-lifecycle)

Publish the synthetic testnet batch through the existing Ethereum Attestation Service contract on Base Sepolia. The build brief specifies this transport. The custom registry interface below applies if a later integration needs its own on-chain rules. [First-build decision](BUILD_SCOPE.md)

The [data network](NETWORK_SPEC.md) can add sources, compare opportunities and record outcomes privately. Keep goals, unsuccessful requests, provider rankings and household links out of both public demonstrations. No participant needs a wallet to add a dataset or use a private result.

## Which chain does what

| Use | Proposed rail | Result |
| --- | --- | --- |
| Property identity demonstration | Versioned registry on an isolated chain with fictional homes | Verify changes of controller and compare with a witnessed directory. [Registry fields](PROPERTY_VAULT.md#what-goes-on-chain) |
| Live warranty evidence | Private signed exchange under the manufacturer’s case grant | The manufacturer verifies the evidence and decides registration. Homeowners can use an ordinary account. |
| Synthetic publication proof | EAS batch attestations on Base Sepolia | An independent verifier can establish that exact fixture bytes were committed in a finalized batch. |
| Merchant settlement | The existing payment or capital provider by default. A regulated partner can offer stablecoin settlement where appropriate. | An approved payment can release to a merchant wallet with a traceable on-chain receipt. Customer-facing order and funding logic stays the same. |
| Loan origination, ownership and capital markets | Partner infrastructure where the equity instrument uses it. Figure’s loan registry and loan marketplace on Provenance provide a concrete precedent. | Partner identifiers link the financing agreement to the order and ledger. The capital provider maintains the loan registry. [Figure 10-Q](https://www.sec.gov/Archives/edgar/data/2064124/000162828026074112/figr-20260930.htm), [Provenance loan origination architecture](https://developer.provenance.io/docs/learn/provenance-applications/loan-origination-system-los/) |

Base Sepolia (\`84532\`) is the proposed interoperability test network. Base Mainnet (\`8453\`) is a candidate for public evidence after the pilot. The verifier selects approved registry addresses by network and protocol version. Provider IDs, subject IDs and application IDs are independent of wallet addresses. The EAS schema publishes a batch root and fixed technical metadata independently of the types of claims in the batch. Each underlying claim has separate issuer status. [Base network IDs](https://docs.base.org/base-chain/api-reference/ethereum-json-rpc-api/eth_chainId), [Ethereum Attestation Service](https://docs.attest.org/docs/quick--start/faqs)

## Property identity and control

A [property binding](PROPERTY_VAULT.md#what-goes-on-chain) associates the same subject with successive authorized keys. The registry enforces a version and signer set. Private services resolve the physical home and check legal capacity, current holds and release terms. A batch publisher, payment provider or loan servicer has no authority to change the controller.

Require explicit recipient acceptance as in [OpenZeppelin’s two-step transfer](https://docs.openzeppelin.com/contracts/5.x/access-control). The required parties sign the same manifest commitment and destination key bindings. On a compatible chain, [EIP-712](https://eips.ethereum.org/EIPS/eip-712) supplies typed signing and domain separation. Enforce expiry, single-use operation IDs and expected state separately. Reconcile [late cancellations](PROPERTY_VAULT.md#when-cancellation-arrives-late) even when a local hold already exists.

### What the registry must prove

Run the isolated registry and a signed directory with independently witnessed checkpoints against the same synthetic history. Ask two independent readers to check the binding without the {{brand}} indexer. Include a stale checkpoint, conflicting histories, a missing descriptor, a reorganization and migration to a new operator. [RFC 9162](https://www.rfc-editor.org/rfc/rfc9162.html#section-1) describes how readers of a log can receive inconsistent views.

Record detection and recovery time, costs, dependencies and what each reader can establish. Export authenticated history and restore it with a replacement reader. A valid commitment without an opening proof leaves the binding unresolved. Missing current authority or hold status blocks a protected release even when the binding verifies.

Test whether sale dates, transaction inputs, funding accounts, recurring commitments or shared proofs identify the same household. Keep live identifiers private pending a demonstrated benefit to an independent verifier, acceptable residual correlation and operational review. Decide on batch publication separately.

## What lives where

**Public batch registry.** A Merkle root, random batch ID, leaf count, format version and registry identity. A platform key submits the transaction so the homeowner’s wallet stays outside it.

**Private records.** Grants, issuer keys, revisions, membership in the tree, encrypted files and restricted claims. An authorized recipient gets the signed statement and current issuer status. An inclusion path accompanies an authorized published proof.

Review what metadata and separate disclosures can reveal together. A small batch or distinctive publication time can make a specific project easier to identify. [EDPB blockchain and personal data guidance](https://www.edpb.europa.eu/documents/guideline/guidelines-022025-on-processing-of-personal-data-through-blockchain_en)

Public pages can publish proof packages when the underlying statement is eligible for public release. Private packages are encrypted in transit and storage and available to a named recipient under a scoped grant. Use an independently signed minimal summary when a recipient needs only part of an installation record, or a supported selective-disclosure credential when the issuer and verifier agree on one. For identity and financial credentials, use a recipient-bound credential presentation. The testnet demonstration anchors synthetic installation or warranty statements. [OpenID for Verifiable Presentations](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html), [SD-JWT](https://www.rfc-editor.org/rfc/rfc9901.html)

\`\`\`mermaid
%% proof-boundary | The synthetic proof package carries the signed fixture, salt and path. The public registry publishes the batch root for independent verification.
flowchart TB
    A["Exact signed bytes"] --> B["Hash with random salt"]
    B --> C["Ordered Merkle tree"]
    C --> D["Public registry root"]
    A --> E["Authorized proof package"]
    C --> E
    D --> F["Independent verifier"]
    E --> F
\`\`\`

### Equity-funded window replacement

For the fictional $12,000 project, {{brand}} keeps the home-to-person links, exact quote revision, lender case reference, provider-confirmed availability and payment status, order ledger, approvals, and supporting files off-chain. Underwriting and the loan ledger remain with the capital provider. The payment rail confirms settlement separately. The public property projection may include an eligible permit imported from its authority.

For the live pilot, the installer signs \`installation.completed\` with its organization, installed models and counts, work date, and the property binding agreed with the manufacturer. Under a homeowner grant for the \`record.warranty-share/v1\` case, {{brand}} delivers the original signed claim, fresh signed issuer status for that revision, and a manifest signed by {{brand}} binding the case, recipient, template version, delivery time, and revision. The manufacturer checks the issuer, signature, status, and case requirements and signs its own \`warranty.issued\` statement if it registers the warranty. [Warranty disclosure](PROFILE_SPEC.md#manufacturer-warranty-disclosure)

Live reuse is established when the manufacturer confirms it registered the warranty using the approved installer claim and skipped its usual request for the same evidence. Live issuance, disclosure, and the manufacturer’s decision can proceed with the anchor worker or public RPC unavailable. [Pilot measures](BUILD_SCOPE.md#measure-pilot-reuse)

For the Base Sepolia demonstration, seal fictional signed statements into a batch with a publisher for {{brand}} and a zero-address recipient. Publish only \`batchId\`, \`root\`, \`leafCount\` and \`formatVersion\` in the attestation payload. The test verifier gets the exact signed fixture, its salt and inclusion path, the publication references, and signed test issuer status. A valid inclusion path against the finalized root establishes that those exact bytes were committed by publication time. The verifier reports issuer authority and current status independently of inclusion.

A mainnet release requires a recipient with a use for independent publication and a reviewed policy for timing, leaf count, and cross-disclosure correlation. If a second recipient needs a different signed summary or a correlation-sensitive property reference, have the issuer sign a purpose-limited statement. Give it its own salt and inclusion proof if eligible. Reusing the same signed statement and proof across recipients makes the presentations linkable. [Developer walkthrough](DEVELOPER_BRIEF.md) · [Blockchain precedents](BLOCKCHAIN_PRECEDENTS.md)

## Batch commitment format v1

### Issuance

An authorized issuer produces a JSON claim with \`id\`, \`type\`, \`schemaVersion\`, \`issuer\`, \`subject\`, \`issuedAt\`, \`effectiveAt\` and \`facts\`. Use an unpredictable claim ID. Use a recipient-scoped subject reference for private exchange where possible and include only the property evidence needed to bind the claim to its intended property. A proof may also carry a separately authorized supporting document reference. Corrections use a new claim with a \`supersedes\` reference and a status update for the original. The original signed statement can still have a valid historical inclusion proof.

Serialize the payload with JSON Canonicalization Scheme and sign it as compact JWS. Require protected \`kid\`, \`alg\` and \`typ\` headers. For this first profile use \`alg: Ed25519\` and \`typ: record-attestation+jws\`. The verifier pins the issuer trust roots appropriate to the claim type and jurisdiction, resolves the protected key ID against that issuer’s trusted key history, and checks key and claim status. An import signed by {{brand}} is attributed to {{brand}} as signer with the original data source attached. An issuer signature proves control of the signing key and payload integrity. Issuer authority, source coverage and the meaning of the claim remain separate checks. [JSON Canonicalization Scheme](https://www.rfc-editor.org/rfc/rfc8785.html), [JWS](https://www.rfc-editor.org/rfc/rfc7515.html), [JOSE Ed25519](https://www.rfc-editor.org/rfc/rfc9864.html)

### Commitment and proof

For each eligible statement choose an independent 32-byte salt using a cryptographically secure random generator. Let \`H\` be SHA-256, \`||\` be byte concatenation and \`jws\` be the exact ASCII compact serialization. Hash leaves and internal nodes as follows.

\`\`\`text title="Commitment hash inputs"
leaf_input = ASCII("record.anchor.v1") || 0x00 || salt || H(jws)
leaf_hash  = H(0x00 || leaf_input)
node_hash  = H(0x01 || left_hash || right_hash)
\`\`\`

Seal a nonempty batch with a stable leaf order and persist the zero-based indices before submitting. Use the ordered Merkle tree and audit paths in RFC 9162 §2.1. Split a non-power-of-two tree at the largest power of two strictly smaller than its leaf count. The proof can be checked by independent software with the package and a trusted RPC or node. [RFC 9162 Merkle tree and inclusion proof](https://www.rfc-editor.org/rfc/rfc9162.html#section-2.1)

The proof contains three groups of fields.

- **Statement and version.** \`jws\` is the exact compact string. \`salt\` is 32 bytes. \`formatVersion\` is the integer \`1\`.
- **Merkle path.** \`leafIndex\` and \`leafCount\` are unsigned decimal strings. \`siblings\` holds the ordered 32-byte hashes.
- **Publication location.** \`chainId\` is an unsigned decimal string. \`registry\` is 20 bytes. \`batchId\` and \`txHash\` are 32 bytes each. For EAS, include the 32-byte \`easUid\` and set \`registry\` to the EAS address.

Encode binary fields as lowercase hex. Add the \`0x\` prefix for EVM RPC calls. Reject invalid field lengths, out-of-range indices, incorrect path lengths or order, and mismatched batch metadata. Verify every sibling is consumed in RFC 9162 order. Read the expected root and finality from the trusted chain.

### Custom registry option

The minimal registry can expose the following Solidity ABI. An authorized publisher can write a batch once. The registry rejects zero roots, empty batches, unsupported versions, and duplicate IDs. Grant and revoke access via a separate multisig administrator. {{brand}} checks the existing registry entry before any resubmission. Keep prior registry addresses readable after migration. The registry holds no funds.

\`\`\`solidity title="Optional registry interface"
function publish(
    bytes32 batchId, bytes32 root,
    uint64 leafCount,
    uint16 formatVersion
) external;

function batches(bytes32 batchId)
    external view
    returns (
        bytes32 root, uint64 leafCount,
        uint16 formatVersion
    );

event BatchPublished(
    bytes32 indexed batchId,
    bytes32 root, uint64 leafCount,
    uint16 formatVersion
);
\`\`\`

The worker records \`sealed\`, \`submitted\`, \`included\` and \`finalized\` states. It retains transaction and block hashes, reconciles nonce retries, checks the canonical event and returns an orphaned inclusion to pending.

A verifier can check the finalized transaction, matching event and batch metadata from its chosen registry even if the {{brand}} indexer is down. Verify the Merkle path and signature, then check a fresh, signed issuer status response. Report issuer authority, current status and inclusion independently. If status is unavailable or stale, mark it unknown while reporting any valid historical inclusion. [Base chain derivation and finality](https://docs.base.org/base-chain/specs/protocol/consensus/derivation)

### Reproducible commitment test vector

The inputs below exercise Merkle interoperability only. Use ASCII \`fixture-1\`, \`fixture-2\`, and \`fixture-3\` in the \`jws\` position, with salts consisting of 32 repeated bytes of \`00\`, \`01\`, and \`02\` respectively. Production proofs use actual signed statements and independent random salts. A three-leaf root is \`node_hash(node_hash(leaf0, leaf1), leaf2)\`. The path for index \`2\` consists of a single left sibling.

\`\`\`text title="SHA-256 test vector"
leaf0   5e5ee4906e92e7b3ba57dd7515437103e9b46fcec5b91874c69b8aa6e408fbee
leaf1   ab99e1303c7368c97ac6d28d384ed617b7f306be804586a05824cc18395c6be0
leaf2   6be41b661d02df7035699cccf320f83d01f98ecd7ce6a4092125f17fed7c5414
sibling 99abfa68ad9365d7cf6f927c121674a18d4c8484db9dd22a0f3a13bdeea3ab52
root    e1905fbb7ea3c270276453d19749e1b66809c7fbd10bc85d18455714c488b53f
\`\`\`

<!-- reader:proof -->

### Interpret the verifier’s result

| Result | What the recipient can conclude |
| --- | --- |
| Matching root and current, trusted statement | The bytes match the published batch and the statement is current under the recipient’s issuer policy. The recipient still evaluates it for its own decision. |
| Matching root, superseded statement | The earlier statement was in the batch. Follow the authorized current record when deciding. |
| Matching root, issuer outside policy | The bytes match the batch. The recipient can apply its requirement for an approved signer. |
| Matching root, status unavailable | Historical inclusion verifies. Report current status as unknown and apply the recipient’s policy for missing status. |
| Mismatching root | The supplied bytes and path fail the inclusion check. A recipient can request the correct package. |

## On-chain project settlement

The milestone release decision happens off-chain. The capital or payment provider has to confirm available funds, a permitted recipient, a valid contract and all hold or rescission conditions. The homeowner can still pay through an ordinary rail. Test the blockchain path with an integration that pays a sandbox merchant from a funded partner-controlled vault using test USDC on Base Sepolia. Real deployment requires a partner that can legally and operationally custody and disburse the funds, manage beneficiary onboarding, handle refunds, and reconcile the source of funds. [Circle USDC contract addresses](https://developers.circle.com/stablecoins/usdc-contract-addresses), [CFPB Regulation Z rescission provision](https://www.consumerfinance.gov/rules-policy/regulations/1026/15/)

- The signed release binds a random \`payoutId\`, the exact beneficiary wallet, allowlisted token, amount in token base units, an authorization expiry, and a signer epoch. The EIP-712 signing domain binds the chain ID and verifying contract. Keep the association between the random payout ID and the order in the private ledger. Include no home, project, homeowner or finance agreement identifier in calldata or events. Token transfers still reveal payee and amount publicly. Use an off-chain rail for beneficiaries requiring those details to remain confidential. [EIP-712](https://eips.ethereum.org/EIPS/eip-712), [ERC-1271 contract signatures](https://eips.ethereum.org/EIPS/eip-1271)
- The settlement contract checks the active signer, allowlisted token and beneficiary, expiry and unused payout ID. Record the payout ID as used before moving the token and require the transfer to succeed so both effects revert on failure. Separate authorization, submission and pause authority. Allow a payout ID to be canceled before execution. Before issuing a replacement ID for the same payment obligation, check that the prior ID is unexecuted and either canceled or expired at a finalized block. Keep the obligation locked while either release can execute. A funded vault limits what the contract can disburse. Enforce amount and aggregate spending limits at the provider and contract boundaries.
- The order ledger records authorization, execution and final settlement separately. Reconcile the verified token transfer and release event by canonical transaction and log index, with uniqueness on the business payout ID. An uncertain transaction stays pending while the integration checks the chain. A completed token payment can be refunded by a separate, linked payment movement. The financier separately confirms any credit to the borrower’s account.

If an equity instrument itself is meant to trade on-chain, first identify the legally enforceable claim the token represents and who can service, hold, transfer and redeem it. The decision depends on the actual contract, lending or securities characterization, jurisdiction, existing lien and title records, and designated capital provider. Figure’s infrastructure illustrates why a loan registry and capital-markets rail should have their own design. A proof from {{brand}} or a checkout payout can ship without issuance of a new asset. [Figure 10-Q](https://www.sec.gov/Archives/edgar/data/2064124/000162828026074112/figr-20260930.htm), [SEC staff statement on tokenized securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities)

## What the first blockchain demo must prove

1. A test installer signs a fictional completed window installation. {{brand}} commits it with the other eligible fixtures, publishes a root to Base Sepolia, and exports the synthetic proof package. An independent verifier checks the finalized root and path from outside {{brand}}’s application.
2. The verifier rejects altered payloads, invalid signatures, incorrect salts, wrong paths and untrusted registries. It reports stale or revoked status independently from valid historical inclusion. The indexer correctly reports a pending or orphaned anchor.
3. In the optional settlement demonstration, an accepted milestone releases test USDC once. Replays, wrong network or contract, changed beneficiary or amount, expired authorization and canceled authorization are rejected. A second authorized movement exercises refund reconciliation.
4. Inspect transaction calldata and emitted events for leaks. They contain no personal information or property identifiers. Verify the independent recipient receives only the approved claims and can retain the exported proof.

The commitment vector has been checked locally. Track testnet verification as a technical milestone. The manufacturer’s live decision and reliance report supply the pilot reuse result. [Live outcome criteria](BUILD_SCOPE.md#measure-pilot-reuse)
`;export{e as default};