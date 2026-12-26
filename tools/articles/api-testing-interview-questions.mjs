export default {
  slug: 'api-testing-interview-questions',
  title: 'API testing interview questions and answers, with real bug examples',
  seoTitle: 'API testing interview questions and answers (with examples)',
  description: 'API testing interview questions for freshers and experienced testers: HTTP methods, status codes, auth, Postman, security and the bugs interviewers love.',
  topic: 'api',
  kind: 'Interview prep',
  published: '2026-12-26',
  lede: 'API testing questions come up in almost every QA interview now, even for manual testing roles. Interviewers want to hear that you understand what an API returns, not just how to click Send in Postman. These answers use real API bugs so you can explain each idea with an example.',
  related: ['common-api-bugs', 'manual-testing-interview-questions', 'test-cases-for-login-page'],
  libraryLinks: [['/bugs/#api', 'All API bugs in the Bug library', 'Bug library']],
  body: `
<p>The questions below are grouped from basic to advanced. For each one there is a short answer you can say out loud, and where it helps, a real bug that shows why the idea matters. Interviewers remember candidates who give an example, so pick one or two from this page that you understand well.</p>

<h2 id="basics">Basic API testing questions</h2>

<h3><span class="n">1</span> What is an API, and what is API testing?</h3>
<p>An API (application programming interface) is the way two pieces of software talk to each other. In most web and mobile apps, the screen sends a request to a server API and gets back data, usually as JSON. <strong>API testing</strong> means sending requests to that API directly and checking the responses: the status code, the body, the headers, the speed and what changed in the system. It finds bugs that the screen can hide, and it can start before the screen is even built.</p>

<h3><span class="n">2</span> What is the difference between REST and SOAP?</h3>
<p>REST is an architectural style that uses normal HTTP methods and usually JSON. SOAP is a stricter protocol that always uses XML and a defined envelope format. Most modern web and mobile apps use REST. If the interviewer’s company uses SOAP, the testing ideas are the same; only the format changes.</p>

<h3><span class="n">3</span> Explain the main HTTP methods.</h3>
<ul>
  <li><strong>GET</strong> reads data and should never change anything.</li>
  <li><strong>POST</strong> creates something new, such as an order.</li>
  <li><strong>PUT</strong> replaces a whole record; <strong>PATCH</strong> changes part of it.</li>
  <li><strong>DELETE</strong> removes a record.</li>
</ul>
<p>A good follow-up to mention: GET must be safe. If a GET request cancels an order, a browser prefetch, a link preview or a crawler could cancel orders without anyone clicking.</p>
{{bug:api-get-cancel}}

<h3><span class="n">4</span> What are the common HTTP status codes?</h3>
<div class="tbl"><table>
<thead><tr><th>Code</th><th>Meaning</th><th>Example</th></tr></thead>
<tbody>
<tr><td>200 OK</td><td>Success</td><td>Product details returned</td></tr>
<tr><td>201 Created</td><td>A new record was created</td><td>Order placed</td></tr>
<tr><td>204 No Content</td><td>Success with no body</td><td>Item deleted</td></tr>
<tr><td>400 Bad Request</td><td>The request is invalid</td><td>Quantity is “abc”</td></tr>
<tr><td>401 Unauthorized</td><td>Not signed in, or wrong credentials</td><td>Wrong password</td></tr>
<tr><td>403 Forbidden</td><td>Signed in but not allowed</td><td>Normal user opens an admin API</td></tr>
<tr><td>404 Not Found</td><td>The record does not exist</td><td>Product 99999</td></tr>
<tr><td>429 Too Many Requests</td><td>Rate limit reached</td><td>100 calls in a minute</td></tr>
<tr><td>500 Internal Server Error</td><td>The server crashed</td><td>Should never be the answer to bad input</td></tr>
</tbody></table></div>
<p>The point interviewers want: the status code must match what really happened. A wrong password should give 401, not 500. An error should not come back as 200 OK with “error” in the body, because the app and the monitoring will both think it worked.</p>
{{bug:api-500-login}}
{{bug:api-200}}

<h3><span class="n">5</span> What do you check in an API response?</h3>
<ol>
  <li>The status code is right for the case.</li>
  <li>The body has the right data, for the right record, with the right types (a number is a number, not the string <code>"false"</code>).</li>
  <li>Required fields are present and not <code>null</code>.</li>
  <li>No field leaks data that should stay on the server, such as password hashes or internal IDs.</li>
  <li>Headers are right, especially <code>Content-Type</code>.</li>
  <li>The response time is acceptable.</li>
  <li>The change really happened, which you confirm with a follow-up GET or a database check.</li>
</ol>
{{bug:api-bool-string}}

<h2 id="tools">Tools and practical questions</h2>

<h3><span class="n">6</span> How do you test an API in Postman?</h3>
<p>Create a request with the method, URL, headers and body. Send it and check the response. Then make it repeatable: save requests in a collection, use environment variables for the base URL and tokens, and add tests in the Tests tab, such as checking that the status is 200 and that <code>total</code> equals the sum of the items. Collections can run as a suite in the Collection Runner or on the command line with Newman, which lets them run in CI.</p>

<h3><span class="n">7</span> How do you chain requests, for example log in and then use the token?</h3>
<p>Send the login request, read the token from its response in a test script, save it to an environment variable, and use that variable in the <code>Authorization</code> header of the next requests. The same pattern works for any ID created in one call and needed in the next, such as an order ID.</p>

<h3><span class="n">8</span> What test cases would you write for a “create order” API?</h3>
<ul>
  <li>Valid order: 201, order ID returned, the order appears in GET /orders.</li>
  <li>Missing required field: 400 with a clear message.</li>
  <li>Wrong types and boundary values: quantity 0, -1, 1, the maximum and maximum + 1.</li>
  <li>No token, expired token, another user’s token: 401 or 403.</li>
  <li>Same request sent twice quickly: only one order, or a clear duplicate error.</li>
  <li>Price in the request is ignored; the server uses its own price.</li>
</ul>
{{bug:api-negative-qty}}

<h3><span class="n">9</span> What is pagination, and how do you test it?</h3>
<p>Pagination splits large lists into pages, with parameters such as <code>page</code> and <code>limit</code>. Test that each page returns the right number of items, that the last page does not offer a “next” link, that no item is repeated or skipped between pages, and that sorting stays the same across pages.</p>
{{bug:api-limit}}

{{try}}

<h2 id="security">Security and advanced questions</h2>

<h3><span class="n">10</span> What is the difference between authentication and authorisation?</h3>
<p><strong>Authentication</strong> checks who you are, for example by logging in and getting a token. <strong>Authorisation</strong> checks what you are allowed to do. A classic bug is an API that checks you are logged in but not whether the record is yours, so changing <code>/users/17</code> to <code>/users/18</code> shows another person’s data. This is called broken object level authorisation, and it is one of the most common serious API bugs.</p>
{{bug:api-no-auth}}

<h3><span class="n">11</span> What is mass assignment?</h3>
<p>When an API copies every field from the request into the database record, a user can add a field they should not control, such as <code>"role": "admin"</code>, to a normal profile update. Test it by adding extra fields to requests and checking whether they are saved.</p>
{{bug:api-mass-assign}}

<h3><span class="n">12</span> What do you check about tokens?</h3>
<p>That requests without a token fail, that expired and tampered tokens fail, that the token expires in a sensible time (minutes for access tokens, not years), that signing out or changing the password ends old sessions, and that tokens never appear in URLs or logs.</p>
{{bug:api-token-expiry}}

<h3><span class="n">13</span> How do you test rate limiting?</h3>
<p>Send requests faster than the documented limit and check that the API starts answering 429 Too Many Requests, that the rate limit headers count down correctly, and that the limit resets after the stated time. Login and OTP endpoints matter most, because without a limit someone can guess passwords or codes.</p>
{{bug:api-rate-limit}}

<h3><span class="n">14</span> What is the difference between API testing and UI testing?</h3>
<p>UI testing checks what the user sees and does on screen. API testing checks the layer underneath. API tests are faster, more stable and can find bugs the screen hides, such as fields leaked in the JSON but never displayed. UI tests are still needed for layout, usability and the full journey. A good strategy has many API tests and fewer UI tests.</p>
{{bug:api-hash-leak}}

<h3><span class="n">15</span> What is contract testing?</h3>
<p>Contract testing checks that an API keeps the promises its consumers rely on: field names, types and required fields. If the backend renames <code>price</code> to <code>amount</code>, a contract test fails before the mobile app breaks. Tools such as Pact are often used, but even an OpenAPI schema check in Postman is a form of contract testing.</p>

<h2 id="tips">Tips for the interview itself</h2>
<ul>
  <li>Always connect a concept to a bug: “status codes matter because I once saw an API return 200 with an error in the body, and monitoring missed it.”</li>
  <li>Mention negative testing early. Interviewers want to hear that you try wrong inputs, missing tokens and other users’ IDs, not only the happy path.</li>
  <li>If asked about a tool you have not used, explain the testing idea and say how you would learn the tool.</li>
  <li>Practise reading JSON quickly. Many interviews now show you a response and ask what is wrong with it, which is exactly what the API puzzles on QuizzifyTech train.</li>
</ul>
<p>For a deeper look at the bugs behind these questions, read <a href="/articles/common-api-bugs.html">10 common API bugs every tester should know</a>.</p>
`,
  faq: [
    ['What questions are asked in an API testing interview?', 'Common questions cover HTTP methods, status codes, what to check in a response, Postman, authentication vs authorisation, tokens, pagination, rate limiting and the difference between API and UI testing.'],
    ['What is the difference between 401 and 403?', '401 Unauthorized means you are not signed in or your credentials are wrong. 403 Forbidden means you are signed in but not allowed to do this.'],
    ['Can manual testers do API testing?', 'Yes. Tools such as Postman let manual testers send requests and check responses without writing a full automation framework.'],
    ['What should you check in an API response?', 'The status code, the body data and types, required fields, data that should not be there, headers such as Content-Type, response time and whether the change really happened.'],
    ['What is negative testing in API testing?', 'Sending invalid or unexpected requests, such as wrong types, missing fields, boundary values, no token or another user’s ID, and checking the API refuses them with the right error.'],
  ],
  quiz: [
    { q: 'A wrong password returns 500 Internal Server Error. What should it return?', options: ['200 OK', '401 Unauthorized', '404 Not Found', '201 Created'], answer: 1, why: 'Wrong credentials are a normal case, so the API should answer 401, not crash with 500.' },
    { q: 'Which HTTP method should never change data?', options: ['POST', 'PATCH', 'GET', 'DELETE'], answer: 2, why: 'GET is meant to be safe. Browsers, previews and crawlers call GET links freely.' },
    { q: 'Changing /orders/101 to /orders/102 shows another user’s order. What kind of bug is this?', options: ['Rate limiting', 'Broken authorisation', 'Pagination', 'Contract'], answer: 1, why: 'The API checks you are logged in but not that the record is yours: broken object level authorisation.' },
  ],
};
