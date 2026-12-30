var e=`# Evidence readiness and corrections

**Readiness** asks whether a case has usable evidence now. **[{{review}}](#{{reviewAnchor}})** asks which calculations or decisions depend on a new or revised record. Both checks respect what the viewer can see. [First build](BUILD_SCOPE.md) · [Profile exchange](PROFILE_SPEC.md)

## Evaluate a case

Use an internal TypeScript function over indexed PostgreSQL rows. The server authenticates the caller and resolves the case, subject roles, purpose and template version. Evaluate at a recorded time against a consistent read of the relevant revisions. Apply case authority and source rules to claims and relationships before resolution. Acceptable evidence depends on the template’s source, effective time, freshness, current status and required fields. Use the versioned resolver to select an eligible revision for each requirement. Route unresolved conflicts to review.

| State | Meaning for the authorized workspace |
| --- | --- |
| \`ready\` | Each required field has eligible, usable evidence for the named case. |
| \`not_ready\` | The check completed and at least one required field lacks qualifying evidence. An optional field can be omitted. |
| \`unknown\` | The check could not establish the current outcome. Examples include an unavailable source status, stale read or unresolved conflict. |

Return the template version, check time and the permitted requirement outcomes. Keep the input revisions and resolver version available to explain the result to an authorized reviewer. Show the holder or authorized operator what they can act on. A partner sees only the approved presentation and its allowed missing fields. A private claim outside that scope cannot change partner-visible results, counts, notifications or cache identifiers. [Case and disclosure policy](PROFILE_SPEC.md#request-authorize-deliver)

Readiness is advisory. Quote acceptance, delivery and retrieval each require current authority. A {{packet}} binds one recipient, purpose and case to the approved revisions. Changing a revision or attachment requires fresh approval. Future retrieval follows the current grant and source rules.

### Changes in control or property boundaries

A [vault transfer](PROPERTY_VAULT.md#transfer-at-closing) invalidates authority tied to the old controller even if the survey is still accurate. Keep prior deliveries as history. Mark unresolved authority or ambiguous [property lineage](PROPERTY_VAULT.md#property-lineage) as \`unknown\` for affected actions and block release. A declined request confers no access. A verified new owner may still need a replacement for an encrypted file.

Test a corrected survey after a split. The permit and finance cases that depended on the old boundary need review. An unaffected building’s installation receipt retains its original provenance. Neither successor inherits a disclosure grant.

### First templates

| Template | Required evidence in the pilot |
| --- | --- |
| \`record.window-quote/v1\` | The selected opening references and work scope. For a site-measured quote, require the installer’s dated width and height for each selected opening, with units, method and applicable tolerance. Keep the homeowner’s estimate available for budget planning where permitted. |
| \`record.warranty-share/v1\` | The installer’s signed completion statement with installed product models and counts, work date and the minimum property binding the manufacturer requires. Use the recipient’s issuer and status policy. The manufacturer makes its own warranty decision. |

Confirm exact requirements and freshness with the installer and the warranty recipient. The first build can record the installer’s product choice and the measurement revisions it relies on. Automated fit requires versioned supplier dimensions and tolerances. [Project model](PLATFORM_SPEC.md#example-from-measurement-to-warranty) · [Signed installation statement](CHAIN_SPEC.md#equity-funded-window-replacement)

### One registration request

At 24 Juniper Point, Northline Glass signs for six Alpine 400 windows installed on April 16, 2026. In [the fictional demo]({{demoUrl}}), Evergreen Windows requests the installation receipt for case WR-7k4. Its view excludes the quote, permit and inspection.

For the pilot rehearsal, add one requirement. Evergreen needs order 700042 to match the installation to its own records. In this example the order identifies the purchase but cannot confirm which windows went in. The owner approves that number separately. The {{packet}} includes case-specific home reference H17. It excludes the owner’s full project file.

Northline records seeing line 003 on the product label at opening W03 on April 16. The model, order or line alone cannot identify which unit is in W03. If the installer missed the line, the owner can check the label later.

| What the check finds | State | Next action |
| --- | --- | --- |
| Required order missing | \`not_ready\` | Ask the homeowner for the order. |
| Issuer status unavailable | \`unknown\` | Block standard delivery and recheck. |
| Optional line absent, otherwise complete | \`ready\` | Check authority before release. |

## Warranty decisions after a sale

Use separate cases for registration, a change of owner and a defect claim. Preserve the installation revision and link each opening to the applicable product, replacement parts and terms edition. Request order numbers, proof of purchase and dates only when the recipient requires them. [Manufacturer examples](PROPERTY_VAULT.md#when-a-warranty-follows-the-home)

| Case input | Readiness and action |
| --- | --- |
| Verified sale date and applicable notice rule, required order number absent | Missing. Show the authorized holder how to locate the number and contact the manufacturer in time. |
| Competing dates or unresolved unit match | Unknown. Escalate the conflict. Never create a deadline from the vault approval date. |
| Recovered installation and expired installer status | Unknown for standard delivery. A readable file and historical inclusion can still be shown under the holder’s own authority. |
| Manufacturer accepts its own registration or a new inspection | Evaluate a separate alternative using its actual source and a fresh authorization. Preserve the original unknown result. |
| Wrong model in the record | Request a [correction](EVIDENCE_SPEC.md#after-registration) and preserve the earlier disclosure. |
| Physical repair or replacement | Check the [service history](PLATFORM_SPEC.md#one-window-over-time), affected component, terms and deadline. |

Keep notice submission, acknowledgement, transfer decision and service outcome distinct. A timely submission can coexist with a pending coverage decision.

### After registration

Consider three possible reports about the same kitchen window after the pilot.

| Report | Unit at W03 | Who acts next |
| --- | --- | --- |
| Wrong model recorded | U1 unchanged | The homeowner asks the installer to review revision R1. The installer explains a rejection or issues R2. |
| Sash repaired | U1 retained | The technician records which part changed, the date and the service report. |
| Unit replaced | U1 ends, U2 begins | The installer dates the removal and installation, signs the new record and links the source documents. |

For a correction, keep R1, its delivery and the original decision. Obtain fresh approval before releasing R2. Review stays pending until the manufacturer affirms, replaces or disputes its own statement. A retry adds no registration. If the issuer has closed and current status is unknown, ask the manufacturer about alternative evidence.

For physical work, preserve the earlier history and recheck terms. A repair date alone cannot restart coverage. This distinction draws on [GS1’s event history](https://ref.gs1.org/standards/epcis/2.0.1/#page=76) and [owner correction requests at CARFAX](https://support.carfax.com/article/request-a-correction-to-a-carfax-report).

## {{review}}

Adding a record to {{parent}} keeps the history current. Sharing a {{packet}} gives someone a dated copy. {{review}} follows the inputs to a calculation or decision. A new record matters when a calculation or decision uses it. A correction points back to the revision it replaces.

**Without sharing.** In [the history of 24 Juniper Point]({{historyUrl}}), the county revises the assessed value from $646,000 to $628,000. The land value stays at $246,000, so its share rises from 38.1% to 39.2%. Lot coverage depends on dimensions and stays the same.

**After sharing.** In [the warranty demo]({{demoUrl}}), the owner shares the installation receipt on December 19. Evergreen confirms it used that receipt for registration REG-42 on December 20. On December 21, Northline corrects the kitchen window from Alpine 400 to Alpine 450. {{review}} flags REG-42 for review. The first {{packet}} stays intact. The correction stays private until the owner approves a new {{packet}} for case WR-7k4.

<!-- reader:ripple -->

For the first job, store the revision IDs behind the quote, the delivered {{packet}} and the manufacturer’s reported decision separately. A delivery receipt proves what went out. Only the manufacturer can confirm what it used. On correction, look up direct references to the superseded revision and follow a flagged selection to its quote. Check the case and role before displaying a reason. An authorized operator can resolve uncertain dependencies manually.

| Finding | Action |
| --- | --- |
| The old revision was used | Open one review per affected item and correction. Save the decision, reason, reviewer and time when resolved. |
| Complete inputs show no dependency | Leave the item alone. The other five measurements still stand. |
| The inputs are incomplete | Mark the affected action unknown. Have the operator verify the source before proceeding. |

A review grants no access. Keep the old delivery and decision. Only the issuer can correct its statement, only an authorized holder can approve a new {{packet}}, and only the manufacturer can change its warranty decision. No partner notification or automatic resend follows a correction.

## Correct a measurement

Use the same stable opening reference and add a new claim revision with a link to the superseded revision. Record the issuer, collection method, units, effective time and observed time. Select the new eligible revision for current use once it meets the resolver policy. Keep the old revision available in the authorized history under the applicable retention terms.

For W03, the installer revises the measured width from 914 mm to 900 mm. Check the product selection and the quote that used it. The warranty case requires models and counts. A width change alone leaves that case untouched.

- **Before acceptance.** Check the referenced revisions and review state when accepting the current quote. If a correction has already made it stale, put the quote back in review and have the installer issue a current revision before acceptance. Use a transaction or version check so concurrent acceptance and correction see a consistent order.
- **After acceptance.** Keep the signed revision and its evidence references. Route the impact to the installer and homeowner. If the work or price changes, use the existing amendment approval and funding or payment checks. Record the review outcome whether or not the agreement changes.
- **After disclosure.** Preserve the exact earlier presentation. Re-evaluate against the new evidence for future use and obtain fresh approval before issuing a changed package. Keep the correction and its effect on current issuer status separate from historical proof of publication.

## Pilot acceptance

Use the six-opening project. Give one opening a homeowner measurement and then a dated site measurement of 914 mm. Accept an illustrative quote pinned to the installer’s revision. Rehearse a correction to 900 mm for that same opening. Repeat the correction before acceptance in a second run to exercise the stale-quote check.

| Exercise | Expected outcome |
| --- | --- |
| Site measurement missing, then supplied | Budget planning can use the labeled estimate. The site-measured quote becomes ready only after the required measurements and scope qualify. |
| Required source status unavailable | The case shows \`unknown\`. An old readiness result confers no authority for release. |
| Measurement changes while the quote is open | The affected selection and quote need review. Acceptance of the stale revision fails. Replaying the correction creates no duplicate flag. |
| Measurement changes after acceptance | The signed agreement and its evidence references remain intact. The review appears in project history and any material change follows the amendment flow. |
| R1 supplied the model used for registration and the installer issues R2 | Review the registration privately. Block reuse of superseded R1. A new approval can release R2 after fresh checks. Preserve the original result and count one case. |
| Input history missing | Hold the dependent action for review. Do not infer that a missing reference proves independence. |
| Private-only evidence changes | An unrelated case or public view returns the same content, counts, ordering and cache identifiers. |
| A grant is revoked before release | A revocation committed before release prevents new delivery. Delivery already made retains its exact revision set under the applicable retention terms. |
| Manufacturer receives the signed installation evidence | The independent recipient can use the approved models, counts, work date and property binding for a real follow-on task. Record whether it still has to request evidence from the homeowner. |

## When a matching input changes

Extend {{review}} to [opportunity evaluations](NETWORK_SPEC.md#explain-a-match) only when the application retains a result. For a private April 10 deadline, an April 8 slot fits. A corrected April 11 date fails the time constraint. An expired calendar with no replacement makes availability unknown. A change to a different service region leaves this result alone.

Recheck the effective dates even when no new event arrives. Stop an unsent request on withdrawal. A booking already confirmed by the provider survives a calendar change until its own authority reports a cancellation. Never turn a changed match into an outbound message by default. Test that another provider cannot detect the private change.

## When to expand

Measure intake-to-actionable-quote time, remeasurement, correction-to-review time and repeat evidence requests avoided. Keep indexed, on-demand evaluation as the baseline. Compare later implementations on the same cases, permissions and corrections. [Commercial pilot measures](MARKET_RESEARCH.md)

- **Background readiness checks.** Add a rebuildable projection from the existing outbox when active cases need proactive updates and on-demand checks cause measurable delay or manual work. Exercise late, duplicate and missing events, expiry without a new event, policy changes and replay against the baseline. Show \`unknown\` when the projection cannot establish freshness. Keep any watch internal until a partner has explicitly authorized recurring access and each delivery can recheck current authority.
- **Product fit and provider matching.** Apply normalized units, configuration and tolerances when a catalog can supply the required dimensions. Where several providers serve a confirmed project, check coverage, capability, availability and credentials before ranking. Keep the reasons visible to the user.
- **Neighborhood planning and learning.** Start with approved aggregates of confirmed and booked demand, with a time window, coverage and small-group review. Add forecasts once observed outcomes can calibrate them. Evaluate semantic ranking or adaptive weights against fixed rules on authorized data after a baseline exists.
`;export{e as default};