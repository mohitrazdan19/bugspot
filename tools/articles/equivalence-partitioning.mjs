export default {
  slug: 'equivalence-partitioning',
  title: 'Equivalence partitioning with examples (plus error guessing)',
  seoTitle: 'Equivalence partitioning with examples and test cases',
  description: 'Equivalence partitioning explained with age, ticket, phone and email examples, valid and invalid classes, how it pairs with BVA, and error guessing.',
  topic: 'basics',
  kind: 'Guide',
  published: '2026-12-26',
  lede: 'You cannot test every possible input, so you group inputs that the system should treat the same way and test one value from each group. That is equivalence partitioning, the test design technique that cuts hundreds of possible tests down to a handful without losing the bugs.',
  related: ['boundary-value-analysis', 'how-to-write-a-test-case', 'test-cases-for-login-page', 'stlc-phases'],
  libraryLinks: [['/bugs/#frontend', 'Form and validation bugs in the Bug library', 'Bug library']],
  body: `
<p>An age field that accepts 18 to 60 has 43 valid whole numbers and an endless supply of invalid ones: 17, 61, 250, −5, 0, 3.5, “abc”, an empty box. Testing all of them is impossible and pointless. Equivalence partitioning (also called <strong>equivalence class partitioning</strong> or ECP) gives you a rule for picking just enough of them.</p>

<h2 id="what">What is equivalence partitioning?</h2>
<p><strong>Equivalence partitioning</strong> is a black-box test design technique. You divide all possible inputs into groups, called <strong>partitions</strong> or <strong>classes</strong>, where every value in a group should be handled the same way by the system. Then you test one representative value from each group. If one value in a group works, the others should too; if one fails, the others probably fail the same way.</p>
<p>There are two kinds of partitions:</p>
<ul>
  <li><strong>Valid partitions:</strong> inputs the system should accept.</li>
  <li><strong>Invalid partitions:</strong> inputs the system should reject, usually with a clear message.</li>
</ul>

<h2 id="age-example">Example 1: an age field (18 to 60)</h2>
<p>Requirement: “Age must be a whole number from 18 to 60.”</p>
<div class="tbl"><table><thead><tr><th>Partition</th><th>Type</th><th>Test value</th><th>Expected result</th></tr></thead><tbody>
<tr><td>Below 18</td><td>Invalid</td><td>10</td><td>Error: age must be 18 to 60</td></tr>
<tr><td>18 to 60</td><td>Valid</td><td>35</td><td>Accepted</td></tr>
<tr><td>Above 60</td><td>Invalid</td><td>75</td><td>Error</td></tr>
<tr><td>Not a number</td><td>Invalid</td><td>abc</td><td>Error, or letters cannot be typed</td></tr>
<tr><td>Decimal</td><td>Invalid</td><td>25.5</td><td>Error</td></tr>
<tr><td>Empty</td><td>Invalid (if required)</td><td>(blank)</td><td>Error: age is required</td></tr>
</tbody></table></div>
<p>Six tests instead of hundreds. Notice that the partitions are not only about the range: “not a number”, “decimal” and “empty” are separate groups, because the code handles them differently. Missing those groups is how bugs like this one get through:</p>
{{bug:age-250}}

<h2 id="ticket-example">Example 2: ticket prices by age</h2>
<p>Requirement: “Children under 12 pay the child fare, ages 12 to 59 pay the adult fare, 60 and above pay the senior fare.” Here the valid inputs split into three valid partitions, because each gets a different result:</p>
<ul>
  <li>Child: 0 to 11, test with 7</li>
  <li>Adult: 12 to 59, test with 30</li>
  <li>Senior: 60 and above, test with 68</li>
  <li>Invalid: negative ages, test with −1; impossible ages, test with 150</li>
</ul>
<p>If a 14-year-old can buy a child ticket, the child partition has the wrong upper limit.</p>
{{bug:fe-m-child-ticket}}

<h2 id="text-example">Example 3: phone number and email</h2>
<p>Partitions work for text too. For an Indian mobile number field (10 digits, starting with 6 to 9):</p>
<ul>
  <li>Valid: 10 digits starting with 6–9, for example 9876543210</li>
  <li>Invalid: fewer than 10 digits (98765)</li>
  <li>Invalid: more than 10 digits (98765432101)</li>
  <li>Invalid: 10 digits starting with 0–5 (1234567890)</li>
  <li>Invalid: contains letters or symbols (98765abcde)</li>
  <li>Invalid: empty</li>
</ul>
{{bug:phone-letters}}
<p>For an email field the invalid partitions include: no @, two @ signs, nothing before the @, no dot in the domain, two dots in a row, spaces. One value from each catches most validation bugs.</p>
{{bug:email-val}}

<h2 id="with-bva">Equivalence partitioning and boundary value analysis</h2>
<p>The two techniques are used together. Equivalence partitioning picks one value from the <strong>middle</strong> of each group. <a href="/articles/boundary-value-analysis.html">Boundary value analysis</a> then tests the <strong>edges</strong> between groups, because that is where developers make off-by-one mistakes (writing <code>&lt;</code> instead of <code>&lt;=</code>).</p>
<p>For the 18 to 60 age field, partitioning gives 10, 35 and 75. Boundary analysis adds 17, 18, 60 and 61. Together that is seven tests that cover both the groups and the edges.</p>
<div class="tbl"><table><thead><tr><th></th><th>Equivalence partitioning</th><th>Boundary value analysis</th></tr></thead><tbody>
<tr><td><strong>Picks</strong></td><td>One value from inside each group</td><td>Values on and next to each edge</td></tr>
<tr><td><strong>Finds</strong></td><td>Whole groups handled wrongly</td><td>Off-by-one and limit mistakes</td></tr>
<tr><td><strong>Number of tests</strong></td><td>One per partition</td><td>Two or three per boundary</td></tr>
</tbody></table></div>

{{try}}

<h2 id="steps">How to apply it, step by step</h2>
<ol>
  <li><strong>Read the rule</strong> and underline every condition: range, length, type, format, required or optional.</li>
  <li><strong>List the valid partitions.</strong> If different valid values give different results (child, adult, senior), each is its own partition.</li>
  <li><strong>List the invalid partitions:</strong> below, above, wrong type, wrong format, empty, too long.</li>
  <li><strong>Pick one clear value</strong> from the middle of each partition.</li>
  <li><strong>Write one test case per partition</strong> with the expected result. Test one invalid value at a time, so you know which one caused the error.</li>
  <li><strong>Add boundary values</strong> at each edge.</li>
</ol>
<p>A common interview follow-up: “How many test cases for a field that accepts 1 to 100?” With partitioning alone, three: one valid (50) and two invalid (0 or below, 101 or above). Add type and empty checks if the field allows typing.</p>

<h2 id="error-guessing">Error guessing: the technique that fills the gaps</h2>
<p><strong>Error guessing</strong> is an experience-based technique where the tester uses knowledge of common mistakes to guess inputs that are likely to break the system, beyond what the rules say. Partitioning and BVA test what the requirement describes; error guessing tests what the developer probably forgot.</p>
<p>Good error guesses for almost any form:</p>
<ul>
  <li>Spaces only, or leading and trailing spaces (“ riya@mail.com ”)</li>
  <li>Very long input: 500 characters in a name field</li>
  <li>Special characters and emoji: O’Brien, José, 😀</li>
  <li>Zero, negative numbers and decimals where only whole numbers make sense</li>
  <li>Dates that do not exist: 31 February, 29 February in a non-leap year</li>
  <li>Pasting text instead of typing it, and double tapping Submit</li>
  <li>Copying a value with a hidden character from another app</li>
</ul>
{{bug:db-trailing-space}}
<p>Error guessing is not random. It improves as you see more bugs, which is exactly why practising on real bug examples helps.</p>

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li><strong>Only testing valid partitions.</strong> Most bugs live in the invalid ones.</li>
  <li><strong>Combining several invalid values in one test.</strong> If the name is empty and the age is 250, you do not know which one the error is about, or whether both are checked.</li>
  <li><strong>Forgetting non-range partitions:</strong> type, format, empty and length.</li>
  <li><strong>Assuming the API checks what the screen checks.</strong> Repeat the important partitions against the API directly; the screen’s limits do not apply there.</li>
</ul>
`,
  faq: [
    ['What is equivalence partitioning in software testing?', 'A black-box test design technique that divides inputs into groups the system should treat the same way, then tests one value from each group.'],
    ['What is the difference between equivalence partitioning and boundary value analysis?', 'Equivalence partitioning tests one value from inside each group. Boundary value analysis tests the values on and next to the edges between groups. They are used together.'],
    ['How many test cases does equivalence partitioning give for a range of 1 to 100?', 'Three: one valid value inside the range, one invalid value below it and one invalid value above it. Add type and empty checks if the field allows any text.'],
    ['What is error guessing?', 'An experience-based technique where the tester guesses inputs that often cause bugs, such as empty values, spaces, very long text, special characters and impossible dates.'],
    ['Is equivalence partitioning black-box or white-box testing?', 'Black-box. It is based on the requirements, not on the code.'],
  ],
  quiz: [
    { q: 'A field accepts 1 to 100. Which set covers all three partitions?', options: ['1, 2, 3', '50, 0, 101', '1, 100', '99, 100, 101'], answer: 1, why: 'One valid value from the middle and one invalid value from each side.' },
    { q: 'Fares: child under 12, adult 12–59, senior 60+. How many valid partitions are there?', options: ['1', '2', '3', '4'], answer: 2, why: 'Each fare is a different result, so child, adult and senior are separate valid partitions.' },
    { q: 'Typing “ riya@mail.com ” with spaces around it is an example of which technique?', options: ['Boundary value analysis', 'Error guessing', 'Decision table testing', 'State transition testing'], answer: 1, why: 'Trailing spaces are a classic experience-based guess that rules often forget.' },
  ],
};
