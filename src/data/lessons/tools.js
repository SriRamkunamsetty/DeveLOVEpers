import { L } from './make.js'

export default {
'claude-code': [
L('What is Claude Code?', 'Claude Code is an AI coding helper that does work, not only suggestions. It reads your project, changes many files, runs commands and uses your developer tools. You can stop it, guide it, approve it or undo (rewind).', 'Not a spell checker. A junior teammate who does the task while you watch.', `claude "write tests for the auth module, run them, and fix any failures"

tail -200 app.log | claude -p "explain any errors you see"

git diff main --name-only | claude -p "review these changed files for security issues"`, 'o:You give a task>It reads the code>It edits files>It runs commands>You check and guide', {try:'You can use it for chores, bug fixes, new features, git work, connecting tools (MCP) and scheduled jobs.'}),
L('Where you can use it', 'The same engine works in many places. Your CLAUDE.md notes, settings and MCP tools come with you.', 'One friend you can call on phone, meet at home or message.', ``, 't:Place,Good for/Terminal,full power and scripts/VS Code or Cursor,see changes inside the editor/JetBrains,needs the command line tool too/Desktop app,a window app on a paid plan/Web and mobile,work in the cloud from anywhere/CI and chat,GitHub Actions and GitLab and Slack;1:Start here;2:For editor users;3:For IntelliJ style tools;4:No terminal needed;5:At claude.ai/code;6:For teams and automation', {try:'Remote Control continues your computer session from your phone. Channels send events from Telegram, Discord and others into a session.'}),
L('Before you install', 'You need a recent computer, 4 GB or more memory, internet, a terminal, and a Pro, Max, Team, Enterprise or Console account (or a cloud provider). The free claude.ai plan does not include Claude Code.', 'Checking you have a ticket and ID before a train journey.', ``, 't:System,Lowest version/macOS,13/Windows,10 (1809) or Server 2019/Ubuntu,20.04/Debian,10/Alpine,3.19;1:Apple computers;2:PowerShell or CMD;3:Popular Linux;4:Also works;5:Small Linux', {try:'Git is optional but very useful.'}),
L('Install it', 'The native installer is the recommended way. It updates itself and does not need Node.js. Copy the line for your system, run it, then open a NEW terminal.', 'Installing an app from the official store.', `# macOS, Linux or WSL
curl -fsSL https://claude.ai/install.sh | bash

# Windows PowerShell
irm https://claude.ai/install.ps1 | iex

# Windows CMD
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd

# then, in a new terminal
claude --version`, 'f:Open a terminal>Paste the install line>Wait until it finishes>Open a new terminal>Run claude --version', {try:'Run these commands only on your own computer. Versions change, so check code.claude.com/docs if something is different.'}),
L('Other ways to install', 'You can also use a package manager. Most of these do not update by themselves. For npm, never use sudo. Your course slides ask for Node 22 or newer; the official page today says 18 or newer, so 22 is a safe choice.', 'Buying the same soap from a different shop.', `brew install --cask claude-code          # macOS, stable (about a week behind)
brew install --cask claude-code@latest   # newest
winget install Anthropic.ClaudeCode      # Windows
npm install -g @anthropic-ai/claude-code@latest

# Debian, Ubuntu, Fedora and Alpine also have
# official apt, dnf and apk repositories (see the docs)`, 't:Way,Updates by itself?/Native installer,yes/Homebrew,no/WinGet,no/apt dnf apk,no and use system upgrade/npm,yes if the folder is writable;1:Best choice;2:Run brew upgrade;3:Run winget upgrade;4:Comes with system updates;5:Never use sudo'),
L('Windows, WSL and health check', 'On Windows you can run it directly (no sandbox) or inside WSL 2 (sandbox works). WSL 1 has no sandbox. A sandbox is a fenced area that limits what commands can touch. Git for Windows is optional; without it PowerShell is used.', 'A play area with a fence against an open ground.', `claude doctor   # in the terminal: only reports, changes nothing
/doctor         # inside a session: can suggest fixes (also /checkup)`, 'v:Native Windows=easy to start,no sandbox|WSL 2=Linux inside Windows,sandbox works|WSL 1=older,no sandbox'),
L('Log in', 'Run claude inside a project. A browser opens. Approve, and paste the code if asked. Press c to copy the link if the browser does not open. /login and /logout switch accounts.', 'Signing in to email for the first time.', `claude                 # first run opens the browser
/status                # which account and key is in use
unset ANTHROPIC_API_KEY   # remove an old key that overrides your login
claude auth status --text`, 't:Order,What wins first/1,cloud provider settings/2,ANTHROPIC_AUTH_TOKEN/3,ANTHROPIC_API_KEY/4,apiKeyHelper script/5,CLAUDE_CODE_OAUTH_TOKEN/6,saved profile or federation/7,your subscription login;3:An old API key here can surprise you;7:The normal login is last', {try:'For CI jobs, claude setup-token makes a one year token. Keep it secret, never put it in your code.'}),
L('Your first session', 'Go to your project folder and type claude. It asks if you trust the folder. Say yes only for code you would run yourself, because a project can contain hooks and tool settings. Then ask it questions.', 'Letting a helper into your house only if you know the house.', `cd my-project
claude

> what does this project do?
> what technologies does it use?
> where is the main entry point?
> explain the folder structure`, 'f:Open the project folder>Type claude>Read the trust question>Ask about the project>Ask for a small change>Approve it', {try:'Commands inside: /help shows help, /resume opens old sessions, /clear starts fresh, /exit leaves.'}),
L('Permission modes', 'A mode decides how much Claude may do without asking. Press Shift+Tab to change the mode. /effort changes how hard it thinks.', 'Learning to drive: with a teacher holding the brake, or on your own.', ``, 't:Mode,What happens/Auto,works on its own while a checker blocks risky actions/Manual,asks before it acts/Accept edits,edits files and simple file commands without asking/Plan,reads and plans but does not edit your code;1:Newer default;2:Safest to learn with;3:Faster coding;4:Good before big changes'),
L('Talk to it well', 'Give a clear job, like you would to a teammate. Say which file, what is wrong and how to check success. Use numbered steps for big work. Ask it to explore first, then plan, then code.', '"Make food" is unclear. "Make lemon rice for four by 1 pm" is clear.', `Weak:   fix the login bug

Better: Users see a blank page after a wrong password.
        1. Read src/auth
        2. Write a test that shows the bug
        3. Fix it and run the tests`, 'f:Explore the code>Make a plan>Write the change>Run the tests>Review and commit', {try:'Git by talking: "what files did I change?" or "commit with a clear message".'}),
L('Keys and commands to remember', 'These keys save time. You can type the next message while it works; it waits in a queue.', 'Shortcut keys, like Ctrl+C and Ctrl+V.', `Enter a new line:  \\ then Enter,  or Ctrl+J,  or Shift+Enter
/terminal-setup    sets up Shift+Enter in some terminals`, 't:Key,What it does/Esc,stop the current work/Esc Esc,clear input or rewind/Ctrl+C,interrupt/Ctrl+D twice,leave/Shift+Tab,change mode/Ctrl+O,see the full transcript/Ctrl+R,search history/Ctrl+G,open your editor/slash,commands/exclamation mark,run a shell command/at sign,mention a file/question mark,show help;1:Stop;2:Undo with /rewind too;3:Break;4:Exit;5:Modes;6:Details;7:Old messages;8:Long prompts;9:Type /;10:Type !;11:Type @;12:Type ?'),
L('CLAUDE.md: project memory', '/init reads your project and writes CLAUDE.md, a note file Claude reads every time. /memory lets you check it. Treat the first version as a draft and improve it. It can also read AGENTS.md, and /import brings setups from some other tools.', 'A welcome note for a new team member.', `# CLAUDE.md
- This is a React app. Run it with: npm run dev
- Run tests with: npm test
- Use 2 spaces for indentation
- Never commit the .env file`, 'f:Run /init>Read the file>Fix wrong lines>Add your rules>Claude follows them next time'),
L('Update, settings and remove', 'Native installs update in the background and use the new version next time. "stable" is a little older and calmer. Removing settings folders also deletes your history, so think first.', 'Choosing phone updates: at once, or after others have tried.', `claude update

// ~/.claude/settings.json
{ "autoUpdatesChannel": "stable", "minimumVersion": "2.1.323" }

# remove a native install (macOS, Linux, WSL)
rm -f ~/.local/bin/claude
rm -rf ~/.local/share/claude`, 'v:DISABLE_AUTOUPDATER=stops background checks,manual update still works|DISABLE_UPDATES=stops every update,used by companies', {try:'Chat history is kept in ~/.claude/projects/ for 30 days by default (cleanupPeriodDays).'}),
L('Fix common errors', 'Read the message slowly. Most install errors have a simple cause.', 'A car warning light tells you where to look.', ``, 't:You see,Reason and fix/command not found,PATH is missing: open a new terminal/syntax error near < or 403,got a web page instead of the script: try another install way/Killed,too little memory/TLS or certificate error,update your certificates/irm is not recognized,you are in CMD: use PowerShell/needs Git or PowerShell,install one of them/App unavailable in region,country not supported/OAuth error or 403,log in again with the login command;1:Most common;2:Network or blocking;3:Close apps or add RAM;4:Common on office networks;5:Wrong shell;6:Windows only;7:Check the country list;8:Login problem'),
L('Practice lab', 'Do this once in a throwaway folder that has nothing important. It covers everything above.', 'A test drive on an empty ground.', `claude --version
claude doctor
git init practice && cd practice
claude
# ask two questions, then /init and /memory
# ask it to make hello world, change mode with Shift+Tab
# try Esc Esc to rewind, then commit
# /status, /exit, then:
claude -c      # continue the last session
claude -r      # pick an older session
claude -p "say hi"   # one answer, then exit`, 'f:Install and check>Ask two questions>Run /init>Make hello world>Rewind and commit>Exit and continue', {try:'Good habits: commit often, read changes before approving, and give one clear task at a time.'}),
],
terminal: [
L('What is a terminal?', 'A terminal is a window where you type commands. The shell is the program that understands them (Bash, Zsh or PowerShell).', 'Talking to the computer by message instead of pointing.', ``, 'f:You type a command>Press Enter>The shell runs it>The answer appears'),
L('Moving around', 'pwd shows where you are. ls lists files. cd changes folder.', 'Walking between rooms and looking around.', `pwd          # where am I?
ls           # what is here?
cd projects  # go inside
cd ..        # go back one step`, 'r:home(projects(my-app,notes),photos)'),
L('Files and folders', 'You can create, copy, rename and delete from the keyboard. Deleting with rm does not use a recycle bin.', 'A paper shredder: check before you feed it.', `mkdir demo            # new folder
touch hello.txt       # new file
cp hello.txt copy.txt # copy
mv copy.txt old.txt   # rename
rm old.txt            # delete for ever`, 'f:Make a folder>Make a file>Copy it>Rename it>Delete with care'),
L('Programs and PATH', 'PATH is the list of folders where the shell looks for programs. "command not found" often means the folder is not in PATH, or you need a new terminal.', 'A shop keeper looks only on his own shelves.', `echo $PATH
which node
node --version`, 'f:You type a name>Shell searches each PATH folder>Found it: run>Not found: error'),
L('Pipes', 'A pipe | sends the output of one command into the next. You can chain small tools into a big one.', 'A factory line where each worker does one step.', `cat app.log | grep error | wc -l
# read the file, keep error lines, count them`, 'f:Read the log>Keep only error lines>Count them>See the number'),
L('Stay safe', 'Read a command before you paste it, especially from the internet. Be careful with sudo (admin power) and rm -rf (delete everything inside).', 'Reading a paper before signing it.', ``, 'v:Safe habit=read it first,know what each part does,try in a test folder|Risky habit=paste and pray,use sudo for everything,run unknown scripts'),
],
}
