export default {
  slug: 'boundary-value-analysis',
  title: 'Boundary value analysis and equivalence partitioning, with worked examples',
  seoTitle: 'Boundary value analysis with examples',
  description: 'Boundary value analysis and equivalence partitioning with worked examples: age fields, cart limits, delivery rules, dates and interview answers.',
  topic: 'basics',
  kind: 'Guide',
  published: '2026-12-26',
  lede: 'Most input bugs hide at the edges: the last allowed value, the first value that should be refused, the exact amount where a rule switches on. Boundary value analysis is the simple, repeatable way to find them with very few test cases.',
  related: ['equivalence-partitioning', 'how-to-write-a-test-case', 'test-cases-for-login-page', 'checkout-bugs'],
  libraryLinks: [['/bugs/#frontend', 'Frontend bugs with wrong limits and values', 'Bug library']],
  body: `
<p>A field that accepts ages from 18 to 60 has 43 valid whole-number values and an endless number of invalid ones. You cannot test them all, and you do not need to. Two black-box techniques tell you which few values are worth trying: <strong>equivalence partitioning</strong>, which groups values that should behave the same, and <strong>boundary value analysis</strong>, which tests the edges of those groups. Together they are usually the first test design techniques asked about in a QA interview, and the most useful ones in daily work.</p>

<h2 id="why">Why bugs gather at boundaries</h2>
<p>Developers write rules with comparisons such as <code>age &gt;= 18</code> or <code>total &gt; 499</code>. The most common mistakes are tiny: <code>&gt;</code> instead of <code>&gt;=</code>, a limit of 140 typed as 1400, a loop that runs one time too many. These <strong>off-by-one errors</strong> only show up at the exact edge. A value in the middle, such as age 35, passes whether the rule is right or wrong. A value at the edge, such as 18, catches the slip.</p>
{{bug:age-250}}

<h2 id="ep">Step 1: equivalence partitioning</h2>
<p>Split all possible inputs into groups (partitions) where every value should get the same result. Then test one value from each group, because if one value in a group works, the others should too. (For more examples with phone, email and ticket fields, and error guessing, read the full <a href="/articles/equivalence-partitioning.html">equivalence partitioning guide</a>.)</p>
<p>Example: a sign-up form says “Age must be 18 to 60”. The partitions are:</p>
<div class="tbl"><table>
<thead><tr><th>Partition</th><th>Values</th><th>Expected</th><th>One test value</th></tr></thead>
<tbody>
<tr><td>Too young (invalid)</td><td>0 to 17</td><td>Error: must be 18 or older</td><td>10</td></tr>
<tr><td>Allowed (valid)</td><td>18 to 60</td><td>Accepted</td><td>35</td></tr>
<tr><td>Too old (invalid)</td><td>61 and above</td><td>Error: must be 60 or younger</td><td>75</td></tr>
<tr><td>Not a number (invalid)</td><td>“abc”, “2O” (letter O), empty</td><td>Error: enter a number</td><td>abc</td></tr>
<tr><td>Not a whole number (invalid)</td><td>25.5, -3</td><td>Error</td><td>25.5</td></tr>
</tbody></table></div>
<p>Five tests already cover far more than “type a few ages and see”. Notice that the invalid partitions are not only “too small” and “too big”. Wrong type, empty, decimals and negative numbers are separate groups, and testers who forget them miss bugs like a phone field that accepts letters.</p>
{{bug:phone-letters}}

<h2 id="bva">Step 2: boundary value analysis</h2>
<p>Now test the edges of each valid partition. The common approach, called <strong>two-value boundary testing</strong>, takes each boundary and the value just outside it:</p>
<ul>
  <li>Lower edge: <strong>17</strong> (should fail) and <strong>18</strong> (should pass).</li>
  <li>Upper edge: <strong>60</strong> (should pass) and <strong>61</strong> (should fail).</li>
</ul>
<p>The stricter <strong>three-value</strong> approach also adds the value just inside each edge: 17, 18, 19 and 59, 60, 61. Use it for rules that move money or decide access, where a mistake is expensive.</p>
<p>Put the two techniques together and the age field needs about eight test cases: one per invalid partition, one in the middle of the valid range and four boundary values. That is a small, strong set you can explain to anyone.</p>

{{try}}

<h2 id="examples">Four worked examples from real apps</h2>

<h3><span class="n">1</span> A character limit</h3>
<p>A review box allows 140 characters. Boundaries: 139, 140 and 141 characters, plus 0 (empty) if a review is required. Also check what the counter shows at each value: a counter that says 171 / 140 next to a green tick has a boundary bug in the display, even if the save is blocked.</p>
{{bug:char-limit}}

<h3><span class="n">2</span> A free delivery rule</h3>
<p>“Free delivery on orders over ₹499.” First, ask what “over” means: is ₹499 itself free? The wording is ambiguous, and finding that before coding is a valuable test result. Then test ₹498, ₹499, ₹500 and a value well above, such as ₹520. Also test how the cart gets there: adding items up past the limit and removing items back below it should both update the fee.</p>
{{bug:fe-free-delivery}}

<h3><span class="n">3</span> A quantity field</h3>
<p>A cart allows quantity 1 to 10. Boundaries: 0, 1, 10 and 11. Do not forget the invalid partition of negative numbers: an API that accepts quantity -3 can make an order total negative, which is a serious money bug. Test the API directly as well as the screen, because the screen may block a value that the API happily accepts.</p>
{{bug:api-negative-qty}}

<h3><span class="n">4</span> Dates</h3>
<p>Dates have more boundaries than most fields: the first and last day of a month, 28, 29 and 30 February, the last day of the year and time zone edges around midnight. A date of birth of 29 February 2001 should be refused, because 2001 was not a leap year. A November sales report should not include an order placed at 11:30 PM on 31 October.</p>
{{bug:leap-dob}}
{{bug:db-date-filter}}

<h2 id="output">Do not forget output boundaries</h2>
<p>Boundaries apply to what the app shows, not only to what you type. A progress bar should never pass 100%. A rating on a 5-star scale should never show 5.7. Page 3 of results should never read “21–20 of 45”. When you test, ask what the smallest and largest possible output is, and try to push the app there.</p>
{{bug:percent-120}}
{{bug:pagination}}

<h2 id="cases">Writing it up as test cases</h2>
<p>Boundary tests are easy to turn into clear test cases, which is part of why interviewers like them. One row per value is enough:</p>
<div class="tbl"><table>
<thead><tr><th>ID</th><th>Test data</th><th>Technique</th><th>Expected result</th></tr></thead>
<tbody>
<tr><td>AGE-01</td><td>17</td><td>BVA, below lower edge</td><td>Error “You must be 18 or older”, form not submitted</td></tr>
<tr><td>AGE-02</td><td>18</td><td>BVA, lower edge</td><td>Accepted</td></tr>
<tr><td>AGE-03</td><td>35</td><td>EP, valid</td><td>Accepted</td></tr>
<tr><td>AGE-04</td><td>60</td><td>BVA, upper edge</td><td>Accepted</td></tr>
<tr><td>AGE-05</td><td>61</td><td>BVA, above upper edge</td><td>Error “You must be 60 or younger”</td></tr>
<tr><td>AGE-06</td><td>abc</td><td>EP, wrong type</td><td>Error “Enter a number”</td></tr>
<tr><td>AGE-07</td><td>(empty)</td><td>EP, missing</td><td>Error “Age is required”</td></tr>
<tr><td>AGE-08</td><td>25.5</td><td>EP, decimal</td><td>Error “Enter a whole number”</td></tr>
</tbody></table></div>
<p>For the full test case format, with preconditions and steps, see <a href="/articles/how-to-write-a-test-case.html">how to write a test case</a>.</p>

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li><strong>Testing only the valid edges.</strong> 18 and 60 passing proves little if 17 and 61 are also accepted.</li>
  <li><strong>Testing only the screen.</strong> Front-end validation can be skipped. Send the same values to the API.</li>
  <li><strong>Ignoring unclear rules.</strong> “Over ₹499” and “up to 10” can each mean two things. Ask, and write the answer into the test case.</li>
  <li><strong>Forgetting stored limits.</strong> A name field that allows 50 characters on screen but a database column of 24 will silently cut long names.</li>
</ul>
{{bug:db-cut-name}}

<h2 id="interview">How to answer in an interview</h2>
<p><strong>Q: What is boundary value analysis?</strong> “A black-box technique where we test values at and just outside the edges of valid ranges, because off-by-one mistakes happen there. For an age field of 18 to 60, I test 17, 18, 60 and 61.”</p>
<p><strong>Q: What is equivalence partitioning?</strong> “Dividing inputs into groups that should behave the same and testing one value from each group, valid and invalid, so we cover every behaviour with few tests.”</p>
<p><strong>Q: How are they related?</strong> Partitioning finds the groups; boundary analysis tests the edges between them. They are almost always used together.</p>
<p><strong>Q: Write test cases for a field that accepts 6 to 12 characters.</strong> Partitions: under 6, 6 to 12, over 12, empty. Boundaries: 5, 6, 12 and 13 characters. Add special characters and spaces if the rule says anything about them.</p>
`,
  faq: [
    ['What is boundary value analysis with an example?', 'It is testing the values at and just outside the edges of a valid range. For an age field that accepts 18 to 60, you test 17, 18, 60 and 61, because mistakes such as using > instead of >= only show at the edges.'],
    ['What is the difference between boundary value analysis and equivalence partitioning?', 'Equivalence partitioning splits inputs into groups that should behave the same and tests one value from each. Boundary value analysis tests the edges between those groups.'],
    ['Is boundary value analysis black-box testing?', 'Yes. It is based on the requirements and the allowed ranges, not on the code.'],
    ['What is two-value and three-value boundary testing?', 'Two-value testing checks each boundary and the value just outside it, such as 17 and 18. Three-value testing also checks the value just inside, such as 19.'],
    ['Does boundary value analysis apply to dates?', 'Yes. Test month ends, 29 February in leap and non-leap years, year ends and times just before and after midnight in the right time zone.'],
  ],
  quiz: [
    { q: 'A field accepts 1 to 100. Which set is a two-value boundary test?', options: ['1, 50, 100', '0, 1, 100, 101', '-1, 0, 1', '10, 20, 30'], answer: 1, why: 'Each edge and the value just outside it: 0 and 1 at the bottom, 100 and 101 at the top.' },
    { q: 'An age field accepts 18 to 60. Which value is in an invalid partition that testers often forget?', options: ['18', '35', '“abc”', '60'], answer: 2, why: 'Wrong type is its own invalid partition, separate from too small and too big.' },
    { q: 'The rule says “free delivery over ₹499”. What should you do first?', options: ['Test only ₹520', 'Ask whether ₹499 itself is free', 'Skip it, it is obvious', 'Test ₹1,000'], answer: 1, why: '“Over” is ambiguous at the boundary. Clarifying it is part of boundary analysis.' },
  ],
};
