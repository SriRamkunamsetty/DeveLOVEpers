import { L } from './make.js'

// Beginner code review: use isolated, illustrative snippets and teach the repair.
export default {
  'secure-code-review': [
    L('A repeatable code review', 'A security review asks four questions: where does input enter, what important operation can it reach, what check protects that path, and what is the smallest safe fix? Review one flow at a time and explain the impact in ordinary language.', 'A college fee portal: follow a student request from the form, through the API, to the database and payment record.', '', 'f:Find an entry point>Trace the data>Check the sensitive operation>Verify the protection>Write the fix and impact', { try: 'Use toy projects or code you are allowed to review. Do not test a real service without written permission.' }),
    L('Trace input to a sensitive operation', 'A source is where data enters, such as a URL, form, file, or message. A sink is where the program uses it in a sensitive way, such as a database query, HTML page, file path, or command. Follow the value between the two; a helpful variable name does not make it safe.', 'A profile page reads a name from the URL, then inserts it into the page. The important question is what happens at the final display step.', `const name = new URLSearchParams(location.search).get('name') || ''
document.querySelector('#greeting').textContent = name`, 'f:URL parameter (source)>Read and validate the value>Keep it as plain text>Page display (safe sink)', { before: `const name = new URLSearchParams(location.search).get('name') || ''
document.querySelector('#greeting').innerHTML = '<p>Welcome ' + name + '</p>'`, try: 'Point to the source and sink in both examples. Why is textContent the safer choice for plain text?' }),
    L('Keep user input out of database queries', 'SQL injection happens when input is stitched into a query string. The database may then interpret part of the input as SQL. Use placeholders so the database treats the value as data. If a column name must vary, choose it from a small server-side allowlist; placeholders do not bind SQL identifiers. For MongoDB, build a filter from validated primitive fields instead of passing the whole request body as the query.', 'A student search box should search for the exact name typed, even if it contains punctuation. An account lookup should accept a username, not a filter object with extra instructions hidden inside it.', `rows = db.execute(
    'SELECT name FROM students WHERE name = ?',
    (search,)
).fetchall()`, 'b:Input=value from the form|Unsafe=f-string changes query meaning|Safe=? placeholder keeps input as a value', { before: `query = f"SELECT name FROM students WHERE name = '{search}'"
rows = db.execute(query).fetchall()`, run: 'python', demo: `students = ['Asha', 'Ravi']
search = "Asha' OR '1'='1"

# Tiny model of exact-value matching for the browser lesson.
matches = [name for name in students if name == search]
print('Toy matches:', matches)
print('Real database pattern: WHERE name = ? with (search,)')`, try: 'Change search to Asha. The toy model matches one exact value; a real database driver binds it with a placeholder. For MongoDB, validate the username and build `{ username: validatedUsername }`; do not use `findOne(req.body)`.' }),
    L('Render user text safely', 'Cross-site scripting (XSS) happens when untrusted text is treated as browser markup or code. Prefer text-only output APIs such as textContent. On the server, use templates with automatic escaping and avoid building HTML with string concatenation.', 'A community site shows a display name on every profile. A safer renderer displays angle brackets as text instead of interpreting them as page markup.', `const greeting = document.querySelector('#greeting')
greeting.textContent = ` + '`Welcome, ${name}`' + ``, 'f:Untrusted name>HTML string concatenation>Browser parses markup (risk)>Render as text (safer)', { before: `greeting.innerHTML = '<p>Welcome, ' + name + '</p>'`, try: 'A name is still untrusted when it came from a logged-in user. Store it as data and encode it for the place where it is displayed.' }),
    L('Do not build shell commands from input', 'Command injection can happen when input becomes part of a command interpreted by a shell. Avoid shell command strings. If an operating-system command is necessary, call a fixed program with an argument list, validate the value, set a timeout, and keep permissions narrow.', 'A support tool that checks a server should accept a known server name, not a free-form command from a web form.', `import subprocess

ALLOWED_HOSTS = {'status.example.test', 'files.example.test'}

def check_host(host):
    if host not in ALLOWED_HOSTS:
        return 'host not allowed'
    # Illustrative only: do not run network commands from this lesson.
    return ['ping', '-c', '1', host]`, 'v:Unsafe=one command string,shell interprets punctuation|Safer=fixed program,separate arguments,allowlisted value', { before: `host = request.args.get('host', '')
os.system('ping -c 1 ' + host)`, try: 'Why do separate arguments reduce risk? What additional control limits which host can be checked?' }),
    L('Keep file access inside its folder', 'Path traversal happens when an input is used to choose a path and can escape the intended folder. Do not trust a submitted filename as a storage path. Prefer a server-generated file ID, enforce size and type limits, and store uploads outside public web folders.', 'A class assignment upload should be saved under a generated ID, not under a path supplied by the browser.', `from pathlib import Path
from uuid import uuid4

UPLOADS = Path('private-uploads')

def storage_name(original_name):
    suffix = Path(original_name).suffix.lower()
    if suffix not in {'.pdf', '.png', '.jpg'}:
        raise ValueError('unsupported file type')
    return UPLOADS / (str(uuid4()) + suffix)

# Also enforce a size limit and inspect file content before accepting it.`, 'f:Receive upload>Check size and allowed type>Choose a server-generated name>Store outside the public folder>Return an authorized file ID', { before: `filename = request.files['file'].filename
request.files['file'].save('uploads/' + filename)`, try: 'A file extension is only a hint. A production upload handler also checks content, size, access rights, and safe download headers.' }),
    L('Store passwords and sessions safely', 'Passwords must never be stored as plain text or with a fast general-purpose hash. Use a maintained password-hashing library configured for Argon2id (or an approved alternative), and compare through that library. Session cookies should use Secure, HttpOnly, and an appropriate SameSite setting; protect state-changing cookie requests from CSRF.', 'If a school portal database leaks, a slow password hash makes each guessed password more expensive to check.', `from argon2 import PasswordHasher

hasher = PasswordHasher()
stored_hash = hasher.hash(password)       # save only this hash

try:
    hasher.verify(stored_hash, submitted_password)
    signed_in = True
except Exception:
    signed_in = False

# Cookie settings belong in the web framework:
# Secure; HttpOnly; SameSite=Lax`, 'f:Receive password>Hash with a password library>Store the hash only>Verify on sign-in>Issue a protected session', { before: `users.insert_one({
    'username': username,
    'password': password
})`, try: 'Never invent your own password hash. Follow the selected library and framework documentation for rate limits, reset links, session expiry, and CSRF controls.' }),
    L('Check permission on every object', 'Authentication answers “who are you?” Authorization answers “may you do this?” An IDOR (insecure direct object reference) appears when a user can change an object ID and receive another person’s record. Check ownership on the server for every request, not only in the interface.', 'Changing `/invoice/42` to `/invoice/43` must not reveal another student’s bill.', `async function getMyInvoice(invoiceId, userId) {
  return invoices.findOne({
    _id: invoiceId,
    ownerId: userId,
  })
}`, 'f:Read signed-in identity>Read requested object>Check ownership and role>Return only an authorized result', { before: `async function getInvoice(invoiceId) {
  return invoices.findOne({ _id: invoiceId })
}`, try: 'The UI can hide a button, but a caller can still send a request directly. Keep the access check on the server.' }),
    L('Verify tokens before trusting them', 'A token is only a signed claim after the server verifies its signature and expected claims. Decoding reads the contents but does not prove they are genuine. Use a maintained library, pin allowed algorithms and trusted issuers, and check expiry and audience.', 'A library card photo is not enough to authorize entry; the desk also checks the issuer and validity.', `const claims = verifyToken(token, trustedPublicKey, {
  algorithms: ['RS256'],
  issuer: 'https://login.example.test',
  audience: 'student-api',
})

if (claims.exp <= now()) throw new Error('expired')`, 'v:Decode only=reads claims,does not verify signature|Verify=trusted key,allowed algorithm,issuer,audience,expiry', { before: `const claims = decodeToken(token)
if (claims.userId) return showProfile(claims.userId)`, try: 'Do not accept a key URL or algorithm chosen by an untrusted token header. Keep key discovery tied to a configured trusted issuer.' }),
    L('Treat outbound URLs as a security boundary', 'Server-side request forgery (SSRF) occurs when a server fetches a destination chosen by a caller. A URL that looks public can redirect to an internal service. Use exact destination allowlists where possible, block private and link-local addresses, recheck every redirect and connection, verify TLS, and cap response size and time.', 'A document preview feature should fetch approved school websites, not arbitrary addresses supplied by a user.', `ALLOWED_HOSTS = {'catalog.example.test'}

def may_fetch(host):
    # Production code must also resolve and check IPs at connect time,
    # repeat checks after redirects, and enforce size and time limits.
    return host.lower() in ALLOWED_HOSTS`, 'f:User submits a URL>Parse and allowlist host>Resolve and check destination>Recheck redirects and connection>Fetch with limits', { before: `url = request.args['url']
requests.get(url, verify=False, allow_redirects=True)`, try: 'A DNS check done only once can become stale. Prefer fixed destinations; if redirects are needed, validate every hop and the final connection.' }),
    L('Review browser and API settings', 'Several small settings can combine into a serious exposure. Do not use wildcard CORS with credentials. Allow only known origins, set Vary: Origin when reflecting an approved origin, keep cookies secure, and accept only same-site destinations for redirects. OAuth callback URLs should use exact per-client allowlists. Use CSRF protection when browser cookies authenticate changes. At a CDN, strip untrusted forwarded-host headers and cache only on the intended request fields.', 'A campus API should let the known student portal read a signed-in response, not every site on the internet. A login provider should return to one registered callback, not any matching subdomain.', `const allowedOrigins = new Set(['https://portal.example.test'])

function corsFor(origin) {
  if (!allowedOrigins.has(origin)) return null
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Credentials': 'true',
    'Vary': 'Origin',
  }
}`, 'v:Loose=any origin,credentials enabled,untrusted redirect|Safer=origin allowlist,credentials only when needed,relative redirect target', { before: `cors({ origin: '*', credentials: true })
window.location.href = request.query.next`, try: 'CORS is not a replacement for server-side authorization. A same-origin relative redirect such as `/account` is easier to validate safely.' }),
    L('Choose safe data formats', 'Deserialization turns stored bytes or text into program objects. Some formats can run code or construct unexpected objects while loading. Prefer JSON plus a strict schema for ordinary settings. If YAML is required, use a safe loader and then validate the expected fields and types. When merging user settings, allowlist fields and block prototype-changing keys.', 'A configuration import should accept a few known fields such as `theme` and `language`, not arbitrary executable objects.', `import json

config = json.loads('{"theme":"light","language":"en"}')
if set(config) - {'theme', 'language'}:
    raise ValueError('unexpected setting')
if not isinstance(config.get('theme'), str):
    raise ValueError('theme must be text')
print(config['theme'])`, 'f:Receive data>Parse with a non-executable format>Check allowed fields and types>Use only validated values', { before: `config = pickle.loads(untrusted_bytes)
# or: yaml.load(body, Loader=yaml.Loader)`, run: 'python', demo: `allowed = {'theme', 'language'}
config = {'theme': 'light', 'language': 'en'}
unexpected = [key for key in config if key not in allowed]
theme = config.get('theme')
print('unexpected fields:', unexpected or 'none')
print('theme is text:', isinstance(theme, str))`, try: 'The display shows the full JSON parsing and schema check. The browser demo models the validation step; try adding an unexpected key.' }),
    L('Keep secrets out of code and container images', 'Keys and passwords committed to source or copied into a container image can spread to logs, registries, backups, and every machine that pulls the image. Read secrets from a managed secret store at runtime, rotate exposed credentials, and make debug pages private or disabled in production.', 'A private SSH key copied into an image is still inside every published copy even if a later layer deletes the file.', `# Read a runtime secret from the deployment environment.
import os
database_url = os.environ['DATABASE_URL']

# Do not print the value or bake it into a container image.`, 'f:Create secret in a manager>Grant one service access>Load at runtime>Rotate and audit>Remove exposed copies and history', { before: `DATABASE_PASSWORD = 'admin123'
COPY id_rsa /root/.ssh/id_rsa
app.run(debug=True)`, try: 'If a key was committed once, deleting the current line is not enough: revoke or rotate it and review repository history.' }),
    L('Review cloud rules and dependencies', 'Cloud access should follow least privilege: grant the smallest action to the smallest resource set. Avoid public database rules, `Action: *`, floating dependency versions, and dependency confusion, where an internal package name is pulled from a public registry. Pin reviewed versions, use a private registry for internal packages, and scan a software bill of materials (SBOM).', 'A student results database should accept traffic from the application network, not every address on the internet.', `resource "aws_security_group" "db" {
  ingress {
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    security_groups = [aws_security_group.app.id]
  }
}`, 'v:Risk=database open to 0.0.0.0/0,IAM Action * and Resource *|Safer=app-only network access,actions and resources named,versions pinned', { before: `cidr_blocks = ["0.0.0.0/0"]
Action = "*"
Resource = "*"`, try: 'Review the effective policy, not just the name or tags. Ask which identity needs which action on which exact resource.' }),
    L('Limit work and reject ambiguous requests', 'Unbounded queries and inputs can exhaust a service even when no data is stolen. Put limits on request size, frequency, GraphQL depth and cost; use safe, bounded-time regular expressions to prevent ReDoS. At a proxy boundary, make every layer parse requests the same way and reject ambiguous framing that can cause HTTP request smuggling.', 'A public course search should stop an extremely deep query before it uses all the database connections.', `LIMITS = {
    'body_bytes': 100_000,
    'requests_per_minute': 60,
    'graphql_depth': 8,
    'graphql_cost': 500,
}

def accept_request(body_size, request_count, depth, cost):
    return (body_size <= LIMITS['body_bytes']
            and request_count <= LIMITS['requests_per_minute']
            and depth <= LIMITS['graphql_depth']
            and cost <= LIMITS['graphql_cost'])

print('Ordinary request allowed:', accept_request(1200, 15, 4, 200))
print('Deep query allowed:', accept_request(1200, 15, 12, 200))`, 'f:Bound input size>Bound request rate>Measure query depth and cost>Reject ambiguous requests>Alert on repeated limits', { run: 'python', try: 'Change the sample depth from 4 to 12. The request should fail the configured depth limit.' }),
    L('Do not trust a mobile client to enforce policy', 'Code on a phone can be inspected, changed, or run in a modified environment. Do not store long-lived API secrets in the app or put passwords in a URL. The server must make authorization decisions. Integrity attestation can add a signal for sensitive actions, but it does not replace server checks or secure transport.', 'A banking app may hide a button on a modified phone, but the bank must still verify every transfer on its server.', `// Use an authenticated request body over TLS.
POST /login
Content-Type: application/json

{"username":"asha","password":"(sent in request body)"}

// The server verifies the user and authorizes each later action.`, 'v:Weak=client-only root check,secret embedded in app,password in URL|Stronger=server-side permission checks,short-lived credentials,attestation signal for sensitive actions', { before: `GET /login?user=asha&pass=...  // may leak into logs and history
if (isDeviceRooted()) allowTransfer()`, try: 'Attestation can be bypassed or unavailable. Use it as one risk signal, then gate sensitive actions on server-side policy.' }),
    L('Check memory boundaries in C', 'In C, every read and copy needs a known destination size. Unbounded input and copies can overwrite nearby memory. Prefer bounded reads, check return values and lengths, and use compiler and platform protections as extra layers.', 'A fixed-size label printer should reject a name that does not fit instead of writing into the next label.', `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[32];
    if (!fgets(name, sizeof name, stdin)) return 1;
    name[strcspn(name, "\\n")] = '\\0';
    printf("Hello, %s!\\n", name);
    return 0;
}`, 'f:Read with a destination limit>Check the read result>Keep the string bounded>Use safe formatting>Build with compiler protections', { before: `char name[32];
scanf("%s", name);
sprintf(message, "Hello, %s", name);`, try: 'Look for every input and copy operation in the function. A larger buffer alone does not prove the data is bounded.' }),
    L('Write a finding a developer can fix', 'A useful finding names the location, the condition that exposes it, the impact, and a clear repair. Include a small safe reproduction or regression test. Keep severity tied to reachable impact and explain any assumptions; do not paste secrets or attack another system to prove the point.', 'For a student portal, “IDOR” is less useful than: “GET /invoice/{id} returns another student’s invoice because the query checks only the invoice ID; scope the lookup to the signed-in student and add an ownership test.”', '', 'f:Location and data flow>Precondition>Impact in this application>Smallest safe fix>Regression check', { try: 'Practice: review a toy endpoint that loads an invoice by ID. Write a two-sentence finding and a test that confirms one student cannot read another student’s invoice.' }),
  ],
}
