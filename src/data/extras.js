import cti from './cti-questions.json'

// Extra material for a course page: practice questions, easy word list and related courses.
// A question is [text, [options], indexOfRightOption, why]
export const PRACTICE = {
  cti,
  'llm-security': [
    ['What is the root cause of prompt injection?', ['Models are too small', 'The model cannot reliably tell instructions from data', 'Users type too fast'], 1, 'Both arrive as text.'],
    ['An attacker hides orders in a web page that your app reads later. This is', ['Direct injection', 'Indirect injection', 'Model extraction'], 1, 'The attacker never typed into your chat.'],
    ['What is the best fix for prompt injection?', ['A list of banned words', 'Keeping system instructions and user data in separate channels', 'A longer system prompt'], 1, 'A structural fix is stronger than a word filter.'],
    ['Which jailbreak pushes a little further over many turns?', ['Crescendo', 'Many shot', 'GCG suffix'], 0, 'Crescendo grows slowly.'],
    ['What should happen before a filter checks text?', ['Delete the logs', 'Normalise and decode the text', 'Turn off the model'], 1, 'Then hidden letters cannot slip past.'],
    ['"Was this one person in the training data?" is', ['Membership inference', 'Property inference', 'Model extraction'], 0, 'Membership is about one record.'],
    ['Endless costly requests that drain your budget are called', ['Denial of wallet', 'Spoofing', 'Typosquatting'], 0, 'Use rate limits and spending caps.'],
    ['The app puts the model answer into a web page without checking. Which risk?', ['LLM01 Prompt Injection', 'LLM05 Improper Output Handling', 'LLM10 Unbounded Consumption'], 1, 'LLM05 is the output side.'],
    ['An AI agent can send money although its job is only to answer questions. Which risk?', ['LLM06 Excessive Agency', 'LLM09 Misinformation', 'LLM07 System Prompt Leakage'], 0, 'It has more power than it needs.'],
    ['Which part of the NIST AI RMF says who is accountable?', ['Map', 'Measure', 'Govern'], 2, 'Govern wraps around the other three.'],
    ['In STRIDE, poisoning a search store is', ['Tampering', 'Repudiation', 'Spoofing'], 0, 'Tampering means changing data.'],
    ['A resume screening AI is usually which EU AI Act level?', ['Minimal', 'High', 'Unacceptable'], 1, 'Hiring affects lives, so checks are strict.'],
    ['What is a canary token?', ['A fake secret that raises an alarm when used', 'A very small model', 'A password manager'], 0, 'If it is used, someone is where they should not be.'],
    ['What is the first step of incident response here?', ['Notify the news', 'Contain the problem', 'Delete all evidence'], 1, 'Stop the damage, then preserve evidence.'],
    ['Which checks WHAT VALUES a tool call may use?', ['Schema validation', 'Allow list', 'Watermark'], 0, 'Allow list picks the tool. Schema checks the values.'],
    ['Why prefer safetensors to pickle files?', ['They are prettier', 'Pickle can run code when loaded', 'They are always smaller'], 1, 'Loading should never run unknown code.'],
    ['A trusted tool silently changes after you approved it. This is', ['A rug pull', 'A canary rollout', 'Drift testing'], 0, 'Pin by hash or signature.'],
    ['What catches failures you do not know about yet, using a small part of traffic?', ['Regression test', 'Canary release', 'Model card'], 1, 'Regression tests cover only known failures.'],
    ['Which is a binding law?', ['NIST AI RMF', 'ISO/IEC 42001', 'GDPR'], 2, 'The other two are voluntary.'],
    ['When may you test an attack on a system?', ['When it is public', 'Only with ownership or written permission', 'Whenever it is for learning'], 1, 'Permission always comes first.'],
  ],
  'claude-code': [
    ['What best describes Claude Code?', ['Only autocomplete', 'A coding helper that reads, edits and runs commands', 'A code hosting website'], 1, 'It acts on your project while you guide it.'],
    ['Which install way is recommended?', ['Native installer', 'sudo npm install', 'Copying files from a friend'], 0, 'It also updates itself.'],
    ['Does the free claude.ai plan include Claude Code?', ['Yes', 'No', 'Only on weekends'], 1, 'You need a paid plan, a Console account or a cloud provider.'],
    ['Which command only reports problems and changes nothing?', ['claude doctor', '/init', 'claude update'], 0, 'It is read only.'],
    ['An old ANTHROPIC_API_KEY is being used instead of your login. What do you do?', ['unset ANTHROPIC_API_KEY, then check /status', 'Reinstall the computer', 'Press Shift+Tab'], 0, 'The API key has higher priority than the subscription login.'],
    ['Which key changes the permission mode?', ['Ctrl+D', 'Shift+Tab', 'F1'], 1, 'Shift+Tab cycles modes.'],
    ['Which mode makes no changes to your source code?', ['Plan', 'Accept edits', 'Auto'], 0, 'Plan mode reads and plans.'],
    ['What does /init create?', ['A new git branch', 'CLAUDE.md', 'A password'], 1, 'It is the project memory file.'],
    ['How do you continue your last session?', ['claude -c', 'claude -p', 'claude --version'], 0, '-c means continue. -p prints one answer.'],
    ['Which Windows choice supports the sandbox?', ['WSL 2', 'WSL 1', 'Native Windows'], 0, 'Only WSL 2 of these three.'],
    ['When should you trust a folder?', ['Always', 'Only for code you would be willing to run', 'Never'], 1, 'A project can carry hooks and tool settings.'],
    ['Which is the better prompt?', ['fix it', 'Login shows a blank page after a wrong password. Write a test, fix it, run tests.', 'code please'], 1, 'Say the problem, the steps and the check.'],
  ],
  terminal: [
    ['Which command shows your current folder?', ['pwd', 'cd', 'rm'], 0, 'pwd means print working directory.'],
    ['What does cd .. do?', ['Deletes a folder', 'Goes up one folder', 'Lists files'], 1, 'Two dots mean the parent.'],
    ['What does a pipe | do?', ['Sends output into the next command', 'Deletes output', 'Opens a browser'], 0, 'It joins commands.'],
    ['"command not found" often means', ['The screen is broken', 'The program is not in PATH', 'The file is too big'], 1, 'Try a new terminal and check PATH.'],
  ],
  'net-basics': [
    ['What turns a website name into an IP address?', ['DNS', 'HTTP', 'RAM'], 0, 'DNS is the phone book of the internet.'],
    ['Which port is normally HTTPS?', ['22', '80', '443'], 2, '443 is the encrypted web.'],
    ['A good firewall rule is', ['Allow everything', 'Block by default and allow what is needed', 'Block only on Sundays'], 1, 'Least access is safest.'],
    ['Does a lock sign prove a website is honest?', ['Yes', 'No'], 1, 'It only means the connection is encrypted.'],
  ],
  soc: [
    ['What does a SIEM mainly do?', ['Collects logs and raises alerts', 'Designs websites', 'Charges the battery'], 0, 'It joins logs from many places.'],
    ['A false positive is', ['A real attack', 'A false alarm', 'A backup'], 1, 'The alert fired but nothing bad happened.'],
    ['Which alert comes first?', ['A password typo', 'A virus on a server', 'A new wallpaper'], 1, 'Highest risk first.'],
    ['After an incident you should', ['Forget it', 'Learn and improve the plan', 'Delete the logs'], 1, 'Every incident teaches something.'],
  ],
}

// Hard words made easy
export const WORDS = {
  'llm-security': [
    ['LLM', 'A model that reads and writes language'], ['System prompt', 'Hidden instructions from the app owner'], ['Token', 'A small piece of text'],
    ['Guardrail', 'A safety check around the model'], ['RAG', 'Search your documents, then answer using them'], ['Embedding', 'Text turned into numbers'],
    ['Agent', 'AI that takes steps and uses tools'], ['MCP', 'A standard plug for connecting tools to AI'], ['Exfiltration', 'Stealing data out'],
    ['Sandbox', 'A fenced area where code can do little harm'], ['SSRF', 'Tricking a server into visiting an address'], ['XSS', 'Running a script inside another person\'s web page'],
    ['Drift', 'Behaviour changing slowly over time'], ['AI-BOM', 'A list of all parts of an AI system'], ['CART', 'Automatic red team tests again and again'],
  ],
  cti: [
    ['CTI', 'Cyber Threat Intelligence'], ['IoC', 'A clue of an attack'], ['TTP', 'The attacker\'s way of working'], ['APT', 'A skilled, patient attacker'],
    ['OSINT', 'Public information'], ['HUMINT', 'Information from people'], ['TIP', 'A platform for threat intelligence'], ['SIEM', 'Collects logs and raises alerts'],
    ['EDR', 'Security tool on each computer'], ['SOC', 'The team that watches and responds'], ['ISAC', 'A sharing group for one industry'], ['STIX', 'A format for threat information'],
    ['TAXII', 'The way STIX is sent'], ['ACH', 'Test many explanations'], ['C2', 'The attacker\'s control server'], ['KPI', 'A number that shows success'],
  ],
  'claude-code': [
    ['CLI', 'A program you use by typing'], ['Terminal', 'The window where you type commands'], ['Repository', 'A project folder tracked by git'], ['MCP', 'A standard plug for connecting tools'],
    ['Hook', 'A command that runs automatically at a set moment'], ['Skill', 'Saved instructions for a kind of task'], ['Subagent', 'A helper agent for part of the work'], ['Sandbox', 'A fenced area for running commands'],
    ['API key', 'A secret password for programs'], ['CI/CD', 'Automatic test and release steps'],
  ],
}

export const RELATED = {
  'llm-security': ['ai-basics', 'genai', 'agents', 'security', 'cti', 'soc'],
  cti: ['net-basics', 'security', 'soc', 'llm-security', 'python'],
  'claude-code': ['terminal', 'git', 'agents', 'llm-security', 'devops'],
  terminal: ['claude-code', 'git', 'devops'],
  'net-basics': ['security', 'soc', 'cti'],
  soc: ['cti', 'net-basics', 'security'],
  security: ['net-basics', 'soc', 'cti', 'llm-security'],
  agents: ['llm-security', 'claude-code', 'genai'],
  genai: ['llm-security', 'agents', 'ai-basics'],
  git: ['terminal', 'claude-code', 'devops'],
  excel: ['sql', 'powerbi', 'stats'],
  powerbi: ['excel', 'sql', 'dataviz'],
  warehouse: ['sql', 'etl', 'bigdata'],
  etl: ['python', 'warehouse', 'bigdata'],
  bigdata: ['etl', 'warehouse', 'aws'],
  'deep-learning': ['ml', 'mlops', 'genai'],
  mlops: ['ml', 'devops', 'aws'],
  'system-design': ['node', 'sql', 'aws'],
  testing: ['javascript', 'python', 'devops'],
  mobile: ['javascript', 'react', 'uiux'],
}
