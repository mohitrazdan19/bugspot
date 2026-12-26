export default {
  slug: 'stlc-phases',
  title: 'STLC phases: the software testing life cycle explained with one real project',
  seoTitle: 'STLC phases in software testing, with an example',
  description: 'The 6 phases of the software testing life cycle (STLC), with entry and exit criteria, deliverables and one real project. Plus STLC vs SDLC for interviews.',
  topic: 'basics',
  kind: 'Explainer',
  published: '2026-12-26',
  lede: 'The software testing life cycle (STLC) is the order in which a test team does its work: understand what to test, plan it, write the tests, get an environment ready, run the tests and close the cycle. Here is each phase, followed through one food delivery feature from the first meeting to sign-off.',
  related: ['how-to-write-a-test-case', 'bug-life-cycle', 'smoke-vs-sanity-testing', 'manual-testing-interview-questions'],
  libraryLinks: [['/bugs/', 'Practise on real bugs in the Bug library', 'Bug library']],
  body: `
<p>“Explain STLC” is one of the first questions in almost every manual testing interview for freshers. Most answers list six names and stop. Interviewers are really listening for something else: do you know what actually happens in each phase, what you need before you start it and what you hand over when it ends? This guide answers that with one example feature, so you can describe STLC from experience instead of from a list.</p>

<h2 id="what">What is STLC?</h2>
<p><strong>STLC (software testing life cycle)</strong> is the sequence of activities a test team follows to test a piece of software, from studying the requirements to closing the testing. Each phase has <strong>entry criteria</strong> (what must be ready before it starts), <strong>activities</strong>, <strong>deliverables</strong> (what it produces) and <strong>exit criteria</strong> (what must be true before it ends).</p>
<p>The six phases most teams and interviewers use are:</p>
<ol>
  <li>Requirement analysis</li>
  <li>Test planning</li>
  <li>Test case design (test case development)</li>
  <li>Test environment setup</li>
  <li>Test execution</li>
  <li>Test cycle closure</li>
</ol>
<p>Our example: a food delivery app is adding <strong>“Schedule an order”</strong>, so customers can pick a delivery slot up to two days ahead. The team has two weeks.</p>

<h2 id="requirement-analysis"><span class="n">1</span>Requirement analysis</h2>
<p><strong>Goal:</strong> understand what has to be tested and find gaps in the requirement before anyone writes code or tests.</p>
<p>The tester reads the user story and the designs and asks questions. For our feature the story says “customers can choose a slot in the next 48 hours”. Good questions at this stage:</p>
<ul>
  <li>Can a customer pick a slot that has already started, or one that ends in five minutes?</li>
  <li>What happens to a scheduled order if the restaurant closes early?</li>
  <li>Is the slot shown in the customer’s time zone or the restaurant’s?</li>
  <li>Can a scheduled order be changed or cancelled, and is there a fee?</li>
</ul>
<p>Every answer becomes something testable. Every question nobody can answer is a bug caught before it was written, which is the cheapest bug there is.</p>
{{bug:fe-m-past-slot}}
<p><strong>Entry:</strong> requirement documents or user stories, designs. <strong>Deliverables:</strong> list of questions and answers, list of testable requirements, a first idea of what can be automated. <strong>Exit:</strong> the team agrees on what “done” means for the feature.</p>

<h2 id="test-planning"><span class="n">2</span>Test planning</h2>
<p><strong>Goal:</strong> decide how the testing will be done, by whom, by when and with what.</p>
<p>The test lead (or the tester, on a small team) writes a short plan. For a two-week feature it might fit on one page:</p>
<ul>
  <li><strong>Scope:</strong> slot picker, checkout with a slot, order history, notifications. Out of scope: restaurant dashboard.</li>
  <li><strong>Types of testing:</strong> functional, boundary tests on slot times, API tests on the slots endpoint, a regression run on normal checkout.</li>
  <li><strong>Devices:</strong> two Android phones, one iPhone, the web app on Chrome.</li>
  <li><strong>Schedule and people:</strong> who writes cases, who runs them, the day testing must end.</li>
  <li><strong>Risks:</strong> time zones, slots near midnight, payment for orders delivered two days later.</li>
  <li><strong>Entry and exit criteria for execution:</strong> for example, testing starts when the build passes smoke; it ends when no P1 or P2 bugs are open.</li>
</ul>
<p><strong>Deliverables:</strong> test plan, effort estimate. <strong>Exit:</strong> plan reviewed and agreed by the team.</p>

<h2 id="test-design"><span class="n">3</span>Test case design</h2>
<p><strong>Goal:</strong> write the test scenarios and test cases, and prepare test data.</p>
<p>The tester first lists scenarios (“customer schedules an order for tomorrow evening”), then breaks each into test cases with steps and expected results. Techniques do most of the work here: <a href="/articles/boundary-value-analysis.html">boundary value analysis</a> gives the slot cases at exactly 48 hours, 48 hours and one minute, and the current time; <a href="/articles/equivalence-partitioning.html">equivalence partitioning</a> groups slots into past, open, full and too far ahead.</p>
<p>A few cases from the set:</p>
<div class="tbl"><table><thead><tr><th>ID</th><th>Test case</th><th>Expected result</th></tr></thead><tbody>
<tr><td>SO-01</td><td>Pick a slot tomorrow at 7 PM and pay</td><td>Order confirmed with the chosen slot on screen, email and history</td></tr>
<tr><td>SO-02</td><td>Try a slot exactly 48 hours ahead, then 48 h 30 min ahead</td><td>First allowed, second not offered</td></tr>
<tr><td>SO-03</td><td>Open the picker at 9:55 PM when the 9:30–10:00 slot is running</td><td>That slot is not offered</td></tr>
<tr><td>SO-04</td><td>Restaurant closes before the slot</td><td>Customer told before paying, or order cancelled and refunded with a message</td></tr>
<tr><td>SO-05</td><td>Change the phone’s time zone after scheduling</td><td>Slot still shows the correct local delivery time</td></tr>
</tbody></table></div>
<p>The tester also writes a <strong>requirement traceability matrix (RTM)</strong>, a simple table that maps each requirement to the test cases that cover it, so nothing is missed. See <a href="/articles/how-to-write-a-test-case.html">how to write a test case</a> for the format.</p>
<p><strong>Deliverables:</strong> test scenarios, test cases, test data, RTM. <strong>Exit:</strong> cases reviewed by another tester or the developer.</p>

<h2 id="environment"><span class="n">4</span>Test environment setup</h2>
<p><strong>Goal:</strong> get a place to test that behaves like production, with the right data.</p>
<p>For our feature that means a test server with the new build, restaurants with different opening hours, test accounts, a sandbox payment gateway and phones with the test app installed. This phase often runs in parallel with test design, and it is often done by DevOps or developers, with the tester checking it.</p>
<p>A classic mistake here is a test environment that is quietly different from production: a test payment key left in a live build, a different time zone on the server, or test data nobody cleaned up.</p>
{{bug:be-test-key-live}}
<p><strong>Deliverables:</strong> a ready environment and test data. <strong>Exit:</strong> a <a href="/articles/smoke-vs-sanity-testing.html">smoke test</a> on the environment passes.</p>

<h2 id="execution"><span class="n">5</span>Test execution</h2>
<p><strong>Goal:</strong> run the test cases, log bugs and retest fixes.</p>
<p>The build arrives, passes smoke, and the tester runs the cases, marking each as passed, failed, blocked or not run. Every failure becomes a bug report with steps, expected and actual results, severity and priority. Read <a href="/articles/how-to-write-a-bug-report.html">how to write a bug report</a> for a good template.</p>
<p>Bugs then move through the <a href="/articles/bug-life-cycle.html">bug life cycle</a>: the developer fixes them, the tester retests, and near the end the team runs regression on normal checkout to make sure nothing else broke. On day 8 our tester finds that orders scheduled just after midnight show up under the previous day in the daily report, because the server counts days in UTC while the customers are in India.</p>
{{bug:db-utc-day}}
<p><strong>Deliverables:</strong> test results, bug reports, updated RTM, daily status. <strong>Exit:</strong> the exit criteria from the plan are met, for example all cases run and no open P1 or P2 bugs.</p>

{{try}}

<h2 id="closure"><span class="n">6</span>Test cycle closure</h2>
<p><strong>Goal:</strong> finish properly and learn for next time.</p>
<p>The team writes a short test summary report: how many cases ran, passed and failed, which bugs are still open and why that is acceptable, and the risks left for release. Then a short retrospective: what went well, what slowed testing down (for example, “the environment was ready three days late”) and what to change next time. Useful test cases are added to the regression suite.</p>
<p><strong>Deliverables:</strong> test summary report, lessons learned, updated regression suite. <strong>Exit:</strong> sign-off for release.</p>

<h2 id="summary">STLC phases at a glance</h2>
<div class="tbl"><table><thead><tr><th>Phase</th><th>Entry criteria</th><th>Deliverables</th></tr></thead><tbody>
<tr><td>Requirement analysis</td><td>User stories, designs</td><td>Questions, testable requirements</td></tr>
<tr><td>Test planning</td><td>Requirements understood</td><td>Test plan, estimate</td></tr>
<tr><td>Test case design</td><td>Plan agreed</td><td>Scenarios, test cases, test data, RTM</td></tr>
<tr><td>Environment setup</td><td>Plan, build details</td><td>Ready environment, smoke result</td></tr>
<tr><td>Test execution</td><td>Cases ready, build passed smoke</td><td>Results, bug reports, status</td></tr>
<tr><td>Test cycle closure</td><td>Exit criteria met</td><td>Summary report, lessons learned</td></tr>
</tbody></table></div>

<h2 id="stlc-vs-sdlc">STLC vs SDLC</h2>
<p><strong>SDLC (software development life cycle)</strong> covers building the whole product: requirements, design, development, testing, deployment and maintenance. <strong>STLC</strong> covers only the testing work, and it runs inside the SDLC. Testing is one phase of SDLC, but STLC starts much earlier than that phase, because testers begin at requirement analysis.</p>
<div class="tbl"><table><thead><tr><th></th><th>SDLC</th><th>STLC</th></tr></thead><tbody>
<tr><td><strong>Covers</strong></td><td>The whole product, from idea to maintenance</td><td>Only testing activities</td></tr>
<tr><td><strong>Main people</strong></td><td>Whole team: business, developers, testers, operations</td><td>Testers and test leads</td></tr>
<tr><td><strong>Main output</strong></td><td>Working software</td><td>Confidence in its quality: results, bugs, reports</td></tr>
<tr><td><strong>Relation</strong></td><td>The bigger cycle</td><td>Runs inside it, in parallel with development</td></tr>
</tbody></table></div>

<h2 id="agile">STLC in Agile teams</h2>
<p>In Scrum the six phases do not disappear; they shrink and repeat every sprint. Requirement analysis happens in backlog refinement, planning in sprint planning, test design while developers code, execution as each story is finished, and closure in the sprint review and retrospective. The test plan might be a page in the wiki rather than a formal document, but someone still decides scope, risks and when testing is done.</p>

<h2 id="interview">How to answer in an interview</h2>
<p><strong>Q: What is STLC?</strong> “STLC is the sequence of testing activities: requirement analysis, test planning, test case design, environment setup, test execution and test closure. Each phase has entry and exit criteria and deliverables.” Then give one line from your own project for two of the phases.</p>
<p><strong>Q: What are entry and exit criteria?</strong> Entry criteria are the conditions to start a phase, such as “build passed smoke”. Exit criteria are the conditions to finish it, such as “all cases run and no open P1 bugs”.</p>
<p><strong>Q: What is an RTM?</strong> A requirement traceability matrix maps each requirement to its test cases, so you can prove every requirement is tested.</p>
`,
  faq: [
    ['What are the 6 phases of STLC?', 'Requirement analysis, test planning, test case design, test environment setup, test execution and test cycle closure.'],
    ['What is the difference between STLC and SDLC?', 'SDLC is the life cycle for building the whole product. STLC covers only the testing activities and runs inside the SDLC, starting as early as requirement analysis.'],
    ['Which STLC phase is the most important?', 'Requirement analysis gives the best value, because a gap found in a requirement is the cheapest bug to fix. Execution is where most bugs are found.'],
    ['What is a deliverable in STLC?', 'The output of a phase, such as the test plan, test cases, the RTM, bug reports or the test summary report.'],
    ['Does STLC apply in Agile?', 'Yes. The same phases happen in every sprint, in a lighter and faster form.'],
  ],
  quiz: [
    { q: 'In which STLC phase do you write the requirement traceability matrix?', options: ['Test planning', 'Test case design', 'Test execution', 'Test closure'], answer: 1, why: 'The RTM maps requirements to test cases, so it is written with the cases.' },
    { q: 'Which is a typical entry criterion for test execution?', options: ['Test summary report signed', 'Build has passed smoke testing', 'All bugs closed', 'Release is live'], answer: 1, why: 'Execution starts once the build is testable, which a smoke test confirms.' },
    { q: 'You ask “what happens if the restaurant closes before the scheduled slot?” Which phase is this?', options: ['Requirement analysis', 'Environment setup', 'Test execution', 'Test closure'], answer: 0, why: 'Questioning gaps in the requirement is the heart of requirement analysis.' },
  ],
};
