// Job roles. Each step is [courseId, why you learn it at this point]. Order matters.
const interview = ['interview', 'Turn your skills into a resume and calm interview answers']

export const ROLE_GROUPS = ['Build apps', 'Work with data', 'AI and ML', 'Security', 'Cloud', 'Design']

export const ROLES = [
  { id: 'full-stack-developer', title: 'Full Stack Developer', group: 'Build apps',
    what: 'Builds both the screen that users see and the server behind it.',
    steps: [['html-css', 'Make your first web pages'], ['javascript', 'Make pages react to people'], ['git', 'Save your work and share it'], ['react', 'Build modern screens'], ['node', 'Build the server and APIs'], ['sql', 'Store and ask for data'], ['testing', 'Catch bugs before users do'], ['system-design', 'Plan the bigger picture'], ['devops', 'Pack and ship your app'], ['aws', 'Run it on the cloud'], interview] },
  { id: 'frontend-developer', title: 'Frontend Developer', group: 'Build apps',
    what: 'Builds the part of a website that people see and touch.',
    steps: [['html-css', 'The base of every page'], ['javascript', 'Add behaviour'], ['git', 'Keep versions of your code'], ['uiux', 'Make screens easy to use'], ['react', 'Build apps from components'], ['testing', 'Check that screens work'], interview] },
  { id: 'backend-developer', title: 'Backend Developer', group: 'Build apps',
    what: 'Builds the server, database and APIs that power an app.',
    steps: [['javascript', 'Your server language'], ['terminal', 'Work from the command line'], ['git', 'Manage your code'], ['node', 'Build APIs'], ['sql', 'Work with databases'], ['security', 'Protect your server'], ['system-design', 'Handle many users'], ['devops', 'Ship in containers'], ['aws', 'Host on the cloud'], interview] },
  { id: 'software-engineer', title: 'Software Engineer (SDE)', group: 'Build apps',
    what: 'Solves problems with code. The usual role in campus placements.',
    steps: [['c-prog', 'Understand memory and logic'], ['python', 'Write solutions quickly'], ['java', 'Learn object oriented design'], ['git', 'Work in a team'], ['dsa', 'The heart of coding interviews'], ['sql', 'Asked in most interviews'], ['system-design', 'Think about big apps'], ['open-source', 'Build a public profile with real work'], interview] },
  { id: 'mobile-app-developer', title: 'Mobile App Developer', group: 'Build apps',
    what: 'Builds apps for Android and iPhone.',
    steps: [['javascript', 'The language you will use'], ['git', 'Keep your work safe'], ['react', 'Learn components first'], ['mobile', 'Build phone apps'], ['uiux', 'Design for small screens'], ['node', 'Give your app a server'], ['testing', 'Test before release'], interview] },
  { id: 'qa-engineer', title: 'QA / Test Engineer', group: 'Build apps',
    what: 'Finds problems before users do and automates the checks.',
    steps: [['html-css', 'Know what you are testing'], ['javascript', 'Needed for web automation'], ['git', 'Work with developers'], ['testing', 'The core of the job'], ['sql', 'Check the data'], ['python', 'Write automation scripts'], ['devops', 'Run tests in pipelines'], interview] },

  { id: 'data-analyst', title: 'Data Analyst', group: 'Work with data',
    what: 'Answers business questions with data, charts and dashboards.',
    steps: [['excel', 'Start with spreadsheets'], ['sql', 'Get data from databases'], ['stats', 'Read numbers correctly'], ['powerbi', 'Build dashboards'], ['python', 'Automate the work'], ['python-data', 'Clean and study big files'], ['dataviz', 'Tell the story clearly'], interview] },
  { id: 'data-engineer', title: 'Data Engineer', group: 'Work with data',
    what: 'Builds the pipelines that bring clean data to everyone.',
    steps: [['terminal', 'Work on servers'], ['git', 'Manage pipeline code'], ['python', 'The main pipeline language'], ['sql', 'The most used skill'], ['warehouse', 'Design tables for analysis'], ['etl', 'Move and clean data'], ['bigdata', 'Handle very large data'], ['devops', 'Ship pipelines in containers'], ['aws', 'Use cloud storage and compute'], interview] },
  { id: 'data-scientist', title: 'Data Scientist', group: 'Work with data',
    what: 'Uses statistics and machine learning to predict and explain.',
    steps: [['python', 'Your main tool'], ['stats', 'The math behind the answers'], ['sql', 'Collect the data'], ['python-data', 'Clean and explore'], ['dataviz', 'Show what you found'], ['ml', 'Train prediction models'], ['deep-learning', 'Work with images and text'], interview] },

  { id: 'ai-engineer', title: 'AI Engineer', group: 'AI and ML',
    what: 'Builds apps on top of language models: chatbots, search and agents.',
    steps: [['python', 'The language of AI'], ['git', 'Manage your projects'], ['ai-basics', 'What models can and cannot do'], ['genai', 'Prompts, embeddings and RAG'], ['agents', 'Models that use tools'], ['claude-code', 'Code faster with an AI helper'], ['llm-security', 'Keep your AI app safe'], ['mlops', 'Run it in real use'], ['aws', 'Deploy on the cloud'], interview] },
  { id: 'ml-engineer', title: 'Machine Learning Engineer', group: 'AI and ML',
    what: 'Trains models and runs them reliably for real users.',
    steps: [['python', 'Your main language'], ['stats', 'Understand model results'], ['git', 'Version your work'], ['ml', 'Classic machine learning'], ['deep-learning', 'Neural networks'], ['devops', 'Containers and pipelines'], ['mlops', 'Ship and monitor models'], ['aws', 'Train and serve on the cloud'], ['system-design', 'Design the whole service'], interview] },

  { id: 'cybersecurity-engineer', title: 'Cybersecurity Engineer', group: 'Security',
    what: 'Designs and builds defences for systems and networks.',
    steps: [['terminal', 'Command line first'], ['net-basics', 'How computers talk'], ['security', 'Common attacks and defences'], ['python', 'Automate security checks'], ['git', 'Manage your scripts'], ['cti', 'Know the attackers'], ['soc', 'Respond to incidents'], ['aws', 'Secure cloud access'], ['llm-security', 'Defend AI systems'], interview] },
  { id: 'soc-analyst', title: 'SOC Analyst', group: 'Security',
    what: 'Watches alerts and responds to attacks. A common first security job.',
    steps: [['net-basics', 'Read network logs'], ['terminal', 'Investigate machines'], ['security', 'Recognise attacks'], ['soc', 'Triage and respond'], ['cti', 'Add attacker knowledge'], ['python', 'Save time with scripts'], interview] },
  { id: 'ai-security-engineer', title: 'AI Security Engineer', group: 'Security',
    what: 'Protects language model apps and AI agents from misuse.',
    steps: [['python', 'Build and test'], ['net-basics', 'Network base'], ['security', 'Security base'], ['ai-basics', 'How models behave'], ['genai', 'How AI apps are built'], ['agents', 'Where agents can go wrong'], ['llm-security', 'Attacks, defences and law'], ['cti', 'Study threats'], interview] },

  { id: 'cloud-engineer', title: 'Cloud Engineer', group: 'Cloud',
    what: 'Sets up and looks after apps and data on the cloud.',
    steps: [['terminal', 'You will use it daily'], ['net-basics', 'Cloud is networking'], ['git', 'Keep setup files safe'], ['aws', 'Core cloud services'], ['security', 'Access and protection'], ['devops', 'Containers and automation'], ['system-design', 'Design for failure'], interview] },
  { id: 'devops-engineer', title: 'DevOps Engineer', group: 'Cloud',
    what: 'Helps teams release software quickly and safely.',
    steps: [['terminal', 'The main workplace'], ['git', 'Everything starts with a commit'], ['net-basics', 'Ports, DNS and firewalls'], ['python', 'Write helper scripts'], ['devops', 'Containers and CI/CD'], ['aws', 'Deploy to the cloud'], ['system-design', 'Scale the system'], ['soc', 'Handle incidents'], interview] },

  { id: 'ui-ux-designer', title: 'UI/UX Designer', group: 'Design',
    what: 'Designs screens that people understand and enjoy.',
    steps: [['uiux', 'Research and design basics'], ['dataviz', 'Show information clearly'], ['html-css', 'Know what can be built'], ['hackathon', 'Practise on real problems'], interview] },
]
