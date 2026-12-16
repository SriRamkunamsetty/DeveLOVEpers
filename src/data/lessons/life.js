import { L } from './make.js'

export default {
git: [
L('What is Git?', 'Git saves snapshots of your project. You can go back to any old version.', 'Saving your game at checkpoints.', `git init`, 'f:Write code>Save a snapshot>Change code>Save again>Go back anytime'),
L('Add and commit', 'First add the files you want, then commit them with a short message.', 'Put items in a box, then seal and label it.', `git add index.html
git commit -m "Add home page"`, 'f:Working folder>git add: staging area>git commit: saved history'),
L('Branches', 'A branch is a separate line of work. The main code stays safe.', 'Rough notebook for trying, fair notebook for final.', `git branch login-page
git switch login-page`, 'r:main(login_page,dark_mode,bug_fix)'),
L('Merge and conflicts', 'Merge joins a branch back. A conflict means two people changed the same line. You choose the right one.', 'Two friends editing the same sentence.', `git switch main
git merge login-page`, 'f:Switch to main>Merge the branch>Conflict? Pick the right lines>Commit'),
L('GitHub and pull requests', 'GitHub keeps your code online. A pull request asks others to check your change before merging.', 'Showing homework to the teacher before final submit.', `git push -u origin login-page`, 'f:Push branch>Open pull request>Friends review>Fix comments>Merge'),
L('Project: first open-source PR', 'Fork a project, fix something small and send a pull request.', 'Helping to paint one wall of a community hall.', `git clone https://github.com/you/project.git
git switch -c fix-typo
git commit -am "Fix typo in README"
git push -u origin fix-typo`, 'f:Fork>Clone>Branch>Fix>Push>Open PR'),
],
aws: [
L('What is the cloud?', 'The cloud means renting computers over the internet and paying for what you use.', 'Using electricity instead of owning a power plant.', ``, 'v:Own server=buy machine,you repair it,fixed size|Cloud=rent it,provider repairs,grow anytime'),
L('IAM: who can do what', 'IAM controls users and permissions. Give only the access that is needed.', 'Different keys for staff room, lab and library.', ``, 'r:Account(Admin,Developer(Deploy,Read_logs),Student(Read_only))'),
L('EC2: a computer online', 'EC2 is a virtual computer you control. Stop it when not in use to save money.', 'Renting a room for as long as you need.', `ssh -i mykey.pem ubuntu@your-server-ip`, 'f:Choose an image>Choose a size>Launch>Connect>Run your app'),
L('S3: file storage', 'S3 keeps files as objects inside buckets.', 'A huge online cupboard.', `aws s3 cp photo.jpg s3://my-bucket/photo.jpg`, 'r:my_bucket(photos,videos,backups)'),
L('Serverless', 'With Lambda you write a function and AWS runs it only when needed.', 'A tap: water flows only when opened.', `export const handler = async () => ({
  statusCode: 200,
  body: "Hello from Lambda",
});`, 'f:Request arrives>AWS starts the function>It replies>It sleeps again'),
L('Project: deploy an app', 'Put the website files in storage, the API in functions, and data in a database.', 'Opening a shop: front counter, kitchen, store room.', ``, 'f:User>CDN and S3 show the site>API Gateway>Lambda>Database'),
],
devops: [
L('What is DevOps?', 'DevOps is building and running software as one team, with automation.', 'Cook and server working together so food arrives fast.', ``, 'o:Plan>Code>Build>Test>Release>Monitor'),
L('Linux basics', 'Most servers use Linux. You type commands to move around.', 'Talking to the computer by text.', `pwd        # where am I
ls         # show files
cd project # go inside`, 'r:/(home(sri(project)),etc,var)'),
L('Docker images', 'An image packs your app with everything it needs, so it runs the same everywhere.', 'A tiffin box with food and spoon packed together.', `FROM node:22-alpine
COPY . /app
WORKDIR /app
RUN npm install
CMD ["node", "app.js"]`, 'l:Your code|Libraries|Node.js|Small Linux'),
L('Containers', 'A container is a running copy of an image. You can start many.', 'Image is the recipe, container is the cooked dish.', `docker build -t my-app .
docker run -p 3000:3000 my-app`, 'f:Dockerfile>docker build makes image>docker run starts container'),
L('Compose', 'Compose starts many containers together with one file.', 'One switch turns on lights, fan and TV.', `services:
  web:
    build: .
    ports: ["3000:3000"]
  db:
    image: mongo:8`, 'r:compose_up(web,database,cache)'),
L('Project: auto deploy', 'CI/CD tests and ships your code every time you push.', 'A factory line that checks each item before packing.', `on: push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test`, 'f:git push>Run tests>Build image>Deploy>Watch logs'),
],
security: [
L('Common threats', 'Attackers try to steal data or money, often by tricking people.', 'A stranger asking for your house key with a story.', ``, 'r:Threats(Phishing,Weak_passwords,Malware,Old_software)'),
L('Passwords and MFA', 'Use a long, different password for each site. MFA adds a second check.', 'A locker with a key and a code.', ``, 'f:Enter password>Get a code on phone>Enter code>You are in'),
L('HTTPS', 'HTTPS locks the data while it travels, so others cannot read it.', 'A sealed envelope instead of a postcard.', ``, 'v:HTTP=open postcard,anyone can read|HTTPS=sealed envelope,only receiver reads'),
L('Stopping injection', 'Never join user text directly into a database query. Use placeholders.', 'A form where writing stays inside the box.', `# unsafe
query = "SELECT * FROM users WHERE name = '" + name + "'"
# safe
cursor.execute("SELECT * FROM users WHERE name = ?", (name,))`, 'f:User types text>Placeholder keeps it as data>Database never runs it as a command'),
L('Safe habits', 'Update software, check links before clicking, and back up your files.', 'Washing hands to stay healthy.', ``, 'o:Update>Check links>Back up>Review access'),
L('Project: security checklist', 'Check your own accounts and apps against a list and fix weak points.', 'A safety check before a long bike ride.', ``, 'f:List your accounts>Turn on MFA>Change weak passwords>Update apps>Back up'),
],
uiux: [
L('What is UI and UX?', 'UI is how it looks. UX is how it feels to use.', 'A chair can look good (UI) and be comfortable (UX).', ``, 'v:UI=colours,buttons,fonts|UX=easy steps,no confusion,fast'),
L('User research', 'Talk to real users and watch what they struggle with.', 'Ask what food guests like before cooking.', ``, 'f:Meet users>Ask simple questions>Watch them work>Note the problems'),
L('Wireframes', 'A wireframe is a rough sketch showing where things go.', 'A house plan before building.', ``, 'l:Screen|Header with menu|Cards in the middle|Button at the bottom'),
L('Type and colour', 'Use few fonts, clear sizes and strong contrast.', 'A readable signboard on a highway.', `<h1 style="color:#0b2a7a">Big clear title</h1>
<p style="font-size:18px">Readable text with good contrast.</p>
<p style="color:#ddd">This pale text is hard to read.</p>`, 'v:Good=dark on light,big enough,two fonts|Bad=pale text,tiny size,many fonts', {run:'html', try:'Fix the pale paragraph.'}),
L('Prototype and test', 'Make a clickable model and let people try it before you build.', 'A practice match before the final.', ``, 'o:Design>Prototype>Test with 5 people>Improve'),
L('Project: redesign an app', 'Pick an app you dislike. List problems, sketch a better screen and test it.', 'Rearranging a messy room.', ``, 'f:Pick an app>List problems>Sketch>Prototype>Test>Explain your choices'),
],
hackathon: [
L('Read the problem', 'Find who has the problem, what they need and how you will be judged.', 'Reading the exam question twice.', ``, 'f:Who is the user?>What hurts them?>How is it judged?>What is the deadline?'),
L('Choose a small scope', 'Build one main feature that fully works before adding more.', 'One good dish is better than ten half cooked.', ``, 'v:Must have=one core flow,working demo|Later=extra pages,fancy features'),
L('Team roles', 'Decide who does design, frontend, backend and pitch.', 'A cricket team: everyone has a position.', ``, 'r:Team(Design,Frontend,Backend,Pitch)'),
L('Build the demo', 'Get it working early, then polish. Keep a backup video.', 'Rehearsal before the stage show.', ``, 'f:Plan>Simple version>Connect parts>Polish>Record backup video'),
L('Pitch', 'Tell the problem, show the solution live, then say what is next.', 'Telling a short story with a clear ending.', ``, 'f:Problem (20 sec)>Solution>Live demo>Impact>Next steps'),
L('Project: mock hackathon', 'Take any campus problem and give yourself 6 hours to solve it.', 'A practice test with a timer.', ``, 'g:Plan=1,Build=3,Test=1,Pitch=1'),
],
'open-source': [
L('What is open source?', 'Software whose code anyone can read, use and improve.', 'A community garden everyone helps.', ``, 'o:Someone shares code>Others use it>They fix and improve>Everyone benefits'),
L('Choose a project', 'Pick a language you know and a project that replies to new people.', 'Joining a club that welcomes freshers.', ``, 'v:Good sign=recent replies,clear guide,beginner labels|Warning=no activity,no guide,rude replies'),
L('Read the code', 'Start from the README, run the project, then follow one feature.', 'Explore one street before the whole city.', ``, 'f:Read README>Run it>Find one feature>Trace its files'),
L('Good first issues', 'Look for small tasks marked for beginners and ask before starting.', 'Starting with easy sums.', `"Hi, I would like to work on this.
 My plan is to update the date check and add a test.
 Is that okay?"`, 'f:Find an issue>Ask to take it>Do the work>Open a PR>Reply to review'),
L('GSoC proposal', 'Explain the problem, your plan week by week, and why you can do it.', 'A trip plan shared with parents.', ``, 'r:Proposal(Problem,Plan_by_week,Your_work_so_far,Backup_plan)'),
L('Project: draft proposal', 'Write one page for a real idea from a project you use, then ask a mentor to review.', 'Show a rough copy before the final.', ``, 'o:Write>Share early>Get feedback>Rewrite'),
],
interview: [
L('What is ATS?', 'Companies use software to read resumes first. Simple layouts and matching keywords help.', 'A first filter, like a sieve.', ``, 'f:You apply>Software reads the resume>Matches keywords>A person reads it'),
L('Strong bullet points', 'Start with an action word, say what you did and give the result.', 'Not "I played", but "I scored 50 runs".', `Weak:   "Worked on a website"
Strong: "Built a React website with 6 pages
         for the college tech fest"`, 'f:Action word>What you built>Tools used>Result'),
L('LinkedIn', 'Use a clear photo, a simple headline and share what you build.', 'Your online visiting card.', ``, 'r:Profile(Headline,About,Projects,Skills,Posts)'),
L('HR round', 'Answer with a short story: situation, task, action, result.', 'Telling a friend what happened, in order.', ``, 'f:Situation>Task>Action>Result'),
L('Technical round', 'Speak your thinking. Start with a simple answer, then improve it.', 'Show your steps in a maths exam.', ``, 'f:Understand the question>Give examples>Simple solution>Improve>Test it'),
L('Project: mock interview', 'Practise with a friend, record it and note what to improve.', 'Net practice before the match.', ``, 'o:Practise>Record>Review>Improve'),
],
}
