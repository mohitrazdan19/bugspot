export default {
  slug: 'how-to-write-a-test-case',
  title: 'How to write a test case, with format and examples',
  seoTitle: 'How to write test cases: format, examples and template',
  description: 'Learn how to write test cases step by step: the standard format, a worked example for a cart, good vs bad test cases and a template to copy.',
  topic: 'basics',
  kind: 'Guide',
  published: '2026-11-26',
  updated: '2026-12-22',
  lede: 'A test case is a small, repeatable experiment: do these steps with this data, and expect this result. Here is the standard format, a worked example and the habits that make test cases useful.',
  related: ['test-scenarios-examples', 'boundary-value-analysis', 'equivalence-partitioning', 'test-cases-for-login-page', 'checkout-bugs', 'how-to-write-a-bug-report'],
  libraryLinks: [['/bugs/#frontend', 'Frontend bugs to turn into test cases', 'Bug library']],
  body: `
<p>Many new testers think test cases are paperwork. They are not. A good test case is what lets anyone on the team, on any day, check the same thing the same way and get a clear pass or fail. It is also how you prove what was tested when a bug reaches production.</p>

<h2 id="what">What is a test case?</h2>
<p><strong>A test case is a set of steps, test data and an expected result that checks one specific thing in the product.</strong> If the actual result matches the expected result, the test passes. If not, you have found a bug and you write a bug report.</p>
<p>Three related words get mixed up in interviews:</p>
<ul>
<li><strong>Test scenario:</strong> what to test, in one line. “Check that the cart total is correct.”</li>
<li><strong>Test case:</strong> how to test it, with steps, data and an expected result. One scenario usually has several test cases.</li>
<li><strong>Test script:</strong> an automated version of a test case, written in code (Selenium, Playwright, Cypress and so on).</li>
</ul>

<h2 id="format">The standard test case format</h2>
<p>Teams use Excel, Google Sheets, TestRail, Zephyr or Xray, but the columns are almost always these:</p>
<div class="tbl"><table>
<thead><tr><th>Field</th><th>What to write</th></tr></thead>
<tbody>
<tr><td><strong>Test case ID</strong></td><td>A unique ID such as TC_CART_001</td></tr>
<tr><td><strong>Title</strong></td><td>What this case checks, in one line</td></tr>
<tr><td><strong>Module / requirement</strong></td><td>The feature or user story it covers, for traceability</td></tr>
<tr><td><strong>Preconditions</strong></td><td>What must be true before step 1</td></tr>
<tr><td><strong>Test data</strong></td><td>The exact values to use</td></tr>
<tr><td><strong>Steps</strong></td><td>Numbered actions, one per step</td></tr>
<tr><td><strong>Expected result</strong></td><td>What should happen, stated so that pass or fail is obvious</td></tr>
<tr><td><strong>Actual result</strong></td><td>Filled in during execution</td></tr>
<tr><td><strong>Status</strong></td><td>Pass, Fail, Blocked or Not run</td></tr>
<tr><td><strong>Priority</strong></td><td>High, Medium or Low, so the most important cases run first</td></tr>
</tbody></table></div>

<h2 id="example">A worked example: the cart total</h2>
<p>Requirement: “The order total is the sum of all items, plus delivery, minus discounts.” Here is one test case for it.</p>
<div class="tbl"><table><tbody>
<tr><td><strong>ID</strong></td><td>TC_CART_004</td></tr>
<tr><td><strong>Title</strong></td><td>Order total equals items plus delivery</td></tr>
<tr><td><strong>Preconditions</strong></td><td>User signed in, cart empty, delivery fee for this pin code is ₹40</td></tr>
<tr><td><strong>Test data</strong></td><td>Item A ₹525 × 1, Item B ₹300 × 2</td></tr>
<tr><td><strong>Steps</strong></td><td>1. Add Item A with quantity 1.<br>2. Add Item B with quantity 2.<br>3. Open the cart.<br>4. Read the price summary.</td></tr>
<tr><td><strong>Expected</strong></td><td>Items ₹1,125, Delivery ₹40, Total ₹1,165</td></tr>
<tr><td><strong>Priority</strong></td><td>High</td></tr>
</tbody></table></div>
<p>Notice that the expected result is a number you worked out yourself, not “the total is correct”. That is what turns a vague check into a real test. This exact case catches the bug below:</p>
{{bug:cart-total}}

<h2 id="simple">Simple test case examples for beginners</h2>
<p>At work most teams keep test cases as rows in a sheet. Here is a small, complete set for a product search box. Each row checks one thing and has an expected result you can judge without asking anyone.</p>
<div class="tbl"><table>
<thead><tr><th>ID</th><th>Title</th><th>Steps and data</th><th>Expected result</th></tr></thead>
<tbody>
<tr><td>TC_SRCH_001</td><td>Search with an exact product name</td><td>Type “Blue cotton T-shirt”, press Enter</td><td>That product is in the results; result count matches the number of items shown</td></tr>
<tr><td>TC_SRCH_002</td><td>Search is not case sensitive</td><td>Type “BLUE COTTON t-shirt”</td><td>Same results as TC_SRCH_001</td></tr>
<tr><td>TC_SRCH_003</td><td>Search with no matches</td><td>Type “zzqx”</td><td>“No results for zzqx” message and suggestions; no error</td></tr>
<tr><td>TC_SRCH_004</td><td>Empty search</td><td>Leave the box empty, press Enter</td><td>Nothing happens, or a hint “Type something to search”; no error page</td></tr>
<tr><td>TC_SRCH_005</td><td>Leading and trailing spaces</td><td>Type “  shoes  ”</td><td>Same results as “shoes”</td></tr>
<tr><td>TC_SRCH_006</td><td>Special characters</td><td>Type <code>&lt;script&gt;</code> and <code>' OR 1=1</code></td><td>Shown as plain text, no script runs, no database error</td></tr>
<tr><td>TC_SRCH_007</td><td>Sort results by price</td><td>Search “shoes”, sort Low to High</td><td>Each price is less than or equal to the next one</td></tr>
</tbody></table></div>
<p>TC_SRCH_001 has a second check hidden in it: the count. Apps often get this wrong, as in this bug:</p>
{{bug:zero-results}}
{{bug:api-sort-ignored}}

<h2 id="user-story">Writing test cases from a user story</h2>
<p>In Agile teams you rarely get a long requirement document. You get a user story with acceptance criteria, and you turn each criterion into one or more test cases.</p>
<pre class="http tpl"><code>User story: As a shopper, I want to apply a coupon so that I pay less.
Acceptance criteria:
1. A valid coupon reduces the total by its value.
2. An expired coupon shows "This coupon has expired".
3. Only one coupon can be applied per order.
4. The coupon only applies if the cart is ₹499 or more.</code></pre>
<div class="tbl"><table>
<thead><tr><th>Criterion</th><th>Test cases</th></tr></thead>
<tbody>
<tr><td>1</td><td>Apply SAVE100 on a ₹1,000 cart: total ₹900. Remove it: total back to ₹1,000.</td></tr>
<tr><td>2</td><td>Apply a coupon that expired yesterday: message shown, total unchanged. Apply one that expires today: still works.</td></tr>
<tr><td>3</td><td>Apply SAVE100, then try FLAT50: second coupon refused with a message, or it replaces the first. Never both.</td></tr>
<tr><td>4</td><td>Boundary values: cart ₹498 (refused), ₹499 (works), ₹500 (works). Then remove an item so the cart drops below ₹499: coupon removed or total recalculated.</td></tr>
</tbody></table></div>
<p>The last case in row 4 is the one most people miss, and it is where real bugs hide. Asking “what happens after?” is how you get from four criteria to ten useful test cases.</p>
{{bug:fe-expired-coupon}}

<h2 id="design">Where test cases come from</h2>
<p>You do not have to invent test cases from nothing. Four simple techniques produce most of them:</p>
<ul>
<li><strong>Equivalence partitioning:</strong> split inputs into groups that should behave the same, and test one value from each. For an age field that accepts 18 to 60: one value below 18, one between, one above.</li>
<li><strong>Boundary value analysis:</strong> bugs live at the edges, so test 17, 18, 60 and 61, not just 30.</li>
<li><strong>Decision tables:</strong> list combinations of conditions, such as coupon valid or expired and cart above or below ₹499, and write a case for each row.</li>
<li><strong>Error guessing:</strong> use experience. Negative quantity, 31 February, a leap year, an emoji in a name, a double click on Pay.</li>
</ul>
{{bug:age-250}}
{{bug:neg-qty}}

{{try}}

<h2 id="good-bad">Good vs bad test cases</h2>
<div class="tbl"><table>
<thead><tr><th>Bad</th><th>Better</th></tr></thead>
<tbody>
<tr><td>“Check login works.”</td><td>“Log in with tester01 / Pass@123. Expected: dashboard opens with ‘Hi Riya’.”</td></tr>
<tr><td>“Enter invalid data.”</td><td>“Enter 250 in Age. Expected: ‘Age must be between 18 and 60’.”</td></tr>
<tr><td>Expected: “Correct discount.”</td><td>Expected: “15% of ₹1,200 = ₹180 off, You pay ₹1,020.”</td></tr>
<tr><td>One case checks login, profile and logout.</td><td>Three cases, one for each, so a failure points to one place.</td></tr>
</tbody></table></div>
<p>The rule behind every row: someone else should be able to run your test case without asking you anything, and agree with you on pass or fail.</p>

<h2 id="tips">Tips that make test cases last</h2>
<ul>
<li><strong>Write for a new joiner.</strong> If they could not run it on their first day, add detail.</li>
<li><strong>Keep each case independent.</strong> A case should not depend on the previous one having passed.</li>
<li><strong>Link to the requirement.</strong> A traceability matrix (requirement → test cases) shows nothing was missed.</li>
<li><strong>Cover negative paths.</strong> Most real bugs are in what the user should not be able to do.</li>
<li><strong>Review and update.</strong> When the product changes, outdated test cases cause false failures and lost trust.</li>
<li><strong>Do the maths yourself.</strong> Totals, taxes, percentages and dates should be calculated in your expected result.</li>
</ul>
{{bug:fe-emi-math}}

<h2 id="template">Test case template</h2>
<pre class="http tpl"><code>Test case ID:
Title:
Module / requirement:
Preconditions:
Test data:
Steps:
1.
2.
3.
Expected result:
Actual result:
Status: Pass / Fail / Blocked / Not run
Priority: High / Medium / Low</code></pre>
<p>Want to practise? Take any bug from the <a href="/bugs/">Bug library</a> and write the test case that would have caught it. Then try the full set in our <a href="/articles/test-cases-for-login-page.html">40 login page test cases</a>.</p>
`,
  faq: [
    ['What is the format of a test case?', 'Test case ID, title, module or requirement, preconditions, test data, steps, expected result, actual result, status and priority.'],
    ['What is the difference between a test case and a test scenario?', 'A test scenario says what to test in one line, such as “check the cart total”. A test case says exactly how, with steps, data and an expected result. One scenario usually has several test cases.'],
    ['How many test cases should one feature have?', 'There is no fixed number. Cover each requirement with positive cases, negative cases and boundary values. A simple form can need 20 to 40 cases.'],
    ['What is a simple example of a test case?', 'Title: Search with no matches. Steps: type “zzqx” in the search box and press Enter. Expected result: a “No results” message with suggestions, and no error page.'],
    ['Which tools are used to write test cases?', 'Excel or Google Sheets for small teams, and TestRail, Zephyr, Xray or Azure Test Plans in larger companies.'],
  ],
  quiz: [
    { q: 'Which expected result is written well?', options: ['The discount is correct', 'The page works', '15% of ₹1,200 = ₹180 off, You pay ₹1,020', 'Check the total'], answer: 2, why: 'Anyone can compare the screen with it and agree on pass or fail.' },
    { q: 'An age field accepts 18 to 60. Which set uses boundary value analysis?', options: ['25, 30, 35', '17, 18, 60, 61', '0, 100, 1000', '18 only'], answer: 1, why: 'Bugs hide at the edges, so test just inside and just outside each limit.' },
    { q: '“Check that the cart total is correct” is a…', options: ['Test case', 'Test script', 'Test scenario', 'Bug report'], answer: 2, why: 'It says what to test in one line. Test cases add the steps, data and expected result.' },
    { q: 'One test case checks login, profile edit and logout. What is the problem?', options: ['Nothing, it saves time', 'A failure will not show which part broke', 'It has no test data', 'It should be automated'], answer: 1, why: 'Keep one check per test case so a failure points to one place.' },
  ],
};
