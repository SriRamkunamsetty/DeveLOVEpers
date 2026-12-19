import { L } from './make.js'

export default {
cti: [
L('Data, information, intelligence', 'Data is raw facts. Information is data put in order. Intelligence is information that someone studied, with context, to help make a decision. CTI means Cyber Threat Intelligence.', '"38" is data. "Temperature is 38" is information. "You have fever, see a doctor" is intelligence.', ``, 'f:Data: an IP address appears in a log>Information: it tried 500 logins at night>Intelligence: a known group is attacking banks>Decision: block it and check accounts'),
L('Why CTI matters', 'Old style security reacts after an alarm. Intelligence led security tries to predict and prepare. The goal is to understand how attackers think, what they want and how they work.', 'A doctor who gives a vaccine before you fall ill.', ``, 'v:Traditional=waits for an alarm,knows old signatures,reacts late|Intelligence led=studies the attacker,predicts next moves,prepares early'),
L('Four types of intelligence', 'Each type helps a different person. Ask: who reads it and how soon do they use it?', 'A cricket team: season plan, match plan, this over, and the exact ball.', ``, 't:Type,For whom,Example/Strategic,leaders,which dangers will grow this year/Operational,security managers,a campaign is running against banks now/Tactical,defenders and incident team,how this attack is carried out/Technical,tools and analysts,bad IP addresses and file hashes;1:Long term planning;2:Ongoing campaigns;3:Immediate response;4:Exact clues'),
L('The intelligence life cycle', 'Intelligence is a loop with six steps. Feedback goes back to planning, so the work keeps improving.', 'Cooking for guests: ask what they like, shop, wash, cook, serve, ask how it was.', ``, 'o:Planning and Direction (ask what is needed)>Collection (gather data)>Processing (clean and arrange)>Analysis (find the meaning)>Dissemination (share with the right people)>Feedback (was it useful?)'),
L('Planning the program', 'A requirement is a formal question that intelligence must answer. A project charter writes down objectives, scope and stakeholders. Scope also says what you will NOT do. Get a leader as sponsor, and check what people and tools you really have.', 'Planning a college event: the goal, the budget, who helps, and what is not included.', ``, 'b:Must=needed now|Should=important|Could=nice to have|Won\'t=not this time', {try:'This is the MoSCoW method. Rules of engagement are different: they say which collection methods are legal and ethical.'}),
L('Team, maturity and careers', 'A good team has analysts, collectors and technical specialists, with clear roles so work is not repeated. A program that only reads other people feeds is at the first level. A mature one has connected workflows and measured results.', 'A film crew: each person has one clear job.', ``, 'f:No intelligence work>Initial: only reads outside feeds>Some analysis of our own>Connected with security tools>Mature: measured and improving', {try:'Career paths: SOC analyst, threat hunter, malware analyst, strategic threat intelligence analyst (studies nation state campaigns).'}),
L('Attackers and their goals', 'Espionage means stealing secrets. Disruption means stopping a business, for example by denial of service. An APT (Advanced Persistent Threat) is a skilled, patient attacker, often backed by a country, who stays hidden for a long time.', 'A pickpocket wants your wallet. A spy wants your diary and may wait for months.', ``, 't:Goal,What the attacker does/Espionage,steals sensitive data/Disruption,takes services down/Money,locks files or mines coins/Message,changes a website page;1:Quiet and patient;2:Loud and fast;3:Ransomware or cryptojacking;4:Defacement'),
L('The Cyber Kill Chain', 'The kill chain shows the steps of an attack. If you break any one step, the attack fails. After getting in, attackers usually try to stay (persistence).', 'A thief: watches the house, makes a key, enters, hides a spare key, then steals.', ``, 'f:Reconnaissance (study the target)>Weaponization (build the harmful package)>Delivery (send it)>Exploitation (use the weakness)>Installation (stay inside)>Command and control (give orders)>Actions on objectives (steal or damage)'),
L('MITRE ATT&CK', 'ATT&CK is a free knowledge base of real attacker behaviour. It uses TTPs. Tactic is WHY, Technique is HOW, Procedure is the exact way one group did it.', 'Why: enter the house. How: break a lock. Exact way: this thief always uses a wire.', ``, 'r:Tactic_Initial_Access(Technique_Phishing(Procedure_fake_fee_receipt_email,Procedure_fake_job_offer_file),Technique_Stolen_password(Procedure_reused_password_login))'),
L('The Diamond Model', 'Every intrusion has four connected corners. If you find one, you can search for the others. Infrastructure includes command and control (C2) servers.', 'A mystery: who did it, with what tool, from where, and to whom.', ``, 'b:Adversary=who|Capability=tool|Infrastructure=from where|Victim=to whom'),
L('Clues and the Pyramid of Pain', 'An IoC (Indicator of Compromise) is a clue that something is attacked. The pyramid shows how much it hurts the attacker when you block a clue. The bottom is easy to change. The top (TTPs) is very hard.', 'A thief can change his shirt quickly, but not his habits.', `import re
log = "login failed from 203.0.113.7, then file from http://bad.example/x.exe by admin@fake.example"

print(re.findall(r"\\d+\\.\\d+\\.\\d+\\.\\d+", log))
print(re.findall(r"http[^ ]+", log))
print(re.findall(r"[a-z]+@[a-z]+\\.[a-z]+", log))`, 'l:TTPs (very painful to change)|Tools (painful)|Host and network artifacts (annoying)|Domain names (simple)|IP addresses (easy)|File hash values (very easy)', {run:'python', try:'Host clues include mutex names and registry key changes. Add another IP address to the log and run again.'}),
L('Collecting from many sources', 'Internal sources are your own SIEM and endpoint logs. External sources are feeds, sharing groups and public data. OSINT is public information. HUMINT comes from people. Cloud needs cloud APIs and service logs.', 'A journalist asks people, reads papers and checks records.', ``, 'r:Sources(Internal(SIEM_logs,Endpoint_logs),External(Paid_feeds,Free_feeds,Sharing_groups),Open(OSINT,Dark_web_forums),People(HUMINT),Study(Malware_analysis))', {try:'Paid feeds are usually cleaned and explained. Judge every source on timeliness, accuracy and relevance.'}),
L('Cleaning and enriching', 'Processing turns messy data into one common format (normalization), removes repeats and adds context (enrichment), such as who owns an address or which attack it belongs to.', 'Writing all contact numbers in one style, then adding the person name.', `raw = [" BAD.Example ", "bad.example", "hxxp://evil[.]test", "Evil.test"]

def normal(x):
    x = x.strip().lower().replace("[.]", ".")
    return x.replace("hxxp://", "")

clean = sorted(set([normal(x) for x in raw]))
print(clean)

known = {"evil.test": "used in phishing"}
for item in clean:
    print(item, "-", known.get(item, "no context yet"))`, 'f:Many different formats>Normalise to one style>Remove duplicates>Add context>Ready for analysis', {run:'python', try:'Add " EVIL.TEST " to the list. Does the output grow?'}),
L('Thinking clearly: analysis methods', 'Fusion analysis joins many sources. Statistics finds odd things and trends. ACH (Analysis of Competing Hypotheses) lists several explanations and looks for evidence against each one, so you do not fall for your first guess. Structured ACH adds weights and scores.', 'A doctor who considers three illnesses and runs tests to rule them out.', ``, 't:Evidence,Guess A criminal gang,Guess B insider/Login from another country,fits,does not fit/Used a known gang tool,fits,does not fit/Happened in office hours from office PC,does not fit,fits;1:One clue is not enough;2:Look for what does NOT fit;3:Keep the other guess alive until ruled out'),
L('Reports and sharing', 'Write for the reader: short and clear, with actions. Share by classification and need to know. STIX is a structured language for threat information and TAXII is how it travels. ISACs are sharing groups for one industry. In Europe, GDPR and the NIS Directive apply.', 'The same news told differently to the principal and to the electrician.', ``, 't:Reader,What they want/Leader,risk and money in simple words/SOC analyst,indicators and what to block/Developer,which weakness to fix/Partner,shared clues in STIX format;1:Short summary;2:Ready to use;3:Clear fix;4:Machine readable'),
L('Threat hunting', 'Hunting means looking for hidden attackers before an alert appears. Start with a guess (hypothesis) or a trigger, search, learn and repeat. A hunting playbook writes down the steps.', 'Checking the house for termites before the furniture breaks.', ``, 'o:Make a guess or take a trigger>Search the data>Investigate what you find>Improve detection and write it down', {try:'IoC based hunting searches for known clues. Hypothesis driven hunting tests an idea. Intelligence driven hunting uses knowledge about real attackers.'}),
L('Using intelligence in daily defence', 'A TIP (Threat Intelligence Platform) collects and connects intelligence. The SOC uses it to decide which alert comes first. Incident response (IR) uses it to understand the attacker. Python (with Pandas and APIs) automates the boring parts. If an APT targets your industry, check your exposure and strengthen defences.', 'Traffic updates help an ambulance choose the right road.', ``, 'f:Threat feed>Threat intelligence platform>Security tools block known bad items>SOC ranks alerts>Incident team responds faster'),
L('Measuring and improving', 'KPIs (Key Performance Indicators) are numbers that show if the program helps. Measure impact, accuracy and timeliness, not only how much you produced. Feed the results back into planning.', 'Marks show what you learned, not how many pages you filled.', ``, 'v:Weak measure=number of reports,number of alerts,size of the team|Strong measure=attacks stopped early,correct warnings,time from warning to action', {try:'Now try the practice questions on the course page.'}),
L('Project: turn sample logs into a brief', 'Use a tiny, made-up sign-in dataset to practise the full path from raw events to a decision. We standardise fields, count repeated failures, add sample-feed context and write a cautious next step. The IPs below are reserved for documentation and are not real threat indicators.', 'A SOC analyst sees repeated failed sign-ins to a finance admin account. The pattern deserves a check, but it could still be a shared campus address or an approved test.', `# Classroom-only sample events: (time, source IP, account, result)
events = [
    ("09:10", " 198.51.100.24 ", "admin", "FAILED"),
    ("09:11", "198.51.100.24", "admin", "failed"),
    ("09:12", "198.51.100.24", "admin", "failed"),
    ("09:13", "198.51.100.24", "admin", "failed"),
    ("09:14", "203.0.113.5", "asha", "success"),
]

failures = {}
for _, raw_ip, _, raw_result in events:
    ip = raw_ip.strip().lower()
    result = raw_result.strip().lower()
    if result == "failed":
        failures[ip] = failures.get(ip, 0) + 1

sample_context = {"198.51.100.24": "training feed match (fictional)"}
for ip, count in failures.items():
    if count >= 3:
        context = sample_context.get(ip, "no sample-feed match")
        print(f"Review {ip}: {count} failed logins; {context}")
        print("Next: compare VPN and MFA logs; confirm before blocking.")`, 'f:Raw sign-in events>Normalize and remove noise>Count repeated patterns>Add source context>Write a careful next step', { run: 'python', out: 'Review 198.51.100.24: 4 failed logins; training feed match (fictional)\nNext: compare VPN and MFA logs; confirm before blocking.', try: 'Change the threshold from 3 to 5. Does the candidate still appear? Explain why a feed match alone is not enough to block the address.' }),
],
'net-basics': [
L('IP addresses', 'Every device on a network has an address, called an IP address. Data uses it to reach the right place.', 'A house address for letters.', ``, 'f:Your phone has an address>It sends data to another address>Routers pass it along>The server receives it'),
L('Ports and services', 'One computer runs many services. A port number says which service you want.', 'One building, many flat numbers.', ``, 't:Port,Service/22,SSH remote login/53,DNS names/80,HTTP web/443,HTTPS safe web;1:Manage a server;2:Find addresses;3:Plain web;4:Encrypted web'),
L('DNS: names to numbers', 'People remember names. Computers use numbers. DNS changes a name into an IP address. Attackers often register look-alike names.', 'The contact list on your phone.', ``, 'f:You type a name>Ask DNS>DNS returns the IP address>Browser connects to it'),
L('HTTP and HTTPS', 'HTTP is how a browser and server talk. HTTPS does the same inside an encrypted tunnel, so others cannot read it. It does not prove the website is honest.', 'A postcard against a sealed letter.', ``, 'v:HTTP=anyone on the way can read it,no lock|HTTPS=content is encrypted,shows a lock,a bad site can also have it'),
L('Firewalls', 'A firewall allows or blocks traffic by rules. A good rule is: block everything, then allow only what is needed.', 'A watchman with a list of allowed visitors.', `allowed = [443, 22]
for port in [80, 443, 3389, 22]:
    if port in allowed:
        print(port, "allow")
    else:
        print(port, "block")`, 'f:Traffic arrives>Check the rules>Allow or block>Write it in the log', {run:'python', try:'Allow port 80 too.'}),
L('Logs', 'A log is a diary written by computers: who did what, and when. Security work starts by reading logs.', 'The visitor register at a hostel gate.', `log = ["ok sri", "fail admin", "fail admin", "fail admin", "ok asha"]
fails = 0
for line in log:
    if line.startswith("fail"):
        fails += 1
print("failed logins:", fails)
if fails >= 3:
    print("alert: too many failures")`, 'f:Something happens>Computer writes a line>Lines are collected>Someone or a tool checks them', {run:'python', try:'Change the alert number to 5.'}),
],
soc: [
L('What is a SOC?', 'A SOC (Security Operations Center) is the team that watches systems all day and night and responds to attacks.', 'A CCTV control room for computers.', ``, 'r:SOC(Level_1_checks_alerts,Level_2_investigates,Level_3_hunts_and_improves,Manager_reports)'),
L('SIEM and EDR', 'A SIEM collects logs from many places and raises alerts. EDR watches each computer closely and can isolate it.', 'SIEM is the control room screen. EDR is a guard standing next to each door.', ``, 'v:SIEM=collects logs from everywhere,finds patterns,raises alerts|EDR=lives on the laptop or server,sees programs run,can cut it off'),
L('Alert triage', 'Triage means deciding which alert comes first. Think: how bad could it be, and is it real? A false positive is a false alarm.', 'A hospital treats the most serious patient first.', `alerts = [("password typo", 1), ("unknown admin login", 8), ("virus on server", 9)]
for name, score in sorted(alerts, key=lambda a: -a[1]):
    action = "act now" if score >= 8 else "check later"
    print(score, name, "->", action)`, 'f:Alert arrives>Is it real?>How serious?>Add threat intelligence>Act or close with a note', {run:'python', try:'Add your own alert with a score.'}),
L('Incident response steps', 'When an attack is real, follow a written plan. Stay calm, keep evidence and fix the cause.', 'A fire: raise alarm, stop it spreading, put it out, repair, learn.', ``, 'o:Prepare>Detect>Contain>Remove the cause>Recover>Learn the lesson'),
L('Playbooks', 'A playbook is a ready list of steps for one kind of problem, such as a phishing email.', 'A recipe card: anyone in the team can follow it.', ``, 'f:User reports a strange email>Check the sender and links safely>Block the sender and site>Reset passwords if someone clicked>Write what happened'),
L('Project: your first playbook', 'Write a one page playbook for "someone shared a password by mistake". Include who to tell, what to change and how to check for misuse.', 'A practice drill before the real day.', ``, 'f:Choose one problem>List the signs>List the steps in order>Name who does each step>Test it with a friend'),
],
}
