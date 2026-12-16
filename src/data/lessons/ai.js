import { L } from './make.js'

export default {
'ai-basics': [
L('What is AI?', 'AI is software that does tasks that need thinking, like reading, seeing or talking.', 'Your phone unlocking with your face.', ``, 'r:AI(Machine_Learning(Deep_Learning),Rule_based_programs)'),
L('Data and training', 'A model learns from many examples. This learning is called training.', 'A child learns "cat" after seeing many cats.', ``, 'f:Show many examples>Model guesses>Check the guess>Adjust a little>Repeat many times'),
L('Language models', 'A language model predicts the next word, again and again, to write answers.', 'Your keyboard suggesting the next word.', ``, 'c:I love to drink hot ___;0,1,2,3,4:It reads the earlier words;5:It guesses: chai'),
L('Good prompts', 'Say who it is for, what you want, and show an example. Clear questions give clear answers.', 'Telling a tailor exact size, colour and date.', `Weak:   "Tell me about loops"
Better: "Explain for loops to a beginner in 5 lines,
         with one Python example"`, 'v:Weak prompt=short,unclear,random answer|Strong prompt=goal,reader,example,useful answer'),
L('Mistakes and bias', 'AI can be confidently wrong. It can also copy unfair patterns from its data. Always check important facts.', 'A friend who never says "I do not know".', ``, 'f:Get the AI answer>Check a trusted source>Ask an expert if it matters>Then use it'),
L('Project: study helper', 'Make a prompt that turns your notes into questions, then test yourself.', 'A friend who quizzes you before exams.', `"From the notes below, ask me 5 questions.
 Ask one at a time and wait for my answer."`, 'o:Paste your notes>AI asks a question>You answer>AI explains mistakes'),
],
ml: [
L('What is machine learning?', 'Instead of writing every rule, we give examples and the computer finds the pattern.', 'You learn to judge ripe mangoes by trying many.', ``, 'v:Normal code=you write rules,data goes in,answer comes out|Machine learning=you give examples,model finds rules,then predicts'),
L('Regression', 'Regression predicts a number.', 'Guessing house price from its size.', `from sklearn.linear_model import LinearRegression
X = [[500], [1000], [1500]]   # size
y = [25, 50, 75]              # price in lakhs
model = LinearRegression().fit(X, y)
print(model.predict([[1200]]))`, 'g:500=25,1000=50,1500=75', {out:'[60.]'}),
L('Classification', 'Classification predicts a group, like spam or not spam.', 'Sorting mail into different boxes.', `from sklearn.neighbors import KNeighborsClassifier
X = [[1], [2], [8], [9]]      # links in an email
y = ["ok", "ok", "spam", "spam"]
model = KNeighborsClassifier(n_neighbors=1).fit(X, y)
print(model.predict([[7]]))`, 'f:New email arrives>Count its links>Find the nearest example>Give the same label', {out:"['spam']"}),
L('Train and test', 'Keep some data hidden. Train on the rest, then test on the hidden part.', 'Practice papers for study, a new paper for the exam.', `from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2)`, 'c:D1 D2 D3 D4 D5;0,1,2,3:80% is for training;4:20% is hidden for testing'),
L('Overfitting and forests', 'Overfitting means the model memorised the answers. Many trees voting together reduces this.', 'Memorising answers fails when the question changes.', `from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier(n_estimators=100)
model.fit(X_train, y_train)
print(model.score(X_test, y_test))`, 'r:Forest_vote(Tree_1_says_Yes,Tree_2_says_No,Tree_3_says_Yes)'),
L('Project: price predictor', 'Collect data, clean it, train a model, measure error and try to improve.', 'Estimating a used bike price.', `from sklearn.metrics import mean_absolute_error
error = mean_absolute_error(y_test, model.predict(X_test))
print(error)`, 'o:Get data>Clean>Train>Measure error>Improve'),
],
genai: [
L('What is Generative AI?', 'It creates new things: text, pictures, sound or code.', 'A cook who has seen many recipes and makes a new dish.', ``, 'v:Old AI=picks a label,spam or not,yes or no|Generative AI=writes text,draws pictures,writes code'),
L('Tokens', 'Models read text in small pieces called tokens. More tokens cost more.', 'Breaking a chocolate bar into squares.', `"unbelievable"  may become  "un" + "believ" + "able"`, 'c:un believ able;0:Piece 1;1:Piece 2;2:Piece 3'),
L('Embeddings', 'An embedding turns text into numbers. Similar meanings get similar numbers.', 'A map where similar shops sit close together.', `"king"  -> [0.81, 0.62, ...]
"queen" -> [0.79, 0.66, ...]
"mango" -> [0.05, 0.11, ...]`, 'r:Meaning_map(Royal(king,queen),Fruit(mango,banana))'),
L('Vector search', 'We compare numbers to find text with the closest meaning, even if words differ.', 'A shop keeper finds what you mean, not only what you say.', ``, 'f:Turn question into numbers>Compare with saved numbers>Pick the closest>Return that text'),
L('RAG and chunking', 'Cut documents into small chunks. Find the right chunks and give them to the model with the question.', 'An open book exam.', `chunks = find_top_chunks(question, k=3)
prompt = f"Answer using only this:\\n{chunks}\\n\\nQ: {question}"
answer = model(prompt)`, 'f:Your documents>Cut into chunks>Find the best chunks>Give them to the model>Answer with proof'),
L('Project: ask my notes', 'Build a small app that answers from your notes and says where it found the answer. Test with questions you know.', 'A helper who has read your notebook.', ``, 'o:Ask a question>Search notes>Answer with source>Check if correct'),
],
agents: [
L('What is an agent?', 'A chatbot answers. An agent also takes steps to finish a goal.', 'Asking directions, against a driver who takes you there.', ``, 'v:Chatbot=answers once,only talks|Agent=makes a plan,uses tools,checks result'),
L('The agent loop', 'The agent thinks, acts, looks at the result and repeats until done.', 'Cooking: taste, add salt, taste again.', `while not done:
    step = model.decide(goal, history)
    result = run(step)
    history.append(result)
    done = step.is_final`, 'o:Think>Act>Observe>Decide if done'),
L('Tools', 'A tool is a function the agent can call, such as search, calculator or calendar.', 'A carpenter picks the right tool for each job.', `tools = {
  "add": lambda a, b: a + b,
  "today": lambda: "2026-12-12",
}`, 'r:Agent(Search,Calculator,Calendar,Email)'),
L('Memory', 'Short memory is the current chat. Long memory is saved notes the agent can read later.', 'Your mind for now, your diary for later.', ``, 'v:Short memory=this chat,forgotten later|Long memory=saved notes,used next time'),
L('Many agents and safety', 'Different agents can plan, do and review. Limit what they can do, and ask a human before risky actions.', 'A bank needs a second signature for big payments.', `if action.is_risky:
    ask_human(action)
else:
    run(action)`, 'f:Planner splits the work>Worker does it>Reviewer checks>Human approves risky steps'),
L('Project: campus assistant', 'Build an agent that answers timetable questions and sets reminders using two tools.', 'A helpful senior who knows the campus.', ``, 'f:Student asks>Agent picks a tool>Tool returns data>Agent replies>Logs the step'),
],
}
