import { L } from './make.js'

// Courses that the job role paths need.
export default {
excel: [
L('Rows, columns and cells', 'Excel is a big grid. Columns have letters, rows have numbers. A cell is one box, like B2.', 'A class attendance register.', ``, 't:Name,Marks/Asha,82/Ravi,67/Sri,91;1:Cell B2 holds 82;2:Cell B3 holds 67;3:Cell B4 holds 91'),
L('Formulas', 'A formula starts with = and calculates for you. When the numbers change, the answer changes too.', 'A calculator that never forgets.', `=SUM(B2:B4)        add them
=AVERAGE(B2:B4)    the middle value
=MAX(B2:B4)        the biggest
=COUNT(B2:B4)      how many numbers`, 'c:82 67 91;0:Add 82;0,1:Add 67 and get 149;0,1,2:Add 91 and get 240'),
L('IF and lookups', 'IF chooses between two answers. XLOOKUP finds a value in one column and returns the matching value from another.', 'Finding a friend number by name in your contacts.', `=IF(B2>=40, "Pass", "Fail")
=XLOOKUP("Ravi", A2:A4, B2:B4)`, 'f:Look for the name Ravi>Find his row>Read the marks column>Show 67'),
L('Sort, filter and clean', 'Sort puts data in order. Filter hides what you do not need. Remove duplicates and extra spaces before trusting any total.', 'Cleaning rice before cooking it.', ``, 'f:Raw sheet>Remove extra spaces>Remove duplicates>Fix wrong types>Now analyse'),
L('Pivot tables', 'A pivot table groups thousands of rows into a small summary with a few clicks.', 'Counting how many students are in each branch.', ``, 'g:CSE=60,CSDS=45,ECE=50,MECH=30'),
L('Project: marks report', 'Take a marks sheet. Clean it, add pass or fail, make a pivot table and one chart. Write two lines about what you found.', 'A report card for the whole class.', ``, 'f:Collect the data>Clean>Calculate>Summarise>Chart>Explain'),
],
powerbi: [
L('What is Power BI?', 'Power BI is a Microsoft tool that turns data into interactive dashboards.', 'A car dashboard: speed and fuel at one look.', ``, 'f:Data files and databases>Power BI loads them>You build a model>You draw charts>People explore the dashboard'),
L('Load and shape data', 'Power Query cleans data before you use it: change types, split columns, remove errors. The steps are saved and run again next time.', 'A recipe you follow the same way every day.', ``, 'f:Connect to the source>Remove bad rows>Set the right types>Close and apply'),
L('Data model and relationships', 'Keep facts (what happened) in one table and details (who, what, when) in others. Connect them by a key. This is a star shape.', 'A bill book connected to a customer list and a product list.', ``, 'r:Sales_facts(Date,Product,Customer,Shop)'),
L('DAX measures', 'DAX is the formula language of Power BI. A measure calculates a number for whatever the user has selected.', 'One question that gives a new answer for each filter.', `Total Sales = SUM(Sales[Amount])
Orders      = COUNTROWS(Sales)
Avg Order   = DIVIDE([Total Sales], [Orders])`, 'v:Calculated column=one value for each row,stored in the table|Measure=calculated when you look,changes with filters'),
L('Good dashboards', 'Put the most important number at the top left. Use few colours. Pick the chart that matches the question.', 'A newspaper front page: headline first.', ``, 't:Question,Chart/Change over time,line/Compare groups,bar/Part of a whole,stacked bar/One key number,card;1:Trends;2:Ranking;3:Shares;4:Headline'),
L('Project: sales dashboard', 'Use a sample sales file. Show total sales, sales by month and top five products. Add a filter for city.', 'A shop owner morning check.', ``, 'f:Load the file>Clean it>Make measures>Add three charts>Add a filter>Share'),
],
warehouse: [
L('Database and data warehouse', 'An app database handles many small actions, such as one order. A warehouse stores history from many systems for analysis.', 'The shop cash counter against the yearly account book.', ``, 'v:App database=many small reads and writes,current data,runs the app|Data warehouse=large questions,years of history,helps decisions'),
L('Facts and dimensions', 'A fact table records events with numbers. Dimension tables describe them: who, what, where, when. This is called a star schema.', 'A bill line, with separate lists for customers and products.', ``, 'r:Fact_sales(Dim_date,Dim_product,Dim_customer,Dim_store)'),
L('SQL for analysis', 'Analysts group and sum large tables. GROUP BY makes one row per group.', 'Counting votes party by party.', `SELECT branch, COUNT(*) AS students, ROUND(AVG(marks), 1) AS average
FROM students
GROUP BY branch
ORDER BY average DESC;`, 'f:Read all rows>Put them into groups>Calculate for each group>Sort the result', {run:'sql', try:'Group by city instead of branch.'}),
L('Window functions', 'A window function calculates across related rows but keeps every row, for example a rank.', 'Each student keeps their own line, and also gets a class rank.', `SELECT name, marks,
       RANK() OVER (ORDER BY marks DESC) AS position
FROM students;`, 'f:Look at all rows>Order by marks>Give each row a position>Keep every row', {run:'sql', try:'Add PARTITION BY branch inside OVER.'}),
L('Partitions and cost', 'Big tables are split into parts, often by date. A query that reads fewer parts is faster and cheaper. Do not use SELECT * on huge tables.', 'Opening only the March file, not the whole cupboard.', ``, 'c:Jan Feb Mar Apr;0,1,2,3:Without partitions it reads everything;2:With partitions it reads only March'),
L('Project: design a star', 'Design a small warehouse for a college canteen: one fact table for sales and three dimension tables. Write three questions it can answer.', 'Planning shelves before buying stock.', ``, 'f:List the questions>Choose the fact>Choose the dimensions>Load sample data>Test with SQL'),
],
etl: [
L('What is data engineering?', 'Data engineers build the pipes that bring data from many places to the people who need it, clean and on time.', 'The water department: pipes, filters and taps.', ``, 'f:Sources (apps and files)>Pipeline moves the data>Storage>Clean tables>Dashboards and models'),
L('ETL and ELT', 'ETL means Extract, Transform, Load: clean first, then store. ELT stores the raw data first and cleans it inside the warehouse.', 'Wash vegetables before the fridge, or wash when you cook.', ``, 'v:ETL=extract,transform,load|ELT=extract,load,transform'),
L('Transform with Python', 'Most pipeline work is fixing messy rows: spaces, capital letters, missing values and repeats.', 'Sorting a mixed bag of coins.', `rows = [" asha,82 ", "RAVI,", "asha,82", "sri,91"]
clean = {}
for row in rows:
    name, marks = row.strip().split(",")
    if marks == "":
        print("skipped, no marks:", name)
        continue
    clean[name.lower()] = int(marks)
print(clean)`, 'f:Read a row>Trim spaces>Is a value missing?>Fix the case>Keep one copy', {run:'python', try:'Add a new row "Meena,77".'}),
L('Data quality checks', 'Test data like code. Check for empty values, duplicates and impossible numbers before others use it.', 'A quality check before food leaves the kitchen.', `marks = [82, 67, 135, 91]
bad = [m for m in marks if m < 0 or m > 100]
if bad:
    print("stop the pipeline, bad values:", bad)
else:
    print("all good")`, 'f:New data arrives>Run the checks>Pass: publish it>Fail: stop and alert', {run:'python', try:'Change 135 to 35 and run again.'}),
L('Scheduling with Airflow', 'A tool like Apache Airflow runs steps in order every day and retries when something fails. The plan is called a DAG: tasks with arrows and no loops.', 'A morning routine where breakfast waits for cooking.', ``, 'f:Extract at 1 AM>Transform>Run quality checks>Load>Send a report'),
L('Project: daily pipeline', 'Build a script that reads a CSV file, cleans it, saves it to a database and writes a short log. Run it on a schedule.', 'A robot that files your papers every night.', ``, 'o:Read the file>Clean>Save>Log what happened'),
],
bigdata: [
L('When data gets big', 'When one computer is too slow or too small, we share the work among many computers.', 'Ten people counting votes are faster than one.', ``, 'v:One machine=simple,limited memory and disk|Cluster=many machines,shares the work,handles failures'),
L('Map and reduce', 'Map: each worker processes its own part. Reduce: the results are added together.', 'Each classroom counts its students, then the office adds the totals.', `parts = [["a", "b", "a"], ["b", "a"], ["c"]]
total = {}
for part in parts:                 # each worker
    for word in part:
        total[word] = total.get(word, 0) + 1
print(total)`, 'f:Split the data>Each worker counts its part>Shuffle the same words together>Add them up', {run:'python', try:'Add one more part with more letters.'}),
L('Apache Spark', 'Spark processes data across a cluster and keeps much of it in memory, so it is fast. PySpark is its Python way.', 'A kitchen with many cooks and one head chef.', `df = spark.read.csv("sales.csv", header=True, inferSchema=True)
df.groupBy("city").sum("amount").show()`, 'r:Driver(Worker_1,Worker_2,Worker_3)'),
L('Streaming with Kafka', 'Batch handles data in groups, for example once a night. Streaming handles each event as it arrives. Apache Kafka carries streams of events.', 'Post delivered once a day, against instant messages.', ``, 'f:App sends an event>Kafka topic stores it>Consumers read it>Alerts and dashboards update'),
L('Data lake and file formats', 'A data lake keeps raw files cheaply. Parquet stores data by column, so reading a few columns is fast.', 'A storeroom with labelled boxes.', ``, 'v:CSV=easy to read,stores by row,bigger|Parquet=made for analysis,stores by column,smaller'),
L('Project: log analysis', 'Take a large log file. Count errors per hour with PySpark or Python. Draw the result.', 'Finding the busiest hour in a canteen.', ``, 'g:9AM=12,10AM=30,11AM=18,12PM=45'),
],
'deep-learning': [
L('A neuron', 'A neuron multiplies inputs by weights, adds them and passes the result on. Learning means changing the weights.', 'Deciding to go out: rain and free time each have a weight.', `inputs  = [1.0, 0.0]     # free time, rain
weights = [0.8, -0.9]
total = sum(i * w for i, w in zip(inputs, weights))
print("go out" if total > 0.5 else "stay in")`, 'f:Inputs>Multiply by weights>Add them>Apply a rule>Output', {run:'python', try:'Set rain to 1.0 and run again.'}),
L('Layers', 'Neurons are arranged in layers. Early layers find simple patterns, later layers find bigger ones.', 'Seeing lines, then shapes, then a face.', ``, 'f:Picture>Layer finds edges>Layer finds shapes>Layer finds parts>Answer: cat'),
L('How it learns', 'The network guesses, measures the error (loss) and changes weights a little to reduce it. Gradient descent is this small step.', 'Adjusting a tap until the water is warm.', ``, 'o:Guess>Measure the error>Work out which weights caused it>Change them slightly'),
L('CNNs and Transformers', 'CNNs are good with pictures. Transformers use attention to decide which words matter to each other; language models use them.', 'Reading a sentence and linking "it" to the right noun.', ``, 't:Model,Good for/CNN,images/RNN,older sequence tasks/Transformer,text and much more;1:Looks at small patches;2:One step at a time;3:Looks at all words together'),
L('Frameworks and GPUs', 'PyTorch and TensorFlow do the heavy math for you. A GPU does many small calculations at once.', 'Many hands painting one wall.', `import torch.nn as nn
model = nn.Sequential(
    nn.Linear(784, 128),
    nn.ReLU(),
    nn.Linear(128, 10),
)`, 'f:Input: 784 pixels>Hidden layer: 128 neurons>Output: 10 digits'),
L('Project: digit reader', 'Train a small network on handwritten digits (MNIST). Check accuracy on pictures it has not seen.', 'Learning a friend handwriting.', ``, 'f:Load digits>Split train and test>Train>Check accuracy>Look at the mistakes'),
],
mlops: [
L('Why MLOps?', 'A model in a notebook helps nobody. MLOps puts it in real use and keeps it working.', 'Cooking once at home against running a restaurant.', ``, 'o:Data>Train>Test>Deploy>Monitor'),
L('Track experiments', 'Write down the data, settings and score of every training run, so you can repeat the best one. MLflow is a common tool.', 'A lab notebook.', ``, 't:Run,Trees,Accuracy/1,50,81/2,100,86/3,300,86;1:First try;2:Better;3:No gain so keep run 2'),
L('Version data and models', 'Code, data and model all change. Give each a version so you can go back.', 'Saving report drafts as v1 and v2.', ``, 'f:Data version>Code version>Training run>Model version in a registry>Deployed version'),
L('Serve the model', 'Put the model behind an API so apps can ask it questions. Pack it in a container so it runs the same everywhere.', 'A help desk window.', `from fastapi import FastAPI
app = FastAPI()

@app.get("/predict")
def predict(size: float):
    return {"price": round(size * 0.05, 2)}`, 'f:App sends a request>API receives it>Model predicts>API returns the answer'),
L('Monitor and retrain', 'Real data changes over time (drift) and accuracy falls. Watch it, raise an alert and retrain.', 'A map that needs updating when new roads are built.', ``, 'g:Jan=91,Mar=89,May=84,Jul=76'),
L('Project: ship a model', 'Train a small model, serve it with an API, put it in Docker and add a simple log of every prediction.', 'Opening your first food stall.', ``, 'f:Train>Save the model>Make an API>Containerise>Deploy>Watch'),
],
'system-design': [
L('What is system design?', 'It is planning the big pieces of an app and how they talk: clients, servers, databases and more.', 'A house plan before laying bricks.', ``, 'f:User>Web or mobile app>Server (API)>Database'),
L('Ask about needs first', 'Ask what it must do, how many people use it, and how fast and reliable it must be. Design comes after.', 'A tailor takes measurements before cutting.', ``, 'b:Features=what it does|Scale=how many users|Speed=how fast|Reliability=how often it may fail'),
L('Scaling and load balancers', 'Scale up means a bigger machine. Scale out means more machines. A load balancer shares requests among them.', 'Opening more ticket counters, with a guard directing the queue.', ``, 'r:Load_balancer(Server_1,Server_2,Server_3)'),
L('Caching', 'A cache keeps popular answers in fast memory, so the database works less.', 'Keeping your most used book on the desk.', `cache = {}
def get_user(uid):
    if uid in cache:
        return "from cache: " + cache[uid]
    cache[uid] = "user " + str(uid)
    return "from database: " + cache[uid]

print(get_user(7))
print(get_user(7))`, 'f:Request arrives>Look in the cache>Found: answer fast>Not found: ask the database>Save it in the cache', {run:'python', try:'Call get_user(8) and then again.'}),
L('Databases and queues', 'SQL databases suit related data. NoSQL suits flexible, very large data. A queue holds slow jobs so the user does not wait.', 'Take the order now, cook in the background.', ``, 'f:User uploads a video>Server saves it>Job goes into a queue>Worker processes it later>User is notified'),
L('Project: short link service', 'Design a URL shortener. Draw the pieces, choose a database, add a cache and say what happens if one server fails.', 'A nickname that points to a long name.', ``, 'f:Long link arrives>Make a short code>Save the pair>Visitor opens short link>Look it up (cache first)>Redirect'),
],
testing: [
L('Why test software?', 'Testing finds mistakes before users do. A bug found early is cheap to fix.', 'Tasting food before serving guests.', ``, 'g:While_writing=1,In_testing=5,After_release=30'),
L('Test cases', 'A test case says: the input, the steps and the expected result. Also test wrong and empty input.', 'Trying a new lock with the right key and the wrong key.', ``, 't:Input,Expected/correct password,login works/wrong password,clear error/empty box,asks to fill it;1:Happy path;2:Wrong input;3:Edge case'),
L('Unit tests', 'A unit test checks one small function automatically. If it breaks later, you know at once.', 'Checking each bulb before wiring the whole string.', `def add(a, b):
    return a + b

assert add(2, 3) == 5
assert add(-1, 1) == 0
print("all tests passed")`, 'f:Write the function>Write what you expect>Run the tests>Fix failures>Run again', {run:'python', try:'Make add return a - b and run.'}),
L('Kinds of testing', 'Small tests are fast, so write many. Full app tests are slow, so write a few important ones.', 'Check parts, then the engine, then drive the car.', ``, 'l:End to end tests (few)|Integration tests (some)|Unit tests (many)'),
L('Automation and CI', 'Tools like Playwright click through a website for you. CI runs all tests on every code change.', 'A robot that checks every door each night.', ``, 'f:You push code>CI starts>Tests run>Pass: merge it>Fail: fix it first'),
L('Bug reports', 'A good report has a short title, steps to repeat, what you expected, what happened and a screenshot.', 'Telling a doctor exactly where and when it hurts.', ``, 'f:Title>Steps to repeat>Expected result>Actual result>Screenshot and device'),
],
mobile: [
L('What is React Native?', 'React Native lets you build Android and iPhone apps with JavaScript and React. Expo is a toolkit that makes starting easy.', 'One recipe that works in two kitchens.', `npx create-expo-app@latest my-app
cd my-app
npx expo start`, 'r:One_codebase(Android_app,iPhone_app)'),
L('Basic components', 'Instead of div and p, you use View for boxes and Text for words.', 'Same idea as web tags, with new names.', `import { View, Text, Button } from 'react-native'

export default function App() {
  return (
    <View>
      <Text>Hello, Sri!</Text>
      <Button title="Say hi" onPress={() => alert('Hi')} />
    </View>
  )
}`, 't:Web,React Native/div,View/p,Text/img,Image/input,TextInput/button,Button or Pressable;1:Box;2:Words;3:Picture;4:Typing;5:Tap'),
L('Style and layout', 'Styles are JavaScript objects. Flexbox works the same way, but items stack in a column by default.', 'Arranging photos in an album.', `const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, color: '#e8730f' },
})`, 'b:flex 1=fill the screen|justifyContent=up and down|alignItems=left and right'),
L('State and lists', 'useState remembers values. FlatList shows long lists and draws only what is on the screen.', 'A moving window over a long wall painting.', ``, 'f:User types a task>Press add>State changes>Screen redraws the list'),
L('Navigation and data', 'Apps have many screens. A router moves between them. fetch gets data from a server.', 'Rooms in a house with doors between them.', ``, 'f:Home screen>Tap an item>Detail screen>Fetch its data>Show it'),
L('Project: notes app', 'Build a notes app with a list, an add screen and saving on the phone. Test it on your own phone with Expo Go.', 'Your own pocket diary.', ``, 'f:List screen>Add screen>Save locally>Test on a phone>Share with a friend'),
],
}
