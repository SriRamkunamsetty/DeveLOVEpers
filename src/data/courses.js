/* ─────────────────────────────────────────────────────────────
   DeveLOVEpers course catalog. This is the only file you need
   to edit to add courses. Copy one block, change the text, save.

   c(id, title, category, level, hours, summary, lessons, quiz)
   id       unique, lowercase letters, numbers and hyphens
   quiz     [question, [options], indexOfRightOption]  (optional)
   ───────────────────────────────────────────────────────────── */

import { LESSONS } from './lessons/index.js'

export const CATEGORIES = ['Web', 'AI', 'Security', 'Data', 'Programming', 'Cloud', 'Career']
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced']

const c = (id, title, category, level, hours, summary, lessons, quiz) => ({
  id, title, category, level, hours, summary, lessons,
  quiz: quiz ? { q: quiz[0], options: quiz[1], answer: quiz[2] } : null,
})

export const COURSES = [
  // Web
  c('html-css', 'HTML & CSS from Zero', 'Web', 'Beginner', 10,
    'Build your first pages and make them look right on every screen.',
    ['How the web works', 'Semantic HTML', 'The box model', 'Flexbox and Grid', 'Responsive design', 'Project: your profile page'],
    ['Which element best marks up the main navigation?', ['<div>', '<nav>', '<span>'], 1]),
  c('javascript', 'JavaScript Essentials', 'Web', 'Beginner', 18,
    'Make pages respond to people, from variables to async requests.',
    ['Values and variables', 'Functions and scope', 'Arrays and objects', 'The DOM', 'Promises and fetch', 'Project: to-do app'],
    ['What does typeof [] return?', ['"array"', '"object"', '"list"'], 1]),
  c('react', 'React by Building', 'Web', 'Intermediate', 20,
    'Components, state and routing, learned by shipping a real app.',
    ['Components and JSX', 'Props and state', 'Effects', 'Forms', 'Routing', 'Project: course tracker'],
    ['What should a list item have so React can track it?', ['A stable key', 'An inline style', 'A ref'], 0]),
  c('node', 'Node & Express APIs', 'Web', 'Intermediate', 16,
    'Design a REST API with authentication and a database.',
    ['Node runtime', 'Routing', 'Middleware', 'MongoDB models', 'JWT auth', 'Project: notes API'],
    ['Which status code means a resource was created?', ['200', '201', '404'], 1]),

  // AI
  c('ai-basics', 'AI for Everyone', 'AI', 'Beginner', 6,
    'What models can and cannot do, in plain language.',
    ['What is AI', 'Training and data', 'Language models', 'Prompting', 'Bias and safety', 'Project: a study helper'],
    ['A model states something false with confidence. This is called', ['overclocking', 'hallucination', 'compiling'], 1]),
  c('ml', 'Machine Learning Foundations', 'AI', 'Intermediate', 24,
    'Train, test and judge models with scikit-learn.',
    ['Regression', 'Classification', 'Train and test splits', 'Overfitting', 'Trees and forests', 'Project: price predictor'],
    ['A model great on training data but poor on new data is', ['underfitting', 'overfitting', 'normalised'], 1]),
  c('genai', 'Generative AI & RAG', 'AI', 'Intermediate', 14,
    'Ground a language model in your own documents.',
    ['Tokens', 'Embeddings', 'Vector search', 'Chunking', 'Evaluation', 'Project: ask-my-notes'],
    ['What does the R in RAG stand for?', ['Ranking', 'Retrieval', 'Reasoning'], 1]),
  c('agents', 'Agentic AI Systems', 'AI', 'Advanced', 18,
    'Agents that plan, call tools and check their own work.',
    ['The agent loop', 'Tool calling', 'Memory', 'Multi-agent patterns', 'Guardrails', 'Project: campus assistant'],
    ['What lets an agent act on the outside world?', ['Tools', 'Temperature', 'Fonts'], 0]),

  c('claude-code', 'Claude Code: Getting Started', 'AI', 'Beginner', 10,
    'Install an AI coding helper, run your first session and learn to guide it safely.', [], null),

  c('deep-learning', 'Deep Learning Basics', 'AI', 'Advanced', 14,
    'Neurons, layers and training, explained before the math.', [],
    ['Training a neural network mainly changes its', ['weights', 'file names', 'screen size'], 0]),
  c('mlops', 'MLOps: Ship Your Model', 'AI', 'Advanced', 12,
    'Track, version, serve and watch machine learning models.', [],
    ['Real data changing so accuracy falls is called', ['drift', 'caching', 'indexing'], 0]),

  // Security
  c('llm-security', 'LLM & AI Agent Security', 'Security', 'Advanced', 30,
    'How AI apps get attacked and how to defend them: OWASP Top 10, risk, law, agents and supply chain.', [], null),
  c('cti', 'Cyber Threat Intelligence', 'Security', 'Intermediate', 22,
    'Study attackers, turn raw clues into decisions, and practise 122 questions.', [], null),
  c('secure-code-review', 'Secure Code Review for Beginners', 'Security', 'Beginner', 20,
    'Learn to trace untrusted data, spot common software risks, and explain fixes with small, safe code examples.', [], null),
  c('net-basics', 'Networking for Security', 'Security', 'Beginner', 8,
    'IP addresses, ports, DNS, firewalls and logs: what to know before security.', [], null),
  c('soc', 'SOC & Incident Response', 'Security', 'Intermediate', 10,
    'Watch systems, sort alerts and respond calmly when something goes wrong.', [], null),

  // Data
  c('sql', 'SQL that Answers Questions', 'Data', 'Beginner', 12,
    'Query, join and summarise data with confidence.',
    ['SELECT and WHERE', 'Sorting', 'Joins', 'Grouping', 'Subqueries', 'Project: college records'],
    ['Which clause filters grouped rows?', ['WHERE', 'HAVING', 'ORDER BY'], 1]),
  c('python-data', 'Data Analysis with Python', 'Data', 'Intermediate', 16,
    'Clean messy data and find the story with pandas.',
    ['NumPy arrays', 'DataFrames', 'Cleaning', 'Grouping', 'Charts', 'Project: IPL season report'],
    ['Which pandas method removes missing values?', ['dropna()', 'strip()', 'pop()'], 0]),
  c('stats', 'Statistics for Data Science', 'Data', 'Beginner', 14,
    'Probability and inference without the fear.',
    ['Averages and spread', 'Probability', 'Distributions', 'Sampling', 'Hypothesis tests', 'Project: A/B test'],
    ['Which measure is least affected by outliers?', ['Mean', 'Median', 'Sum'], 1]),
  c('dataviz', 'Data Visualisation', 'Data', 'Intermediate', 9,
    'Charts that are honest and easy to read.',
    ['Choosing a chart', 'Colour', 'Labels', 'Dashboards', 'Storytelling', 'Project: one-page report'],
    ['Best chart for a trend over time?', ['Line', 'Pie', 'Radar'], 0]),

  c('excel', 'Excel for Data', 'Data', 'Beginner', 8,
    'Formulas, lookups, cleaning and pivot tables.', [],
    ['What does a formula start with?', ['=', '#', '@'], 0]),
  c('powerbi', 'Power BI Dashboards', 'Data', 'Intermediate', 10,
    'Turn raw files into dashboards people can explore.', [],
    ['What is the formula language of Power BI?', ['DAX', 'HTML', 'Bash'], 0]),
  c('warehouse', 'Data Warehousing & SQL Design', 'Data', 'Intermediate', 10,
    'Facts, dimensions, window functions and partitions.', [],
    ['A table that records events with numbers is a', ['fact table', 'dimension table', 'view only'], 0]),
  c('etl', 'Data Pipelines & ETL', 'Data', 'Intermediate', 14,
    'Move, clean, test and schedule data.', [],
    ['What does the T in ETL mean?', ['Transfer', 'Transform', 'Test'], 1]),
  c('bigdata', 'Big Data: Spark & Kafka', 'Data', 'Advanced', 14,
    'Share the work across many computers, in batches and streams.', [],
    ['Which tool is used to carry streams of events?', ['Kafka', 'Excel', 'Figma'], 0]),

  // Programming
  c('system-design', 'System Design Basics', 'Programming', 'Intermediate', 12,
    'Plan apps that stay fast when many people use them.', [],
    ['What shares requests among servers?', ['A load balancer', 'A compiler', 'A stylesheet'], 0]),
  c('testing', 'Software Testing', 'Programming', 'Beginner', 9,
    'Test cases, unit tests, automation and good bug reports.', [],
    ['Which tests should you have the most of?', ['Unit tests', 'End to end tests', 'None'], 0]),
  c('mobile', 'Mobile Apps with React Native', 'Programming', 'Intermediate', 14,
    'One codebase for Android and iPhone apps.', [],
    ['Which component shows words in React Native?', ['Text', 'p', 'span'], 0]),
  c('kotlin-android', 'Kotlin & Android App Development', 'Programming', 'Beginner', 52,
    'Learn Kotlin from zero, build Android apps with Compose, and create a portfolio project with local and remote data.', [],
    ['What does a ViewModel usually hold?', ['Screen state and logic', 'Only image files', 'An emulator'], 0]),
  c('flutter', 'Flutter & Dart App Development', 'Programming', 'Beginner', 50,
    'Learn Dart from zero, build Android and iOS screens with Flutter, and prepare a portfolio app for release.', [],
    ['What tells Flutter to rebuild after local state changes?', ['setState', 'Navigator.pop', 'Text'], 0]),
  c('terminal', 'Command Line Basics', 'Programming', 'Beginner', 5,
    'Move around your computer by typing. Needed for git and Claude Code.', [], null),
  c('c-prog', 'C Programming', 'Programming', 'Beginner', 20,
    'Memory, pointers and the ideas every language builds on.',
    ['Types and I/O', 'Control flow', 'Functions', 'Pointers', 'Structures', 'Project: contact manager'],
    ['What does & give you in C?', ['The address of a variable', 'Its square', 'Its type'], 0]),
  c('python', 'Python Kickstart', 'Programming', 'Beginner', 15,
    'Readable code and useful scripts in your first week.',
    ['Syntax', 'Collections', 'Functions', 'Files', 'Classes', 'Project: expense tracker'],
    ['Which of these cannot be changed after creation?', ['list', 'dict', 'tuple'], 2]),
  c('java', 'Object-Oriented Java', 'Programming', 'Intermediate', 22,
    'Classes, interfaces and collections for placements.',
    ['Classes and objects', 'Inheritance', 'Interfaces', 'Exceptions', 'Collections', 'Project: library system'],
    ['Which keyword inherits from a class?', ['implements', 'extends', 'imports'], 1]),
  c('dsa', 'Data Structures & Algorithms', 'Programming', 'Advanced', 40,
    'The patterns behind coding interviews, one at a time.',
    ['Complexity', 'Arrays and hashing', 'Stacks and queues', 'Trees', 'Graphs', 'Dynamic programming'],
    ['Binary search on a sorted array runs in', ['O(n)', 'O(log n)', 'O(n²)'], 1]),

  // Cloud
  c('git', 'Git & GitHub', 'Cloud', 'Beginner', 5,
    'Version your work and collaborate without losing anything.',
    ['Commits', 'Branches', 'Merging', 'Pull requests', 'Resolving conflicts', 'Project: first open-source PR'],
    ['Which command records staged changes?', ['git push', 'git commit', 'git clone'], 1]),
  c('aws', 'Cloud with AWS', 'Cloud', 'Intermediate', 17,
    'Host, store and scale on the cloud.',
    ['Cloud ideas', 'IAM', 'EC2', 'S3', 'Serverless', 'Project: deploy a full-stack app'],
    ['Which service stores files as objects?', ['S3', 'EC2', 'IAM'], 0]),
  c('aws-cloud', 'AWS Cloud Engineering', 'Cloud', 'Beginner', 55,
    'Learn cloud basics, then build and operate apps with EC2, S3, Lambda and other AWS services.', [],
    ['What runs code when an event arrives?', ['Lambda', 'S3', 'CloudFront'], 0]),
  c('gcp-cloud', 'Google Cloud Engineering', 'Cloud', 'Beginner', 55,
    'Start with cloud basics and build a portfolio app with Cloud Run, Cloud Storage and Cloud SQL.', [],
    ['Which service runs a web container?', ['BigQuery', 'Cloud Run', 'Cloud Storage'], 1]),
  c('azure-cloud', 'Azure Cloud Engineering', 'Cloud', 'Beginner', 55,
    'Learn Azure from the basics through app hosting, data, monitoring and infrastructure as code.', [],
    ['What holds blobs in Azure Storage?', ['A container', 'A SQL query', 'A virtual machine'], 0]),
  c('devops', 'Docker & DevOps', 'Cloud', 'Intermediate', 13,
    'Containers and pipelines that ship on every push.',
    ['Linux basics', 'Images', 'Containers', 'Compose', 'CI/CD', 'Project: auto-deploy pipeline'],
    ['A running instance of an image is a', ['container', 'volume', 'registry'], 0]),
  c('security', 'Cybersecurity Basics', 'Security', 'Beginner', 11,
    'Understand common attacks and how to defend against them.',
    ['Threats', 'Passwords and MFA', 'HTTPS', 'Injection defence', 'Safe habits', 'Project: security checklist'],
    ['The best defence against SQL injection is', ['Longer URLs', 'Parameterised queries', 'Hiding the form'], 1]),

  // Career
  c('uiux', 'UI/UX Design', 'Career', 'Beginner', 12,
    'Design screens people understand the first time.',
    ['User research', 'Wireframes', 'Type and colour', 'Prototyping', 'Usability tests', 'Project: redesign an app'],
    ['A rough, low-detail layout is a', ['wireframe', 'render', 'sprite'], 0]),
  c('hackathon', 'Hackathon Playbook', 'Career', 'Beginner', 4,
    'From problem statement to a demo that judges remember.',
    ['Reading the brief', 'Scoping', 'Team roles', 'Building the demo', 'Pitching', 'Project: mock hackathon'],
    ['What should you secure first?', ['One working core flow', 'A logo', 'Ten features'], 0]),
  c('open-source', 'Open Source & GSoC', 'Career', 'Intermediate', 8,
    'Find a project, earn trust and write a proposal.',
    ['Choosing an org', 'Reading a codebase', 'Good first issues', 'Communication', 'Proposals', 'Project: draft proposal'],
    ['Before starting on an issue you should', ['ask or comment on it', 'fork and stay silent', 'close it'], 0]),
  c('interview', 'Resume & Interviews', 'Career', 'Beginner', 6,
    'An ATS-friendly resume and calm interview answers.',
    ['ATS basics', 'Impact bullets', 'LinkedIn', 'HR round', 'Technical round', 'Project: mock interview'],
    ['A strong resume bullet starts with', ['an action verb', '"Responsible for"', 'an emoji'], 0]),
]

// Lesson notes live in ./lessons. A course without notes keeps its plain lesson names.
for (const course of COURSES) {
  const notes = LESSONS[course.id]
  if (notes) { course.notes = notes; course.lessons = notes.map((n) => n.title) }
}
