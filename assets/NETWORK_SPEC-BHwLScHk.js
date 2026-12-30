var e=`# Data and opportunity networks

*Proposed network contract · December 2026*

The **data network** lets a source describe records once and serve multiple approved uses. An **opportunity network** brings participants together around a particular decision. The network operator maintains the rules. The contributor controls the permitted uses of its records. Each participant chooses whether to act. The party responsible for the result reports it.

This is a design for expansion after the [private pilot](BUILD_SCOPE.md). The sample datasets, routes and results below are fictional. Start with files, an authorized operator and on-demand queries. Existing quote, scheduling and transaction systems remain responsible for the actions they perform.

## Start with a question

A homeowner asks, “Who could measure six windows in North District by April 10?” The answer needs service coverage, a qualified installer and an available date. It does not require the owner’s name, address or borrowing history to be delivered to a provider.

\`\`\`mermaid
%% opportunity-cycle | A participant combines a goal with eligible records. Choosing to share opens a separate case. A confirmed result can inform another permitted decision.
flowchart TB
    A["Published service areas"] --> D["Check permitted inputs"]
    B["Private goal"] --> D
    C["Installer calendars"] --> D
    D --> E["Explain options to the owner"]
    E --> F["Owner chooses a provider"]
    F --> G["Authorize one request"]
    G --> H["Provider reports the result"]
    H --> I["Evidence for another approved use"]
\`\`\`

## How faces connect

A **face** exposes one named subset of data through a versioned interface. One or more sources can supply that subset. An application can use a face directly, combine several for a task, or ask {{agent}} to select them. The {{cube}} can expose any number of faces.

In the interactive view, bind the label, available fields and event streams to the face identifier. A turn changes what the viewer sees. It never changes permissions. Show the source of an incoming event and the destination of the resulting answer. For example, a final inspection arrives at Inspections, a permit match lights up Permits, and the owner receives a private warranty checklist. Switching to the listing agent changes the result to a draft of the approved improvement history.

| Operation | What the face accepts | What it returns |
| --- | --- | --- |
| Describe | Authenticated application, actor role and purpose | Available questions, supported identifiers, units, freshness, allowed joins, action types and coverage. Hide restricted faces. |
| Read | A scoped subject, time and permitted fields | Eligible values, as-of time, status, permitted source references and limits. Preserve unknowns and conflicting evidence. |
| Observe | A separately authorized subscription to named event kinds, scope, expiry and destination | An opaque change notice only when the recipient is entitled to learn that it occurred. Reauthorize every subsequent read. |
| Propose | A named task and eligible rule inputs | An explanation, missing items, expiry and optional private draft. The draft carries no permission to act. |
| Return a result | An authorized source and a deduplicated event tied to the action | Receipt of the report, its source and any outstanding review. Each authority retains its own decision. |

**Example composition.** Two towns use different permit IDs and inspection codes. Map them with the issuing authority, jurisdiction, unit, scope, dates and versioned code meanings. Keep a partial inspection distinct from final approval. A combined work-history face can emit “final inspection reported for this permit” only when both records align. It cannot infer that a warranty applies or a loan condition has cleared.

Declare dependencies before activation. Reject circular compositions. A combined face inherits the strictest applicable input restrictions and earliest expiry. Retain the input revisions and rule version for permitted review. A derived answer can be restricted even if its individual fields appear public.

## Agent roles and triggers

{{agent}} resolves a task, a role and an explicit purpose before requesting any data. One person can have separate owner and professional contexts. Use independent case references, conversation history, tools and retrieval permissions for each. The service enforces policy before providing evidence to the model and again before an action. Instructions in imported text never grant authority.

| Task | Faces available in this example | Maximum action without another approval |
| --- | --- | --- |
| Owner prepares a warranty claim | Own project, permit, inspection, installed product and warranty requirements | Show a private evidence checklist. |
| Listing professional drafts an improvement history | Authorized listing, published permit and seller-approved inspection summary | Draft a description with the scope and source date. |
| Installer completes its file | Assigned work order, permitted inspection result and its own receipt | Flag missing evidence for its operator. |
| Loan reviewer checks a condition | Authorized loan condition and allowed evidence for this case | Present the evidence for human review. Exclude private shopping activity. |

### Event to action

A **source event** describes a change. A **trigger** defines when to evaluate a task again. A **decision** records the result of that evaluation. An **action** is a separately authorized effect. A trigger can fire without an action being appropriate.

\`\`\`json title="Illustrative private reminder"
{
  "rule": "warranty-preparation/v1",
  "actorRole": "owner",
  "caseRef": "case-Q7",
  "purpose": "personal_warranty_review",
  "on": "inspection.result-revised",
  "requires": ["current_role", "same_permit_and_scope", "final_pass"],
  "read": ["permit", "inspection", "installation"],
  "effect": "prepare_private_checklist",
  "expiresAt": "2026-05-01T00:00:00Z"
}
\`\`\`

1. The owner enables this reminder. A source sends an authenticated revision. Deduplicate by connection and event ID, then check for missing predecessors and supersession.
2. Recheck the owner’s current authority, consent to monitoring, source use terms and task expiry. Stop without a visible alert if the actor is no longer entitled to the event.
3. Resolve the permitted facts at the decision time. An inspection for the wrong unit or an unavailable final status produces no positive assertion. Cite source dates, distinguish reported facts from suggestions and identify what remains uncertain.
4. Save at most one checklist per case, rule and qualifying input revision set. Limit repeated evaluations and ignore self-generated events. A changed result replaces the open suggestion. Route prior decisions through [{{review}}](EVIDENCE_SPEC.md#{{reviewAnchor}}).
5. If the owner chooses to proceed, preview the recipient, fields, purpose and expiry. Use the existing approval flow. A reminder cannot authorize contact, sharing, spending or a signed commitment.

### Acceptance for the agent

Replay the same event under all four roles and compare the answer, source set and permitted next action with a reviewer’s expected result. Include a denied join, wrong unit, retracted pass, stale data, role switch, duplicate notice, canceled reminder and changed source terms. Require zero unauthorized releases or actions. Track unsupported statements, missed valid opportunities, false alerts, review time and confirmed useful outcomes against a rules-only baseline. Keep the manual path available.

## Connect a dataset

Register a versioned description before admitting records. A file, API, partner event or source-held reference can satisfy the same contract. Make catalog entries visible only to authorized audiences. A restricted source may hide its existence as well as its rows.

| Contributor supplies | Acceptance check |
| --- | --- |
| Stable publisher, dataset name, steward and correction channel | Verify who can publish, withdraw and resolve disputes. Record the agreement version. |
| Row meaning, key, revision, units, time zone, coverage and identifiers | Distinguish an available appointment from a staffed day. Reject ambiguous units or unreviewed subject links. |
| Mapping from source fields to typed claims, relationships or events | Keep source references and mapping version. Preserve conflicts. A new meaning requires a new definition. |
| Refresh interval, validity, snapshot or change feed, deletion rules and recovery point | Exercise replay, late events, missing files, explicit removal and expiry. An outage never implies zero capacity. |
| Allowed audience, fields, purpose, joins, derived uses, retention and export | Deny unspecified uses. Test a forbidden join, withdrawn permission and recovery from a stale cache. |
| Example rows, expected results and quality limits | Review coverage, duplicate rate, unmatched rows, correction delay and support cost before enabling a use. |

### Worked source mapping

Northline supplies one row per appointment. A second installer sends one row per day with a slot count. Both can answer a date-level availability question after validation. Only the first can support a specific time. Neither reserves the visit.

\`\`\`json title="Example calendar mapping"
{
  "dataset": "northline/visits",
  "version": 1,
  "unit": "one measurement appointment",
  "key": "slot_id",
  "revision": "change_number",
  "coverage": "north-district/v2",
  "timezone": "America/New_York",
  "mapping": {
    "trade": "service.category",
    "district": "service.area",
    "starts_at": "visit.start",
    "is_open": "visit.available"
  },
  "refreshMinutes": 15,
  "maxAgeMinutes": 30,
  "uses": ["owner.visit-search"],
  "withdrawal": "explicit-tombstone"
}
\`\`\`

Here Northline allows private visit search only. A route planner cannot borrow this connection for capacity analysis until the publisher adds that use. Even then, combining capacity with household demand requires its own approved aggregate. Source agreements set the bounds on each use.

### From import to removal

1. **Stage.** Validate the publisher and schema. Quarantine invalid rows and ambiguous matches. Keep the last complete snapshot available only until its freshness limit. Mark partial coverage.
2. **Resolve.** Map source keys within their namespace to dated subjects or roles. Preserve original units and normalized values. Keep competing assertions distinct and identify the authority for the decision.
3. **Publish.** Activate the reviewed mapping for named purposes. Save the accepted watermark, input revisions, validation results and rule version. Roll back a bad mapping without restoring revoked rights.
4. **Correct.** Apply newer revisions once. On withdrawal, block affected reads immediately. Invalidate dependent options, counts, cached views, exports under our control and queued releases. Rebuild from still-eligible inputs. Track outstanding downstream removal duties.
5. **Retire.** Disable the connection, enforce retention and remove expired payloads. Keep only permitted audit facts. Independent sources and unrelated decisions continue.

Adding an ordinary feed should change only its adapter, mapping, fixtures and permissions. A new subject type, authority or decision needs explicit review. Record the effort and every change to shared code.

## Define an opportunity network

Name the decision owner, audience, accepted sources, constraints, possible actions, result authority, feedback window and success measure. Pin the rule version. Give each application its own access even when two applications use the same rule.

| Decision | Inputs and fit | Action and evidence |
| --- | --- | --- |
| Visit by April 10 | Owner’s active intent, current service area, valid credentials and open dates | Show eligible dates privately. Owner selects a business. The installer confirms the visit separately. |
| Check a local program | Published program dates, qualifying model list and owner-approved product choice | Flag a deadline and link to the administrator. Only its decision establishes approval. |
| Register a warranty | Signed installation record, order reference and accepted issuer status | Send an approved [{{packet}}](PROFILE_SPEC.md#manufacturer-warranty-disclosure). Count confirmed reliance and the request avoided. |
| Add a route | Delayed demand totals and separately licensed capacity by service area | Planner schedules a route. Compare attendance and waiting time with prior comparable periods. |
| Fill a training class | Team’s requested skills, course prerequisites, location, seats and schedule | Show options to the organizer. The worker opts in. The school confirms attendance. A property ID is unnecessary. |

### Explain a match

Select authorized inputs before any join, comparison or ranking. Resolve the actor, audience, purpose and time on the server. Require confirmed intent for a personal request. A private suggestion can exist without intent. An aggregate planning decision uses its approved group measure instead.

- **Fits.** Every required test passes. Show the action, permitted reasons, source dates and earliest expiry. Confirm availability again before acting.
- **Does not fit.** An eligible input contradicts a required test. An April 11 opening misses an April 10 deadline.
- **Unknown.** A required input is missing, stale or conflicting. Explain only what this viewer may know. Do not infer absence from a restricted source.

A result cannot persist past its inputs, actor authority or grant. Recompute after expiry, a correction, an intent change or withdrawal. Keep ranking separate from eligibility. A paid placement cannot override fit. An accepted appointment is its own record and survives a later change to a public calendar.

## Record intent and commercial events

An actor can declare a goal for themselves or an authorized organization. Store the subject, desired result, required constraints, optional preferences, effective window, visibility and current revision. Keep personal intent private by default. Allow revision, pause, withdrawal, expiry and fulfillment. A renewed goal needs confirmation. A person can explore several providers under one intent.

A commercial event identifies the reporting connection, source event ID, event kind, case or project, relevant branch, revision and predecessor, actor role, occurrence and receipt times, evidence, use policy and any supplied reason. Separate changes to business terms from corrections to an inaccurate record.

| Source event | Interpret it at the correct level |
| --- | --- |
| Request sent | One selected recipient and scope. Two requests under one project remain one project. |
| Proposal received or revised | Capture currency, amount, scope, timing, conditions, concessions and expiry when permitted. A new revision keeps the same provider branch. |
| Declined, withdrawn, expired or canceled | Close only the named request, proposal or agreement. Record who supplied the reason. Do not infer an inability to pay. |
| Accepted or amended | Bind exact terms to the authorized actors. Retain the original agreement and each approved change. |
| Work, payment or verification reported | Evaluate each independently against its responsible source. Preserve disputes, reversals and late confirmations. |

At the cutoff report pending, explicitly unsuccessful, completed and unknown results separately. An expired quote may coexist with a successful project. Without evidence about other channels, describe only observed participation.

## Access for applications

The following are proposed extensions to the [platform exchange](PLATFORM_SPEC.md#{{exchangeAnchor}}). Use its authenticated connections, idempotent commands, case aliases and existing claim and disclosure routes. A catalog entry or opportunity reference never grants access to its inputs.

| Request | Minimum response or effect |
| --- | --- |
| \`GET /v1/datasets\` | Approved descriptions, coverage, versions, freshness and ways to request access. No sample customer rows. |
| \`POST /v1/intents\` | Save a private goal after checking actor authority. A revision cites the expected previous version. Withdrawal blocks new matching and pending invitations. |
| \`POST /v1/opportunity-queries\` | Evaluate a named rule for this actor and purpose. Return scoped results, allowed reasons, expiry and an available next action. No provider notification. |
| \`POST /v1/projects/{id}/quote-requests\` | Recheck the selected provider, case authority, live constraints and approved fields. Send only the chosen request. |
| \`POST /v1/commercial-events\` | Accept a source report for a permitted branch. Quarantine conflicting duplicates and gaps. Acknowledge receipt separately from a confirmed result. |
| \`POST /v1/profile-queries\` | Return an approved projection. A planning view reads a reviewed release of aggregate data, never an arbitrary household query. |

\`\`\`json title="Private result as of April 6, 2026"
{
  "rule": "visit-by-date/v1",
  "intentRevision": 2,
  "asOf": "2026-04-06T14:00:00Z",
  "options": [{
    "provider": "Northline Glass",
    "visitDate": "2026-04-08",
    "reasons": ["Serves North District", "Before April 10", "Credential current"],
    "expiresAt": "2026-04-06T14:25:00Z",
    "nextAction": "request_visit"
  }],
  "contacted": false
}
\`\`\`

Here the source was last confirmed at 13:55 UTC and has a 30-minute freshness limit. If the opening disappears at 14:05, withdraw the option immediately. The expiry is an upper bound. A provider request goes through an independently authorized handoff.

## Publish useful totals safely

Define a release by geography, period, purpose, permitted population, unit of count, minimum group size, delay and suppression rules. A reviewer sets these before publication. Exclude private goals without aggregate permission. Keep contact permissions separate. Withhold small groups, rare combinations and complementary cells that allow subtraction. Test adjacent releases, corrections and overlapping areas for identification risk. Withhold the report if those controls fail.

For example, 40 distinct projects made 65 requests and received 50 proposal revisions. By the cutoff, 24 projects obtained a timely visit, 6 explicitly missed the deadline, 4 withdrew and 6 have unknown outcomes. Report 24 of 40 observed projects with confirmed timely visits. Counting the other 16 as lost sales would be wrong. These fictional internal counts illustrate the arithmetic only.

Publish coverage, participating sources, exclusions, cutoff and version where allowed. When participation changes, compare stable groups first. Test predictions on later periods against simple counts using only data available at the time. Require a real improvement in a named decision before deploying forecasts.

## Acceptance tests

| Exercise | Required result |
| --- | --- |
| Import identical events twice, then a late earlier revision | One effect per source event. Never replace newer terms with old ones. |
| Replace the calendar with a daily file | Both answer date-level fit. A time-specific question stays unknown for the daily file. |
| Remove the new dataset | Its options disappear. Receipt verification still works. |
| Change a private constraint | Only authorized results change. Public search, counts, notifications and other providers reveal nothing. |
| Revoke permission between selection and release | The pending action sends nothing. Log the block privately. |
| Correct a receipt after delivery | [{{review}}](EVIDENCE_SPEC.md#{{reviewAnchor}}) identifies actual reliance. A new {{packet}} requires new approval. |
| Ask for a second purpose with the same connection | Deny it until approved. Withdraw it again without breaking the first purpose. |
| Join two small releases to isolate a home | Withhold the revealing outputs and review the release design. |

Use the [build gates](BUILD_SCOPE.md#scope-gates) to separate private pilot results from later claims about extensibility, matching and neighborhood decisions.
`;export{e as default};