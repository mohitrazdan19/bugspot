export default {
  slug: 'bug-life-cycle',
  title: 'Bug life cycle (defect life cycle) explained with every status',
  seoTitle: 'Bug life cycle in software testing: diagram, statuses, Jira',
  description: 'The defect life cycle from New to Closed: what each status means, who moves the bug, and how Rejected, Deferred, Duplicate and Reopened fit in.',
  topic: 'basics',
  kind: 'Explainer',
  published: '2026-11-26',
  updated: '2026-12-22',
  lede: 'Every bug goes on a journey from the moment a tester finds it to the moment it is closed. This guide walks through each status, who owns it and the questions interviewers ask about it.',
  related: ['how-to-write-a-bug-report', 'stlc-phases', 'bug-severity-vs-priority', 'error-defect-bug-failure'],
  libraryLinks: [['/bugs/', 'Real bugs to practise with', 'Bug library']],
  body: `
<p>The <strong>bug life cycle</strong>, also called the <strong>defect life cycle</strong>, is the set of statuses a bug moves through in a tracker such as Jira, from New to Closed. Knowing it helps you in two ways: at work you always know whose turn it is, and in interviews it is one of the most asked manual testing questions.</p>

<h2 id="flow">Bug life cycle diagram</h2>
<p>The top row is the happy path most bugs follow. The rows below show where a bug can leave it.</p>
<div class="flow" role="img" aria-label="Bug life cycle diagram: New, Assigned, Open, Fixed, Retest, Verified, Closed. Side paths: Rejected, Duplicate, Deferred, Cannot reproduce, and Reopened back to Assigned.">
<span class="lbl">Main flow</span>
<span class="st">New</span><span class="ar">→</span><span class="st">Assigned</span><span class="ar">→</span><span class="st">Open</span><span class="ar">→</span><span class="st">Fixed</span><span class="ar">→</span><span class="st">Retest</span><span class="ar">→</span><span class="st">Verified</span><span class="ar">→</span><span class="st end">Closed</span>
<span class="lbl">Leaves the flow after New or Assigned</span>
<span class="st side">Rejected</span><span class="st side">Duplicate</span><span class="st side">Deferred</span><span class="st side">Cannot reproduce</span>
<span class="lbl">Fails retest</span>
<span class="st">Retest</span><span class="ar">→</span><span class="st side">Reopened</span><span class="ar">→</span><span class="st">Assigned</span><span class="ar">→</span><span class="st">Open</span><span class="ar">→</span><span class="st">…</span>
</div>
<p>In words: <strong>New → Assigned → Open → Fixed → Retest → Verified → Closed</strong>.</p>
<p>Some bugs leave the path: they are rejected, deferred, marked duplicate, or fail retest and go back as Reopened. Tools and companies use slightly different names (for example “In Progress” instead of Open, or “Ready for QA” instead of Retest), but the idea is the same.</p>

<h2 id="statuses">Every status, one by one</h2>
<div class="tbl"><table>
<thead><tr><th>Status</th><th>What it means</th><th>Who moves it</th></tr></thead>
<tbody>
<tr><td><strong>New</strong></td><td>The tester has logged the bug. Nobody has reviewed it yet.</td><td>Tester</td></tr>
<tr><td><strong>Assigned</strong></td><td>The lead or triage team has accepted it and given it to a developer.</td><td>Test lead, dev lead or product owner</td></tr>
<tr><td><strong>Open / In progress</strong></td><td>The developer is analysing and fixing it.</td><td>Developer</td></tr>
<tr><td><strong>Fixed</strong></td><td>The code change is done and merged.</td><td>Developer</td></tr>
<tr><td><strong>Retest / Ready for QA</strong></td><td>The fix is deployed to the test environment and waiting for the tester.</td><td>Developer or build team</td></tr>
<tr><td><strong>Verified</strong></td><td>The tester followed the steps again and the bug is gone.</td><td>Tester</td></tr>
<tr><td><strong>Closed</strong></td><td>Verified and no further work is needed. The bug’s life is over.</td><td>Tester or lead</td></tr>
<tr><td><strong>Reopened</strong></td><td>The bug is still there after the fix, or came back later.</td><td>Tester</td></tr>
</tbody></table></div>

<h2 id="side">The side paths: Rejected, Duplicate, Deferred, Not a bug</h2>
<ul>
<li><strong>Rejected / Not a bug:</strong> the developer or lead believes the behaviour is correct. Often this means the requirement was unclear. Do not argue in comments; point to the requirement, or ask the product owner to decide.</li>
<li><strong>Duplicate:</strong> the same bug is already logged. Link the two tickets and close the new one. Searching the tracker before you log a bug avoids this.</li>
<li><strong>Deferred / Postponed:</strong> it is a real bug, but it will be fixed in a later release. This is a priority decision, usually for low-impact bugs close to a release date.</li>
<li><strong>Cannot reproduce:</strong> the developer could not see the bug with the steps given. The fix is almost always a better bug report: exact data, environment, build number and a screen recording.</li>
</ul>
<p>A typo on the home page might be deferred in one team and fixed the same day in another. That is the difference between <a href="/articles/bug-severity-vs-priority.html">severity and priority</a>.</p>
{{bug:cta-typo}}

<h2 id="jira">Bug life cycle in Jira</h2>
<p>Jira is the tracker most Indian IT teams use, and its default workflow is shorter than the textbook one. A new Jira project usually starts with only three statuses: <strong>To Do → In Progress → Done</strong>. Teams then add their own steps for bugs. The textbook statuses map onto Jira like this:</p>
<div class="tbl"><table>
<thead><tr><th>Textbook status</th><th>What you usually see in Jira</th></tr></thead>
<tbody>
<tr><td>New</td><td>To Do, Open or Backlog (the bug is created but not picked up)</td></tr>
<tr><td>Assigned</td><td>Still To Do, with the <strong>Assignee</strong> field set to a developer</td></tr>
<tr><td>Open / In progress</td><td>In Progress</td></tr>
<tr><td>Fixed</td><td>In Review or Code Review, then Resolved</td></tr>
<tr><td>Retest</td><td>Ready for QA, QA, In Testing or Ready to Test</td></tr>
<tr><td>Verified / Closed</td><td>Done or Closed, with a <strong>Resolution</strong> set</td></tr>
<tr><td>Reopened</td><td>Reopened, or moved back to To Do / In Progress</td></tr>
</tbody></table></div>
<p>Two Jira details trip up new testers:</p>
<ul>
<li><strong>Status and Resolution are different fields.</strong> Status says where the bug is in the flow. Resolution says how it ended. Common resolutions are Fixed or Done, Won’t Fix or Won’t Do, Duplicate and Cannot Reproduce. So a rejected bug is usually <em>Status: Closed, Resolution: Won’t Do</em>, not a separate status.</li>
<li><strong>Only some people can make some moves.</strong> Many teams set the workflow so that only QA can move a bug from Ready for QA to Done. If you cannot see a button, the workflow does not allow that move for your role.</li>
</ul>
<p>In an interview, give the textbook flow first, then add one line: “In Jira our team used To Do, In Progress, Ready for QA and Done, with the resolution set when we closed it.” That shows you have used a real tracker.</p>

<h2 id="retest">Retesting a fix the right way</h2>
<p>When a bug comes back as Retest, do three things before you mark it Verified:</p>
<ol>
<li><strong>Repeat the exact steps</strong> from the report, with the same data.</li>
<li><strong>Try the nearby values.</strong> If the bug was a wrong discount on ₹1,200, also try ₹999 and ₹10,000. Fixes are often too narrow.</li>
<li><strong>Run a quick regression</strong> of the screens around the fix, because a fix in one place can break another.</li>
</ol>
<p>If any of these fail, move the bug to <strong>Reopened</strong> with a comment saying which build you tested and what you saw.</p>
{{bug:discount}}

{{try}}

<h2 id="reopened">Why bugs get reopened</h2>
<p>A high reopen count is a warning sign for a team. The common causes are:</p>
<ul>
<li>The fix covered one case but not the general rule (fixed for one coupon, not all coupons).</li>
<li>The fix was not deployed to the environment the tester was using.</li>
<li>The original report was vague, so the developer fixed a different problem.</li>
<li>Caching: the old value is still being served. Clear the cache or check the API directly.</li>
</ul>
{{bug:be-stale-cache}}

<h2 id="journey">One bug’s journey, start to finish</h2>
<p>Here is how one real-looking bug moves through the cycle, including a reopen. The bug: a refund of ₹1,099 is issued for an order where the customer paid ₹899 after a coupon.</p>
<div class="tbl"><table>
<thead><tr><th>Day</th><th>Status</th><th>What happened</th></tr></thead>
<tbody>
<tr><td>Mon</td><td><strong>New</strong></td><td>Tester logs it: “Refund uses the list price (₹1,099), not the amount paid (₹899)”, with the order ID and a screenshot. Severity Critical, because the company loses money on every coupon refund.</td></tr>
<tr><td>Mon</td><td><strong>Assigned</strong></td><td>In triage the lead sets Priority High and assigns it to the payments developer.</td></tr>
<tr><td>Tue</td><td><strong>Open → Fixed</strong></td><td>The developer changes the refund to use the paid amount and merges the fix.</td></tr>
<tr><td>Wed</td><td><strong>Retest → Reopened</strong></td><td>The tester checks the same order: correct. Then tries an order with two coupons: refund is still too high. Moved to Reopened with the build number and the new order ID.</td></tr>
<tr><td>Thu</td><td><strong>Fixed → Retest</strong></td><td>The developer fixes the general rule (refund = amount actually charged) and adds a unit test.</td></tr>
<tr><td>Fri</td><td><strong>Verified → Closed</strong></td><td>One coupon, two coupons, no coupon and a partial refund all pass. A quick regression of checkout passes. Closed.</td></tr>
</tbody></table></div>
<p>The reopen on Wednesday is the part interviewers like to hear: the first fix was too narrow, and trying nearby values caught it.</p>
{{bug:refund-more}}

<h2 id="interview">Interview questions on the bug life cycle</h2>
<p><strong>Q: Explain the bug life cycle.</strong> Draw or list the main flow, New to Closed, then mention the side paths: Rejected, Duplicate, Deferred and Reopened. Say who owns each step.</p>
<p><strong>Q: What do you do if a developer rejects your bug?</strong> Re-check the requirement and reproduce it once more. If you still believe it is a bug, add evidence and ask the product owner or lead to decide. Stay factual and polite.</p>
<p><strong>Q: What is the difference between Deferred and Rejected?</strong> Deferred means it is a real bug that will be fixed later. Rejected means the team decided it is not a bug.</p>
<p><strong>Q: Can a tester close a bug?</strong> Yes, in most teams the tester closes the bug after verifying the fix. Some teams leave the final close to the lead.</p>
`,
  faq: [
    ['What is the bug life cycle in software testing?', 'It is the set of statuses a bug moves through, from New to Closed: New, Assigned, Open, Fixed, Retest, Verified and Closed, with side paths such as Rejected, Duplicate, Deferred and Reopened.'],
    ['Is the bug life cycle the same as the defect life cycle?', 'Yes. The two names are used for the same thing.'],
    ['When is a bug reopened?', 'When the tester retests the fix and the bug is still there, or when the same bug comes back in a later build.'],
    ['What is the difference between Deferred and Rejected?', 'Deferred means it is a real bug that will be fixed in a later release. Rejected means the team decided the behaviour is correct, so it is not a bug.'],
    ['What is the bug life cycle in Jira?', 'A new Jira project usually has To Do, In Progress and Done. Teams add statuses such as In Review, Ready for QA and Reopened for bugs, and record how the bug ended in the Resolution field (Fixed, Won’t Do, Duplicate or Cannot Reproduce).'],
    ['Who closes a bug?', 'Usually the tester, after verifying the fix in the test environment. Some teams let the test lead do the final close.'],
  ],
  quiz: [
    { q: 'A developer says the behaviour is correct and matches the requirement. Which status fits?', options: ['Deferred', 'Rejected / Not a bug', 'Reopened', 'Duplicate'], answer: 1, why: 'Deferred is for real bugs fixed later. When the team agrees it is not a bug, it is Rejected.' },
    { q: 'You retest a fix and the bug is still there. What do you do?', options: ['Close it and log a new bug', 'Mark it Verified', 'Move it to Reopened with the build number you tested', 'Move it to Deferred'], answer: 2, why: 'Reopen the same ticket so the history stays in one place, and say which build you tested and what you saw.' },
    { q: 'In Jira, where do you record that a bug was closed as a duplicate?', options: ['In the Status field', 'In the Resolution field', 'In the Priority field', 'In the Summary'], answer: 1, why: 'Status says where the bug is. Resolution says how it ended: Fixed, Won’t Do, Duplicate or Cannot Reproduce.' },
    { q: 'Which status means the bug is real but will be fixed in a later release?', options: ['Deferred', 'Rejected', 'Cannot reproduce', 'Closed'], answer: 0, why: 'Deferred (or Postponed) is a priority decision, usually for low-impact bugs close to a release.' },
  ],
};
