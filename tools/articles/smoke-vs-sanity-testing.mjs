export default {
  slug: 'smoke-vs-sanity-testing',
  title: 'Smoke vs sanity testing: the difference, with a real release example',
  seoTitle: 'Smoke vs sanity testing: difference with examples (QA guide)',
  description: 'Smoke testing checks a new build is stable enough to test. Sanity testing checks one fix or change works. Examples, a checklist and interview answers.',
  topic: 'basics',
  kind: 'Explainer',
  published: '2026-12-26',
  lede: 'Smoke testing and sanity testing are both quick, shallow checks, which is why people mix them up. The difference is the question each one answers. Smoke asks “is this build worth testing at all?” Sanity asks “does this one change make sense?”',
  related: ['retesting-vs-regression-testing', 'bug-life-cycle', 'manual-testing-interview-questions'],
  libraryLinks: [['/bugs/', 'Practise on real bugs in the Bug library', 'Bug library']],
  body: `
<p>Almost every manual testing interview for freshers includes this question, and many experienced testers still answer it by repeating textbook lines they do not use at work. This guide explains both terms with one food delivery app that we follow through a week of releases, so you can see when each kind of test happens, who does it and what it looks like on a real checklist.</p>

<h2 id="short">The short answer</h2>
<p><strong>Smoke testing</strong> is a small set of broad checks run on every new build to decide whether the build is stable enough for detailed testing. It touches the most important features once, without going deep. If a smoke test fails, the build is rejected and goes back to the developers.</p>
<p><strong>Sanity testing</strong> is a narrow, focused check run after a small change or bug fix, to confirm that the change works and has not obviously broken the area around it. It goes a little deeper, but only in one place.</p>
<p>A simple way to remember it: smoke is <strong>wide and shallow</strong>, sanity is <strong>narrow and a bit deeper</strong>.</p>

<h2 id="name">Where the names come from</h2>
<p>“Smoke test” comes from hardware. When engineers powered on a new circuit board for the first time, they watched for smoke. No smoke did not prove the board worked, but smoke proved it did not, and there was no point testing anything else. A software smoke test has the same job: catch the obvious, build-breaking problems in minutes before the team spends hours on a broken build.</p>
<p>“Sanity” means a quick reasonableness check, the same way you might glance at a restaurant bill and think “₹4,000 for two coffees cannot be right”. You are not auditing every line. You are checking that the result is sane.</p>

<h2 id="example">One app, one week: when each test happens</h2>
<p>Imagine a food delivery app. The team ships a new build to the test environment every morning, and fixes bugs during the day.</p>

<h3><span class="n">1</span> Monday morning: build 4.12 arrives (smoke test)</h3>
<p>Before anyone starts the planned test cases, one tester runs the smoke suite. It takes about 15 minutes:</p>
<ul>
  <li>The app installs and opens without crashing.</li>
  <li>A user can sign in with a valid account.</li>
  <li>The home screen loads restaurants for the test location.</li>
  <li>A user can add one dish to the cart and see a total.</li>
  <li>Checkout opens and a test payment goes through.</li>
  <li>The order appears in Order history.</li>
  <li>Sign out works.</li>
</ul>
<p>Sign-in fails with a server error for every account. The tester stops, marks the build as <strong>failed smoke</strong>, posts the error in the team channel and the developers fix the configuration. Nobody wastes the morning running 200 detailed cases on a build where nobody can sign in.</p>
{{bug:api-500-login}}

<h3><span class="n">2</span> Monday afternoon: build 4.12.1 (smoke test again)</h3>
<p>The fixed build arrives. The same smoke suite runs and passes. Now the build is accepted and the team starts the detailed functional, regression and exploratory testing planned for the sprint.</p>

<h3><span class="n">3</span> Wednesday: a fix for the delivery fee (sanity test)</h3>
<p>On Tuesday a tester logged a bug: carts over ₹499 should get free delivery, but the app still charges ₹40. On Wednesday the developer ships a fix. The tester does not rerun the whole suite. They run a quick sanity check on the delivery fee:</p>
<ul>
  <li>Cart of ₹520: delivery shows ₹0. The original bug is fixed.</li>
  <li>Cart of ₹499 exactly: check what the rule says should happen at the boundary.</li>
  <li>Cart of ₹300: delivery is still ₹40.</li>
  <li>Remove items to drop below ₹499: the ₹40 fee comes back.</li>
  <li>The total on the payment screen matches the cart.</li>
</ul>
<p>That is sanity testing: a handful of focused checks around one change, done in a few minutes, to decide whether the fix is good enough to go into the next round of testing.</p>
{{bug:fe-free-delivery}}

<h3><span class="n">4</span> Friday: release candidate (smoke, then regression)</h3>
<p>Before the release, the candidate build gets a smoke test first, then a full regression run. The smoke test is the gate; the regression run is the real safety net. Mixing up these two is a common mistake: a passing smoke test does not mean the release is safe.</p>

{{try}}

<h2 id="table">Smoke vs sanity testing: side by side</h2>
<div class="tbl"><table>
<thead><tr><th></th><th>Smoke testing</th><th>Sanity testing</th></tr></thead>
<tbody>
<tr><td><strong>Question it answers</strong></td><td>Is this build stable enough to test?</td><td>Does this change or fix work as expected?</td></tr>
<tr><td><strong>When</strong></td><td>Every new build, before detailed testing</td><td>After a bug fix or small change, on a build that already passed smoke</td></tr>
<tr><td><strong>Scope</strong></td><td>Wide: all critical features, one quick pass each</td><td>Narrow: one feature and the area around it</td></tr>
<tr><td><strong>Depth</strong></td><td>Shallow</td><td>A little deeper in that one area</td></tr>
<tr><td><strong>Scripted?</strong></td><td>Usually a fixed, documented suite, often automated</td><td>Often unscripted, based on the change</td></tr>
<tr><td><strong>Who runs it</strong></td><td>Testers, or the CI pipeline automatically</td><td>Usually testers</td></tr>
<tr><td><strong>If it fails</strong></td><td>The build is rejected</td><td>The fix goes back to the developer (the bug is reopened)</td></tr>
<tr><td><strong>Also called</strong></td><td>Build verification test (BVT), build acceptance test</td><td>A subset of regression testing, or narrow regression</td></tr>
</tbody></table></div>

<h2 id="smoke-suite">How to write a good smoke suite</h2>
<p>A smoke suite is only useful if it is fast and if a failure really means “stop”. These rules keep it that way:</p>
<ul>
  <li><strong>Keep it short.</strong> Aim for 10 to 30 checks that finish in under 30 minutes by hand, or under 10 minutes automated. If it grows to 100 cases, it has turned into a regression suite.</li>
  <li><strong>Follow the money and the main journey.</strong> Sign-in, the core action of the product (search, book, order, transfer) and payment. For a banking app that means login, balance, a small transfer and the transaction list.</li>
  <li><strong>Cover each layer once.</strong> At least one check that the app talks to the API, and one that data is saved, such as “the order appears in history”.</li>
  <li><strong>Make every check pass or fail clearly.</strong> “Home screen loads restaurants” is clear. “Home screen looks fine” is not.</li>
  <li><strong>Automate it first.</strong> Smoke tests are the best first candidates for automation because they run on every build. Many teams run them in CI on every merge.</li>
  <li><strong>Review it every few months.</strong> When a new critical feature ships, add it. When a feature is removed, drop its check.</li>
</ul>
<p>A smoke failure should be rare and meaningful. If the suite fails every second day for flaky reasons, people start ignoring it, and then it protects nobody.</p>

<h2 id="sanity-check">How to do a good sanity check</h2>
<p>Sanity testing is usually unscripted, but it is not random. A good sanity check after a fix covers four things:</p>
<ol>
  <li><strong>The exact steps from the bug report.</strong> Does the original problem still happen?</li>
  <li><strong>Values next to the one that failed.</strong> If the bug was at ₹520, try the boundary (₹499 and ₹500) and a value far away. Many fixes only work for the one example in the ticket.</li>
  <li><strong>The opposite case.</strong> If the fix makes delivery free above ₹499, check that it is still charged below it.</li>
  <li><strong>The screens that use the same data.</strong> Cart, checkout, payment and invoice should all agree.</li>
</ol>
<p>If all four pass, the fix is “sane” and the bug can move to the next step in the <a href="/articles/bug-life-cycle.html">bug life cycle</a>. If any fail, reopen it with the build number and the case that failed.</p>
{{bug:stale-price}}

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li><strong>Treating a passed smoke test as a release sign-off.</strong> Smoke proves the build is testable, nothing more.</li>
  <li><strong>Running the full regression suite for every small fix.</strong> That is slow and delays feedback. Do a sanity check now and leave the full regression for the release candidate.</li>
  <li><strong>Letting the smoke suite grow forever.</strong> Every “just one more check” makes it slower until nobody runs it.</li>
  <li><strong>Only retesting the exact example from the ticket.</strong> The nearby values are where half-finished fixes hide.</li>
  <li><strong>Not writing down what you checked.</strong> Even an unscripted sanity check deserves a short note on the ticket: “Checked ₹300, ₹499, ₹500, ₹520 on build 4.12.3, cart and checkout match.”</li>
</ul>

<h2 id="interview">How to answer in an interview</h2>
<p><strong>Q: What is the difference between smoke and sanity testing?</strong> “Smoke testing is a quick, wide check on a new build to decide if it is stable enough for detailed testing. Sanity testing is a quick, narrow check after a fix or small change to confirm that change works. Smoke covers all critical features shallowly; sanity covers one area a bit deeper.” Then give one example from the food delivery story above, or from your own project.</p>
<p><strong>Q: Can smoke testing be automated?</strong> Yes, and it usually should be, because it runs on every build. Sanity checks are often manual because they depend on what changed.</p>
<p><strong>Q: Which comes first?</strong> Smoke. A sanity check is done on a build that has already passed smoke.</p>
<p><strong>Q: Is sanity testing part of regression testing?</strong> Many teams describe it as a small, focused subset of regression testing. Read the <a href="/articles/retesting-vs-regression-testing.html">retesting vs regression testing</a> guide for how they fit together.</p>
`,
  faq: [
    ['What is the main difference between smoke and sanity testing?', 'Smoke testing checks that a new build is stable enough to test by touching every critical feature once. Sanity testing checks that one fix or small change works, by testing that area a little more deeply.'],
    ['Is smoke testing the same as build verification testing?', 'Yes. Build verification test (BVT) and build acceptance test are other names for a smoke test.'],
    ['Who performs smoke testing?', 'Testers run it by hand, or the CI pipeline runs an automated smoke suite on every new build. Developers sometimes run it before handing a build to QA.'],
    ['Is sanity testing scripted?', 'Usually not. It is a short set of focused checks chosen for the change, but a good tester still notes what was checked on the ticket.'],
    ['What happens if a smoke test fails?', 'The build is rejected and sent back to the developers. Detailed testing does not start until a new build passes smoke.'],
  ],
  quiz: [
    { q: 'A new build arrives and you check that login, search, cart and payment each work once. What is this?', options: ['Sanity testing', 'Smoke testing', 'Regression testing', 'Exploratory testing'], answer: 1, why: 'Wide and shallow checks of every critical feature on a new build are a smoke test.' },
    { q: 'A developer fixes the delivery fee rule. You check five carts around ₹499. What is this?', options: ['Smoke testing', 'Load testing', 'Sanity testing', 'Acceptance testing'], answer: 2, why: 'A narrow, focused check of one change is sanity testing.' },
    { q: 'The smoke test fails because nobody can sign in. What should happen next?', options: ['Run the regression suite anyway', 'Reject the build and send it back', 'Do a sanity test instead', 'Release with a known issue'], answer: 1, why: 'A failed smoke test means the build is not testable, so it goes back to the developers.' },
  ],
};
