export default {
  slug: 'retesting-vs-regression-testing',
  title: 'Retesting vs regression testing: what each one checks, with examples',
  seoTitle: 'Retesting vs regression testing with examples',
  description: 'Retesting checks that a fixed bug is really fixed. Regression testing checks the fix did not break anything else. Examples, a table and interview answers.',
  topic: 'basics',
  kind: 'Explainer',
  published: '2026-12-26',
  lede: 'Retesting and regression testing both happen after a change, and both reuse tests you have run before. But they look in opposite directions. Retesting looks at the bug that was fixed. Regression testing looks at everything around it.',
  related: ['smoke-vs-sanity-testing', 'stlc-phases', 'bug-life-cycle', 'how-to-write-a-test-case'],
  libraryLinks: [['/bugs/', 'Real bugs to practise on', 'Bug library']],
  body: `
<p>If you have ever fixed one thing at home and broken another, such as tightening a tap and loosening the pipe behind it, you already understand why software teams need both kinds of testing. This guide explains the difference with one banking app example, shows how to choose regression tests when there is no time to run everything, and ends with interview answers you can use.</p>

<h2 id="short">The short answer</h2>
<p><strong>Retesting</strong> (also called confirmation testing) means running the failed test again on the new build to confirm that a specific bug is now fixed. It is planned, it uses the exact steps from the bug report and it only happens for bugs that were found and fixed.</p>
<p><strong>Regression testing</strong> means re-running tests on parts of the product that used to work, to make sure a change, such as a bug fix, a new feature or a library upgrade, has not broken them. It looks for <em>new</em> problems in <em>old</em> areas.</p>
<p>Memory trick: <strong>retest the bug, regress the rest.</strong></p>

<h2 id="example">One example: a refund fix in a banking app</h2>
<p>A tester finds this bug in a payments app: a customer paid ₹899 using a coupon, cancelled the order and was refunded ₹1,099, the full price before the coupon. The developer changes the refund rule to “refund the amount actually charged” and ships build 7.3.2.</p>
{{bug:refund-more}}

<h3><span class="n">1</span> Retesting the bug</h3>
<p>The tester follows the original steps on build 7.3.2: pay ₹899 with the coupon, cancel, check the refund. It is now ₹899. The retest <strong>passes</strong>, and the bug can move to Verified.</p>
<p>A careful tester does not stop at the one example in the ticket. They also try an order with no coupon, an order with two coupons and a partial refund, because a fix that only handles the reported case is a common reason bugs get reopened.</p>

<h3><span class="n">2</span> Regression testing around the fix</h3>
<p>The refund code also touches the wallet balance, the transaction history and the monthly statement. So the tester re-runs the existing tests for those areas:</p>
<ul>
  <li>Normal payments without a refund still charge the right amount.</li>
  <li>The wallet balance goes up by the refund, once.</li>
  <li>The transaction list shows the payment and the refund as separate lines.</li>
  <li>The monthly statement totals still add up.</li>
  <li>Cash-back offers that use the same amount field still work.</li>
</ul>
<p>The transaction list now shows the refund twice. The refund fix did not break refunds; it broke something next to them. That is a <strong>regression</strong>, and it gets its own new bug report, linked to the original.</p>
{{bug:dup-row}}

{{try}}

<h2 id="table">Retesting vs regression testing: side by side</h2>
<div class="tbl"><table>
<thead><tr><th></th><th>Retesting</th><th>Regression testing</th></tr></thead>
<tbody>
<tr><td><strong>Purpose</strong></td><td>Confirm a specific bug is fixed</td><td>Confirm nothing else broke because of a change</td></tr>
<tr><td><strong>Which tests</strong></td><td>The test cases that failed</td><td>Tests that passed before, in affected and critical areas</td></tr>
<tr><td><strong>When</strong></td><td>After a bug fix</td><td>After any change: fix, feature, configuration, upgrade</td></tr>
<tr><td><strong>Known bug?</strong></td><td>Yes, you know exactly what to look for</td><td>No, you are looking for unexpected side effects</td></tr>
<tr><td><strong>Automation</strong></td><td>Usually manual, often a one-off</td><td>A strong candidate for automation because it repeats</td></tr>
<tr><td><strong>Priority</strong></td><td>Done first, because the fix must work</td><td>Done after, or in parallel on larger releases</td></tr>
<tr><td><strong>Also called</strong></td><td>Confirmation testing</td><td>Regression suite, regression run</td></tr>
</tbody></table></div>

<h2 id="choose">How to pick regression tests when you cannot run them all</h2>
<p>Few teams have time to run every test after every change. Experienced testers pick a regression set using four questions:</p>
<ol>
  <li><strong>What did the change touch?</strong> Ask the developer which modules, tables or APIs were changed. Test those areas first.</li>
  <li><strong>What shares data with it?</strong> The refund rule shares the amount field with wallets, statements and cash-back. Anything that reads or writes the same data is at risk.</li>
  <li><strong>What would hurt most if it broke?</strong> Sign-in, payments and anything that moves money or personal data stay in every regression run, even if they look unrelated.</li>
  <li><strong>What has broken before?</strong> Areas with a history of bugs tend to keep producing them. Keep their tests in the set.</li>
</ol>
<p>This is often called <strong>risk-based regression</strong>. It is the honest answer when an interviewer asks “what do you do if there is no time for full regression?”</p>

<h2 id="types">Kinds of regression testing you will hear about</h2>
<ul>
  <li><strong>Full regression:</strong> run the whole suite, usually before a major release.</li>
  <li><strong>Partial or selective regression:</strong> run tests for the changed area and its neighbours, as in the refund example.</li>
  <li><strong>Unit regression:</strong> developers re-run unit tests for the changed code, usually automatically on every commit.</li>
  <li><strong>Sanity testing:</strong> a very small, focused check of one change, often described as a narrow kind of regression. See <a href="/articles/smoke-vs-sanity-testing.html">smoke vs sanity testing</a>.</li>
</ul>

<h2 id="automation">Why regression is where automation pays off</h2>
<p>A regression suite runs again and again, on every release, with the same steps and the same expected results. That is exactly what automated tests are good at. Retesting, on the other hand, is usually a one-time check of a specific fix, so automating it is rarely worth the effort, with one exception: when a bug is fixed, add a test for it to the regression suite so that it can never quietly come back. Many teams make this a rule: no bug is closed without a test that would have caught it.</p>
{{bug:be-double-charge}}

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li><strong>Closing a bug after retesting only the exact example.</strong> Try nearby values and the opposite case too.</li>
  <li><strong>Logging a regression as a reopen.</strong> If the original bug is fixed but something else broke, that is a new bug. Reopening the old ticket hides the new problem.</li>
  <li><strong>Skipping regression for “small” fixes.</strong> A one-line change to a shared function can break ten screens.</li>
  <li><strong>Never pruning the regression suite.</strong> Tests for removed features waste time and make the suite slow and flaky.</li>
</ul>

<h2 id="interview">How to answer in an interview</h2>
<p><strong>Q: What is the difference between retesting and regression testing?</strong> “Retesting confirms that a specific bug is fixed by running the failed test again. Regression testing checks that the fix, or any other change, has not broken features that used to work. Retesting looks at the bug; regression looks at everything around it.” Add one example, like the refund fix.</p>
<p><strong>Q: Which one is done first?</strong> Retesting, because there is no point checking side effects of a fix that does not work.</p>
<p><strong>Q: Can retesting be automated?</strong> It can, but it is usually a one-off manual check. The test you write for the fix should then join the automated regression suite.</p>
<p><strong>Q: You found a new problem while retesting a fix. Do you reopen the bug?</strong> Only if the original bug still happens. A different problem caused by the fix is a regression and gets a new ticket, linked to the old one.</p>
`,
  faq: [
    ['What is retesting in software testing?', 'Retesting, or confirmation testing, is running the test that failed again on a new build to confirm that a specific bug has been fixed.'],
    ['What is regression testing?', 'Regression testing is re-running tests on features that already worked, after any change, to make sure the change has not broken them.'],
    ['Is retesting part of regression testing?', 'No. They are separate activities that often happen in the same cycle. Retesting checks the fixed bug; regression checks the rest of the product.'],
    ['Can regression testing be automated?', 'Yes, and it usually should be, because the same tests run on every release. Retesting is usually manual.'],
    ['What is risk-based regression testing?', 'Choosing regression tests by risk when there is no time to run everything: the changed area, anything that shares its data, the most critical features and areas with a history of bugs.'],
  ],
  quiz: [
    { q: 'You run the steps from a bug report on the new build to see if the bug is gone. What is this?', options: ['Regression testing', 'Retesting', 'Smoke testing', 'Load testing'], answer: 1, why: 'Running the failed test again to confirm a specific fix is retesting (confirmation testing).' },
    { q: 'The refund bug is fixed, but now the history shows the refund twice. What do you do?', options: ['Reopen the refund bug', 'Ignore it, it is a different area', 'Log a new regression bug and link it', 'Mark the refund bug Deferred'], answer: 2, why: 'The original bug is fixed. The new problem is a regression, so it gets its own ticket linked to the first.' },
    { q: 'Which is the better candidate for automation?', options: ['Retesting a one-off fix', 'The regression suite', 'Both equally', 'Neither'], answer: 1, why: 'Regression tests repeat on every release, so automating them saves the most time.' },
  ],
};
