export default {
  slug: 'test-scenarios-examples',
  title: 'Test scenarios for ATM, pen, lift and more: interview examples with answers',
  seoTitle: 'Test scenarios for ATM, pen and lift: interview examples',
  description: 'Test scenarios for an ATM, a pen, a lift, a login page and an OTP screen, how to answer “how would you test this” questions, and scenario vs test case.',
  topic: 'basics',
  kind: 'Interview prep',
  published: '2026-12-26',
  lede: '“How would you test a pen?” sounds like a trick, but it is one of the most common questions in QA interviews. The interviewer wants to see how you think: do you ask questions first, and do you cover function, limits, safety and the user, or just say “I will write with it”? Here is a method, and full scenario lists for the objects interviewers ask about most.',
  related: ['manual-testing-interview-questions', 'how-to-write-a-test-case', 'test-cases-for-login-page', 'equivalence-partitioning'],
  libraryLinks: [['/bugs/', 'Practise on real bugs in the Bug library', 'Bug library']],
  body: `
<p>A <strong>test scenario</strong> is a one-line description of something to test, such as “withdraw cash with a valid card and PIN”. A <strong>test case</strong> turns that scenario into exact steps, data and an expected result. In interviews about everyday objects you are mostly expected to list scenarios, then turn two or three of them into proper test cases if asked.</p>

<h2 id="method">A method that works for any object</h2>
<p>Before listing anything, ask two or three clarifying questions. It is the single thing that most impresses interviewers, because real testing starts with requirements. Then walk through these headings out loud:</p>
<ol>
  <li><strong>Clarify:</strong> who uses it, what it must do, any limits or standards.</li>
  <li><strong>Functional:</strong> does it do its main job, every way it can be used?</li>
  <li><strong>Negative and limits:</strong> wrong use, extreme values, boundaries.</li>
  <li><strong>Usability and accessibility:</strong> is it easy and comfortable for everyone?</li>
  <li><strong>Performance and load:</strong> speed, capacity, long use.</li>
  <li><strong>Safety and security.</strong></li>
  <li><strong>Compatibility and environment:</strong> temperature, water, other devices.</li>
</ol>
<p>Even if you only have two minutes, naming the headings shows structure. Then give one or two scenarios under each.</p>

<h2 id="atm">Test scenarios for an ATM</h2>
<p><strong>Questions first:</strong> Which cards and banks? Daily limit? Which notes does it hold? Does it support cardless or UPI withdrawal?</p>
<h3>Functional</h3>
<ul>
  <li>Withdraw cash with a valid card and correct PIN; the right amount comes out and the balance drops by exactly that amount.</li>
  <li>Check balance, mini statement and PIN change.</li>
  <li>Withdraw an amount that needs mixed notes (for example ₹2,600).</li>
  <li>Receipt shows the right amount, date, time and masked card number.</li>
  <li>Card from another bank works and shows the correct fee message.</li>
</ul>
<h3>Negative and limits</h3>
<ul>
  <li>Wrong PIN once, twice and three times; the card is blocked after the stated number of tries.</li>
  <li>Amount above the balance, above the daily limit and exactly at the limit.</li>
  <li>Amount that is not a multiple of the smallest note (₹150 when only ₹100 and ₹500 are loaded).</li>
  <li>Expired, damaged or blocked card.</li>
  <li>No action for 30 seconds: the session times out and the card is returned or kept as the rules say.</li>
  <li>ATM runs out of cash mid-transaction: no money out, no debit, clear message.</li>
</ul>
{{bug:be-no-lockout}}
<h3>Reliability and money safety</h3>
<ul>
  <li>Power cut after the debit but before cash comes out: the amount is reversed automatically.</li>
  <li>Network drops during a withdrawal: the account is not charged twice when it reconnects.</li>
  <li>Cash not taken within the time limit is pulled back and not debited.</li>
</ul>
<h3>Security, usability and accessibility</h3>
<ul>
  <li>PIN is masked on screen and not printed on the receipt.</li>
  <li>Keypad shield, privacy of the screen from the side.</li>
  <li>Language choice, readable screen in sunlight, audio jack and Braille keypad for blind users.</li>
</ul>

<h2 id="pen">Test scenarios for a pen</h2>
<p><strong>Questions first:</strong> Ball pen, gel or fountain? Who is it for: students, offices, children? Price range?</p>
<ul>
  <li><strong>Functional:</strong> it writes on paper without skipping; the ink colour matches the body; the cap or click mechanism works; the refill can be replaced.</li>
  <li><strong>Limits:</strong> how many metres of writing one refill lasts; writing at different angles and upside down; writing on glossy paper, cardboard and wet paper.</li>
  <li><strong>Negative:</strong> drop it from desk height; leave it uncapped for a day; press very hard; keep it in a hot car (does it leak?).</li>
  <li><strong>Usability:</strong> comfortable grip for long writing; works for left-handed users without smudging; weight and balance.</li>
  <li><strong>Safety:</strong> ink is non-toxic; the cap has an air hole in case a child swallows it; no sharp edges.</li>
  <li><strong>Performance:</strong> ink dries within a few seconds; does not fade in sunlight.</li>
</ul>

<h2 id="lift">Test scenarios for a lift (elevator)</h2>
<p><strong>Questions first:</strong> How many floors? Maximum load? Passenger or goods lift? Is there a fire mode?</p>
<ul>
  <li><strong>Functional:</strong> calling the lift from each floor; pressing a floor button takes you there and the display shows the right floor; doors open and close; up and down buttons go the right way.</li>
  <li><strong>Limits:</strong> exactly the maximum load works; one person over the limit triggers the overload alarm and the lift does not move; first and top floors (boundaries).</li>
  <li><strong>Negative:</strong> press every button at once; press the current floor; hold the door open; press a floor button and then the opposite direction.</li>
  <li><strong>Safety:</strong> door sensor stops the doors when something is in the way; emergency alarm and phone work; during a power cut the lift goes to the nearest floor and opens; fire mode takes the lift to the ground floor.</li>
  <li><strong>Performance:</strong> waiting time at peak hours; time between floors; smooth stop without a jolt.</li>
  <li><strong>Usability and accessibility:</strong> Braille on buttons, audio floor announcements, buttons reachable from a wheelchair, enough time for doors to stay open.</li>
</ul>

{{try}}

<h2 id="login">Test scenarios for a login page</h2>
<ul>
  <li>Sign in with a valid email and password.</li>
  <li>Wrong password, unknown email, both fields empty.</li>
  <li>Account locks after the stated number of failed attempts.</li>
  <li>Password is masked and can be shown with the eye icon.</li>
  <li>“Forgot password” sends a reset link that works once and expires.</li>
  <li>Session ends after sign-out; the back button does not show private pages.</li>
  <li>Error messages do not reveal whether an email has an account.</li>
</ul>
<p>The full set, with positive and negative test cases in a table, is in <a href="/articles/test-cases-for-login-page.html">test cases for a login page</a>.</p>
{{bug:api-user-enum}}

<h2 id="mobile-app">Test scenarios for a mobile app (OTP screen)</h2>
<ul>
  <li>Correct OTP signs the user in; wrong OTP shows an error.</li>
  <li>OTP expires after the stated time; an expired code is rejected.</li>
  <li>Resend is locked for a short time, then sends a new code; the old code stops working.</li>
  <li>The number of boxes matches the code length; autofill from SMS enters the right code.</li>
  <li>App goes to the background and comes back: the timer and entered digits are kept.</li>
  <li>No network: a clear message, no crash.</li>
</ul>
{{bug:fe-m-otp-resend}}

<h2 id="scenario-vs-case">Test scenario vs test case</h2>
<div class="tbl"><table><thead><tr><th></th><th>Test scenario</th><th>Test case</th></tr></thead><tbody>
<tr><td><strong>What</strong></td><td>What to test, in one line</td><td>How to test it, step by step</td></tr>
<tr><td><strong>Detail</strong></td><td>No steps or data</td><td>Steps, test data, expected result</td></tr>
<tr><td><strong>Example</strong></td><td>“Withdraw more than the daily limit”</td><td>“Card with ₹40,000 limit; enter ₹45,000; expect ‘Daily limit exceeded’ and no debit”</td></tr>
<tr><td><strong>Count</strong></td><td>Few</td><td>Several per scenario</td></tr>
</tbody></table></div>
<p>To turn any scenario above into test cases, follow <a href="/articles/how-to-write-a-test-case.html">how to write a test case</a>, and use <a href="/articles/equivalence-partitioning.html">equivalence partitioning</a> and <a href="/articles/boundary-value-analysis.html">boundary value analysis</a> to pick the values.</p>

<h2 id="tips">Tips for the interview</h2>
<ul>
  <li><strong>Ask before you answer.</strong> “Is this a ball pen or a fountain pen?” shows you test against requirements, not assumptions.</li>
  <li><strong>Say the headings first,</strong> then fill them in. It keeps you organised under pressure.</li>
  <li><strong>Include negative and safety scenarios.</strong> Many candidates only list what should work.</li>
  <li><strong>Prioritise at the end.</strong> “If I had ten minutes, I would test the withdrawal and the power-cut reversal first, because they involve money.” This shows judgement, which is what seniors look for.</li>
</ul>
`,
  faq: [
    ['What is a test scenario?', 'A one-line description of a situation to test, such as “withdraw cash above the daily limit”. It says what to test, not the exact steps.'],
    ['How do I answer “how would you test a pen” in an interview?', 'Ask a few clarifying questions, then give scenarios under headings: functional, negative and limits, usability, performance, safety and environment. End by saying which ones you would test first.'],
    ['What are the most important test scenarios for an ATM?', 'Correct withdrawal and balance update, wrong PIN lockout, daily and balance limits, and automatic reversal when cash does not come out after a debit.'],
    ['What is the difference between a test scenario and a test case?', 'A scenario is what to test in one line. A test case is how to test it, with steps, data and an expected result. One scenario usually has several test cases.'],
  ],
  quiz: [
    { q: 'What should you do first when asked “how would you test a lift?”', options: ['List 50 test cases', 'Ask clarifying questions', 'Talk about automation tools', 'Say it cannot be tested'], answer: 1, why: 'Clarifying floors, load and type shows you test against requirements.' },
    { q: 'Which is a negative scenario for an ATM?', options: ['Withdraw ₹500 with the right PIN', 'Check balance', 'Enter a wrong PIN three times', 'Print a mini statement'], answer: 2, why: 'Wrong PIN attempts test how the system handles invalid input.' },
    { q: '“Lift with exactly the maximum load, then one person more” uses which technique?', options: ['Boundary value analysis', 'Error guessing', 'Smoke testing', 'Regression testing'], answer: 0, why: 'Testing on and just over a limit is boundary value analysis.' },
  ],
};
