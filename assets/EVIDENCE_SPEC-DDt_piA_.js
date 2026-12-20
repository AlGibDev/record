var e=`# Evidence readiness and corrections

The first window project needs to answer two questions. Does the case have usable evidence for its next step? If a source corrects something, which decisions need review? This specification covers those checks for one installer and one independent warranty recipient. [First-build scope](BUILD_SCOPE.md) · [Profile exchange](PROFILE_SPEC.md)

## Evaluate a case

Use an internal TypeScript function over indexed PostgreSQL rows. The server authenticates the caller and resolves the case, subject roles, purpose and template version. Evaluate at a recorded time against a consistent read of the relevant revisions. Apply case authority and source rules to claims and relationships before resolution. Acceptable evidence depends on the template’s source, effective time, freshness, current status and required fields. Use the versioned resolver to select an eligible revision for each requirement. Route unresolved conflicts to review.

| State | Meaning for the authorized workspace |
| --- | --- |
| \`ready\` | Each required field has eligible, usable evidence for the named case. |
| \`not_ready\` | The check completed and at least one required field lacks qualifying evidence. An optional field can be omitted. |
| \`unknown\` | The check could not establish the current outcome. Examples include an unavailable source status, stale read or unresolved conflict. |

Return the template version, check time and the permitted requirement outcomes. Keep the input revisions and resolver version available to explain the result to an authorized reviewer. Show the holder or authorized operator what they can act on. A partner sees only the approved presentation and its allowed missing fields. A private claim outside that scope cannot change partner-visible results, counts, notifications or cache identifiers. [Case and disclosure policy](PROFILE_SPEC.md#request-authorize-deliver)

Readiness is advisory. Accepting a quote and issuing or retrieving an evidence package each use the relevant Record command and a current authority check. A disclosure binds the recipient and case to approved evidence revisions. A correction or different attachment requires fresh approval for a changed package. An earlier delivery remains the record of what was sent, and future retrieval follows the current grant and source rules.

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

On May 12, 2026, the fictional installer Elm Works signs for six units of model A6 at home reference H17, valid only in this case. Northlight Windows, the fictional manufacturer, accepts Elm Works and requires order 700042 for registration. The homeowner approves the order as a separate case answer.

Elm Works reads line 003 on the product label at opening W03 that day. Record who observed the match and when. An order may cover several units. The model, order or line alone cannot establish which unit is in W03. If the installer missed the line, the owner can check the label later.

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

## Correct a measurement

Use the same stable opening reference and add a new claim revision with a link to the superseded revision. Record the issuer, collection method, units, effective time and observed time. Select the new eligible revision for current use once it meets the resolver policy. Keep the old revision available in the authorized history under the applicable retention terms.

Use the recorded input revision references to find product selections and quotes that relied on the earlier measurement. Record a review flag tied to the affected item and correction. Reapplying the same correction keeps one flag per affected item. Unrelated openings and quotes keep their prior status.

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
| Private-only evidence changes | An unrelated case or public view returns the same content, counts, ordering and cache identifiers. |
| A grant is revoked before release | A revocation committed before release prevents new delivery. Delivery already made retains its exact revision set under the applicable retention terms. |
| Manufacturer receives the signed installation evidence | The independent recipient can use the approved models, counts, work date and property binding for a real follow-on task. Record whether it still has to request evidence from the homeowner. |

## When to expand

Measure intake-to-actionable-quote time, remeasurement, correction-to-review time and repeat evidence requests avoided. Keep indexed, on-demand evaluation as the baseline. Compare later implementations on the same cases, permissions and corrections. [Commercial pilot measures](MARKET_RESEARCH.md)

- **Background readiness checks.** Add a rebuildable projection from the existing outbox when active cases need proactive updates and on-demand checks cause measurable delay or manual work. Exercise late, duplicate and missing events, expiry without a new event, policy changes and replay against the baseline. Show \`unknown\` when the projection cannot establish freshness. Keep any watch internal until a partner has explicitly authorized recurring access and each delivery can recheck current authority.
- **Product fit and provider matching.** Apply normalized units, configuration and tolerances when a catalog can supply the required dimensions. Where several providers serve a confirmed project, check coverage, capability, availability and credentials before ranking. Keep the reasons visible to the user.
- **Neighborhood planning and learning.** Start with approved aggregates of confirmed and booked demand, with a time window, coverage and small-group review. Add forecasts once observed outcomes can calibrate them. Evaluate semantic ranking or adaptive weights against fixed rules on authorized data after a baseline exists.
`;export{e as default};