export default {
  slug: 'error-defect-bug-failure',
  title: 'Error vs defect vs bug vs failure: the difference in one example',
  seoTitle: 'Error vs defect vs bug vs failure in software testing (with example)',
  description: 'Error, fault, defect, bug and failure explained with one simple shopping cart example, plus a one-line answer for your QA interview.',
  topic: 'basics',
  kind: 'Explainer',
  published: '2026-11-26',
  updated: '2026-12-22',
  lede: 'Error, defect, bug, fault and failure are often used as if they mean the same thing. In testing they describe different moments in the same story. One shopping cart example makes the difference stick.',
  related: ['bug-life-cycle', 'manual-testing-interview-questions', 'bug-severity-vs-priority'],
  libraryLinks: [['/bugs/', 'Real defects with expected and actual results', 'Bug library']],
  body: `
<p>This is usually the first question in any manual testing interview for freshers, and the answer is simpler than most textbooks make it. Let us follow one mistake from a developer’s keyboard to a customer’s phone.</p>

<h2 id="example">The example: 2 T-shirts for ₹500</h2>
<p>A shopping app sells a T-shirt for ₹500. A customer adds two to the cart. The total should be ₹1,000, but the app shows ₹500.</p>
<p>The rule behind every bug is the same: <strong>the expected result does not match the actual result.</strong> Expected ₹1,000, actual ₹500. Now let us name each stage.</p>

<h2 id="error">Error (or mistake): the human slip</h2>
<p><strong>An error is a mistake made by a person</strong>, usually a developer, but it can also be a business analyst writing the wrong requirement or a designer showing the wrong rule.</p>
<p>In our example, the developer meant to write <code>total = price × quantity</code> but wrote <code>total = price</code>. That slip in their head and on the keyboard is the error. Nobody has noticed it yet.</p>

<h2 id="fault">Fault: the wrong code that is now in the product</h2>
<p>Once the wrong line is saved in the code, the product contains a <strong>fault</strong>: something incorrect inside the software that can cause it to behave wrongly. The ISTQB glossary treats fault as another word for defect, so you will often hear them used together.</p>

<h2 id="defect">Defect and bug: found during testing</h2>
<p>A tester adds two T-shirts, does the maths and sees ₹500 instead of ₹1,000. They log a ticket: “Cart: total ignores quantity (₹500 instead of ₹1,000 for 2 × ₹500)”.</p>
<p><strong>A defect is the problem in the product that makes the actual result differ from the expected result.</strong> <strong>A bug is simply the everyday word for a defect.</strong> In daily work people say “I found a bug”; in reports and contracts people write “defect”. They mean the same thing.</p>
{{bug:fe-item-qty-sum}}
{{bug:cart-total}}

<h2 id="failure">Failure: what users actually see</h2>
<p>Suppose the tester missed it and the app went live. A real customer buys two T-shirts and pays only ₹500. The company loses ₹500 on every such order. <strong>A failure is when the defect runs in the real world and the system does something wrong that users or the business can see.</strong></p>
<p>Not every defect causes a failure. A defect in a screen nobody opens may never fail. That is why testers focus first on the paths real users take, such as checkout and payment.</p>
{{bug:failed-but-charged}}

{{try}}

<h2 id="summary">The difference in one table</h2>
<div class="tbl"><table>
<thead><tr><th>Term</th><th>What it is</th><th>Who causes or finds it</th><th>In our example</th></tr></thead>
<tbody>
<tr><td><strong>Error / mistake</strong></td><td>A human mistake</td><td>Developer, analyst, designer</td><td>Forgot to multiply by quantity</td></tr>
<tr><td><strong>Fault</strong></td><td>The wrong code or rule in the product</td><td>Left in the code</td><td><code>total = price</code></td></tr>
<tr><td><strong>Defect / bug</strong></td><td>Expected and actual do not match</td><td>Found by a tester</td><td>Ticket: total ₹500 instead of ₹1,000</td></tr>
<tr><td><strong>Failure</strong></td><td>The product does the wrong thing in use</td><td>Seen by users</td><td>Customers pay half price</td></tr>
</tbody></table></div>
<p>One-line memory trick: <strong>Error → Defect / Bug → Failure.</strong> Developer’s mistake, found in testing, seen by users.</p>

<h2 id="examples">Three more examples from real apps</h2>
<p>The same chain works for any bug. Practise by naming the error, the defect and the failure for each of these:</p>
<div class="tbl"><table>
<thead><tr><th>Error (human mistake)</th><th>Defect (found in testing)</th><th>Failure (if it reaches users)</th></tr></thead>
<tbody>
<tr><td>The developer calculated the refund from the list price, not the amount paid</td><td>Refund of ₹1,099 on an order that cost ₹899</td><td>The company pays out more than it earned on every coupon order</td></tr>
<tr><td>The developer forgot to end old sessions when a password changes</td><td>An old session still works after the password was changed</td><td>Someone who stole a phone stays signed in even after the owner changes the password</td></tr>
<tr><td>The login form was pointed at an <code>http://</code> address</td><td>The password travels unencrypted</td><td>Passwords can be read on public Wi-Fi</td></tr>
</tbody></table></div>
{{bug:refund-more}}
{{bug:be-old-session}}
{{bug:api-http-login}}

<h2 id="incident">Issue vs incident vs defect vs bug</h2>
<p>Two more words come up in interviews and at work, especially in support and production teams:</p>
<div class="tbl"><table>
<thead><tr><th>Word</th><th>Meaning</th><th>Example</th></tr></thead>
<tbody>
<tr><td><strong>Issue</strong></td><td>Anything logged in the tracker: bugs, tasks, questions, ideas. Not every issue is a bug.</td><td>“Add a dark mode” is an issue, not a bug.</td></tr>
<tr><td><strong>Incident</strong></td><td>Something unexpected that happened, usually in production, that needs investigation. The cause is not known yet.</td><td>“Payments failing for 20 minutes since 2 PM.”</td></tr>
<tr><td><strong>Defect / bug</strong></td><td>A confirmed problem in the product: expected and actual do not match.</td><td>“Payment API times out when the bank takes over 5 seconds.”</td></tr>
</tbody></table></div>
<p>The key difference between an <strong>incident and a defect</strong>: an incident is the symptom, a defect is a confirmed cause in the product. An incident can turn out to be a defect, or something outside the code, such as a bank outage, bad data or a network problem. One incident can also reveal several defects.</p>

<h2 id="terms">Other terms you may be asked about</h2>
<ul>
<li><strong>Defect cascading:</strong> one defect causes others further along. Example: a wrong tax rate on the cart makes the invoice, the refund and the sales report wrong too. Fixing the first one fixes the rest.</li>
<li><strong>Defect masking:</strong> one defect hides another. Example: a crash on the payment screen stops you from seeing that the receipt email has the wrong amount. Once the crash is fixed, the second bug appears.</li>
<li><strong>Bad fix:</strong> a fix that does not fully solve the defect or creates a new one. It is the reason testers retest nearby values and run regression after every fix.</li>
<li><strong>Error guessing:</strong> a test design technique, not a type of error. The tester uses experience to guess where mistakes are likely, such as 0, negative numbers, 31 February or a double click on Pay.</li>
<li><strong>Root cause:</strong> the original reason behind a defect, often the error itself (an unclear requirement, a missed case, a wrong assumption).</li>
</ul>

<h2 id="interview">How to answer in an interview</h2>
<p>“An <strong>error</strong> is a human mistake, for example a developer forgetting to multiply price by quantity. That mistake leaves a <strong>fault</strong> or <strong>defect</strong> in the code. When a tester finds it, because the expected result does not match the actual result, we log it as a defect, which we usually call a <strong>bug</strong>. If it reaches users and the system behaves wrongly in real use, that is a <strong>failure</strong>.” Then add a real example, like the cart total. A concrete example is what interviewers remember.</p>
`,
  faq: [
    ['What is the difference between a bug and a defect?', 'There is no real difference. Defect is the formal word used in reports and standards, and bug is the everyday word. Both mean the actual result does not match the expected result.'],
    ['What is the difference between an error and a failure?', 'An error is a human mistake, usually while writing code or requirements. A failure is what happens when the resulting defect runs in real use and the system does something wrong that users can see.'],
    ['Does every defect cause a failure?', 'No. A defect causes a failure only when the faulty code actually runs with the conditions that trigger it. A defect on a screen nobody uses may never cause a failure.'],
    ['What is the difference between an incident and a defect?', 'An incident is something unexpected that happened, usually in production, whose cause is not known yet. A defect is a confirmed problem in the product. An incident may be caused by a defect, or by something outside the code such as bad data or a third-party outage.'],
    ['What is the difference between an error and a bug?', 'An error is the human mistake, such as a developer forgetting a rule. A bug is the defect that mistake leaves in the product, found because the actual result does not match the expected result.'],
    ['What is a fault in software testing?', 'A fault is the incorrect code or rule inside the product. The ISTQB glossary treats fault as a synonym for defect.'],
  ],
  quiz: [
    { q: 'A business analyst writes the wrong discount rule in the requirement. What is that?', options: ['A failure', 'An error', 'An incident', 'A defect'], answer: 1, why: 'It is a human mistake. Errors are not only made by developers.' },
    { q: 'A tester sees ₹500 in the cart where ₹1,000 was expected. What do they log?', options: ['A failure', 'An incident', 'A defect (bug)', 'An error'], answer: 2, why: 'Expected and actual do not match during testing, so it is a defect, usually called a bug.' },
    { q: 'Customers in production pay half price because of that bug. What is this?', options: ['A failure', 'A fault', 'An error', 'Error guessing'], answer: 0, why: 'The defect ran in real use and users saw the wrong behaviour. That is a failure.' },
    { q: 'Support reports “checkout is down since 2 PM” and nobody knows why yet. What is it?', options: ['A defect', 'An incident', 'A bad fix', 'Defect masking'], answer: 1, why: 'The cause is not known yet. It may turn out to be a defect, or a bank or network outage.' },
  ],
};
