/* Lesson format:  L(title, simple explanation, real-life example, code, visual, extras)
   visual codes: f:flow  o:loop  b:boxes  l:layers  c:cells  t:table  v:compare  g:bar graph  x:code trace  r:tree */
import { L } from './make.js'

export default {
'html-css': [
L('How the web works', 'A website is just files kept on another computer. That computer is called a server. Your browser asks for the files and shows them to you.', 'Like ordering food: you order, the kitchen cooks, the waiter brings it.', `<h1>Hello!</h1>
<p>This is my first web page.</p>`, 'f:You type a website name>Browser asks the server>Server sends HTML files>Browser draws the page', {try:'Change the words inside <h1> and press Run.'}),
L('Your first tags', 'HTML uses tags. A tag tells the browser what a thing is. Most tags open and close, like <p> and </p>.', 'Like labels on kitchen jars: rice, dal, sugar.', `<h1>My name is Sri</h1>
<h2>About me</h2>
<p>I love <b>coding</b>.</p>
<button>Say hi</button>`, 'v:Opening tag=<p>,starts the box,no slash|Closing tag=</p>,ends the box,has a slash', {try:'Add one more paragraph about your hobby.'}),
L('Links, images and lists', '<a> makes a link. <img> shows a picture. <ul> makes a list, and each item goes in <li>.', 'Like a menu card with items written one below another.', `<h3>Things I like</h3>
<ul>
  <li>Cricket</li>
  <li>Music</li>
  <li>Coding</li>
</ul>
<a href="#top">Go to top</a>`, 'r:ul(li_Cricket,li_Music,li_Coding)', {try:'Change <ul> to <ol> and see what happens.'}),
L('Colors and fonts with CSS', 'HTML builds the page. CSS makes it look nice. You pick a tag, then say what color or size it should be.', 'HTML is the house. CSS is the paint.', `<style>
  h1 { color: #e8730f; }
  p  { color: green; font-size: 20px; }
</style>
<h1>Saffron title</h1>
<p>Green text, bigger size.</p>`, 'f:Choose a tag (h1)>Open curly brackets>Write property: color>Write value: orange', {try:'Make the h1 navy and 40px big.'}),
L('The box model', 'Every item on a page is a box. Padding is space inside the box. Margin is space outside it. Border is the line between them.', 'A gift: the gift, bubble wrap, the box, then space between boxes.', `<style>
  div {
    padding: 20px;
    border: 4px solid green;
    margin: 30px;
    background: #fff1dc;
  }
</style>
<div>I am inside a box</div>`, 'l:Margin (outside space)|Border (the line)|Padding (inside space)|Content (your text)', {try:'Change padding to 50px. What grows?'}),
L('Flexbox', 'Flexbox puts items in a row or column and shares the space. Write display: flex on the parent box.', 'Friends standing in a line for a photo, evenly spaced.', `<style>
  .row { display: flex; gap: 10px; justify-content: center; }
  .row div { background: #e8730f; color: white; padding: 20px; }
</style>
<div class="row">
  <div>1</div><div>2</div><div>3</div>
</div>`, 'c:Box_1 Box_2 Box_3;0:display: flex puts them in one row;1:gap adds space between;0,1,2:justify-content: center moves all to the middle', {try:'Add flex-direction: column; to .row.'}),
L('Grid', 'Grid makes rows and columns, like a table for layout. You say how many columns you want.', 'Like seats in a classroom: rows and columns.', `<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
  .grid div { background: #1d5b32; color: white; padding: 18px; text-align: center; }
</style>
<div class="grid">
  <div>A</div><div>B</div><div>C</div>
  <div>D</div><div>E</div><div>F</div>
</div>`, 't:Col 1,Col 2,Col 3/A,B,C/D,E,F;1:First row fills first;2:Extra items go to the next row', {try:'Use only two columns: 1fr 1fr.'}),
L('Responsive design', 'People use phones and laptops. Responsive means the page changes to fit the screen. A media query says: if the screen is small, do this.', 'Water takes the shape of its bottle.', `<style>
  .card { background: #0b2a7a; color: white; padding: 30px; }
  @media (max-width: 500px) {
    .card { background: #e8730f; }
  }
</style>
<div class="card">Blue on big screens, saffron on small ones</div>`, 'v:Phone=one column,big buttons,narrow screen|Laptop=many columns,side menu,wide screen', {try:'Change 500px to 2000px and run again.'}),
L('Project: your profile card', 'Now join everything: tags, colors, box model and flexbox. You will make a small profile card.', 'Like making your own college ID card.', `<style>
  body { font-family: sans-serif; display: flex; justify-content: center; }
  .card { border: 3px solid #e8730f; border-radius: 20px; padding: 24px; text-align: center; }
  .dot { width: 70px; height: 70px; border-radius: 50%; background: #1d5b32; margin: auto; }
</style>
<div class="card">
  <div class="dot"></div>
  <h2>Sri</h2>
  <p>Student developer</p>
  <button onclick="this.textContent = 'Thanks!'">Follow</button>
</div>`, 'f:Make the card box>Add photo circle>Add name and role>Add a button>Color it your way', {try:'Put your own name and skills on the card.'}),
],
javascript: [
L('Your first code', 'JavaScript tells the computer to do things. console.log shows a message on the screen.', 'Like giving an instruction: "Say hello".', `console.log("Namaste!");
console.log(5 + 3);`, 'f:You write code>Computer reads line 1>Then line 2>Result appears', {try:'Print your name.'}),
L('Variables', 'A variable is a named box that keeps a value. Use let if the value can change. Use const if it must not change.', 'Like a labelled dabba in the kitchen.', `const name = "Sri";
let score = 10;
score = score + 5;
console.log(name, score);`, 'b:name="Sri"|score=10 then 15', {try:'Make a variable city and print it.'}),
L('If and else', 'if lets the program choose. When the condition is true it does one thing, else it does another.', 'If it rains, take an umbrella. Else wear a cap.', `const marks = 72;
if (marks >= 40) {
  console.log("Pass");
} else {
  console.log("Try again");
}`, 'f:Check: marks is 40 or more?>Yes: print Pass>No: print Try again', {try:'Set marks to 30 and run.'}),
L('Loops', 'A loop repeats work for you. A for loop has a start, a stop rule and a step.', 'Counting push-ups one by one until you reach five.', `for (let i = 1; i <= 5; i++) {
  console.log("Push-up " + i);
}`, 'x:1~i=1~Start at 1|2~i=1~Print Push-up 1|1~i=2~Add 1 and check again|2~i=2~Print Push-up 2|1~i=6~6 is more than 5, so stop', {try:'Print the 7 times table.'}),
L('Functions', 'A function is a small machine. You give it input, it does work, and gives back output.', 'A mixer: put fruit in, get juice out.', `function makeJuice(fruit) {
  return fruit + " juice";
}
console.log(makeJuice("Mango"));
console.log(makeJuice("Apple"));`, 'f:Input: Mango>Function makeJuice works>Output: Mango juice', {try:'Write a function that adds two numbers.'}),
L('Arrays and objects', 'An array is a list in order. An object keeps details with names, like name and age.', 'Array: a queue of people. Object: one person ID card.', `const fruits = ["Mango", "Banana", "Guava"];
const student = { name: "Asha", marks: 81 };
console.log(fruits[0]);
console.log(student.name, student.marks);
console.log(fruits.map(f => f.toUpperCase()));`, 'c:Mango Banana Guava;0:fruits[0] is Mango. Counting starts at 0;1:fruits[1] is Banana;2:fruits[2] is Guava', {try:'Add "Apple" using fruits.push("Apple").'}),
L('The DOM: change the page', 'DOM means the page as objects. JavaScript can find an element and change its text or color when you click.', 'A remote control that changes your TV.', `<h2 id="msg">Press the button</h2>
<button id="btn">Press me</button>
<script>
  let count = 0;
  document.getElementById("btn").onclick = () => {
    count++;
    document.getElementById("msg").textContent = "Clicked " + count + " times";
  };
</script>`, 'f:You click the button>JavaScript hears the click>It finds the heading>It changes the words', {run:'html', try:'Also change the heading color on click.'}),
L('Promises and async', 'Some work takes time, like loading data. async and await let the code wait without freezing the page.', 'You order chai, chat with friends, and drink when it is ready.', `function makeChai() {
  return new Promise(done => setTimeout(() => done("Chai is ready"), 800));
}
async function main() {
  console.log("Order placed");
  const msg = await makeChai();
  console.log(msg);
}
main();`, 'f:Order placed>Wait 0.8 seconds, other work can run>Chai is ready', {try:'Change 800 to 2000 and feel the wait.'}),
L('Project: to-do list', 'Join arrays, functions and the DOM. Type a task, press Add, and it appears in your list.', 'Your shopping list, but it lives in the browser.', `<input id="task" placeholder="New task">
<button id="add">Add</button>
<ul id="list"></ul>
<script>
  const input = document.getElementById("task");
  document.getElementById("add").onclick = () => {
    if (input.value === "") return;
    const li = document.createElement("li");
    li.textContent = input.value;
    li.onclick = () => li.remove();
    document.getElementById("list").append(li);
    input.value = "";
  };
</script>`, 'f:Read what you typed>Make a new list item>Add it to the list>Click an item to remove it', {run:'html', try:'Cross out the task instead of removing it.'}),
],
react: [
L('Why React?', 'React helps you build a page from small reusable pieces called components. When data changes, React updates the screen for you.', 'LEGO blocks: build small pieces, join them into a house.', `function Hello() {
  return <h1>Hello, React!</h1>;
}`, 'r:App(Navbar,CourseList(Card,Card,Card),Footer)'),
L('Components and JSX', 'A component is a function that returns JSX. JSX looks like HTML but lives inside JavaScript.', 'A rubber stamp: make once, use many times.', `function Card() {
  return <div className="card">Course</div>;
}
function App() {
  return (<><Card /><Card /><Card /></>);
}`, 'f:Write Card once>Use it three times>React draws three cards', {out:'Three boxes, each saying Course'}),
L('Props', 'Props are inputs you give to a component. The same component can show different data.', 'Same wedding card design, different guest names.', `function Card({ title }) {
  return <h3>{title}</h3>;
}
<Card title="Python" />
<Card title="SQL" />`, 'f:Parent has the data>Passes title as a prop>Card shows that title', {out:'Python\nSQL'}),
L('State', 'State is memory inside a component. When you change state with its set function, the screen updates by itself.', 'A cricket scoreboard changes when a run is scored.', `const [runs, setRuns] = useState(0);

<button onClick={() => setRuns(runs + 1)}>
  Runs: {runs}
</button>`, 'o:Click the button>setRuns saves new value>React draws again>Screen shows new score'),
L('Effects and data', 'useEffect runs code after the screen is drawn. Use it to load data from a server.', 'After you sit in the restaurant, the waiter brings water.', `useEffect(() => {
  fetch("/api/courses")
    .then(res => res.json())
    .then(setCourses);
}, []);`, 'f:Page appears>Effect runs once>Ask server for courses>Save in state>List appears'),
L('Project: course tracker', 'Make a list of courses. Each has a tick box. Show how many are finished.', 'A homework checklist on your wall.', `const [done, setDone] = useState([]);
const toggle = id => setDone(
  done.includes(id) ? done.filter(x => x !== id) : [...done, id]
);
return <p>{done.length} courses finished</p>;`, 'f:Keep done list in state>Tick a course>Add or remove its id>Count updates'),
],
node: [
L('What is Node.js?', 'Node.js runs JavaScript outside the browser, on a server. The server answers requests from apps and websites.', 'A shop keeper who is always ready for the next customer.', `// save as app.js, then run:  node app.js
console.log("My server code is running");`, 'f:App sends a request>Node server receives it>Server does the work>Sends a reply', {out:'My server code is running'}),
L('Your first server', 'Express is a helper library. It lets you make a server in a few lines.', 'A reception desk that listens for visitors.', `const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("Namaste"));
app.listen(3000);`, 'f:Visit localhost:3000>Express matches "/">Runs your function>Browser shows Namaste', {out:'Browser at localhost:3000 shows: Namaste'}),
L('Routes and REST', 'A route is an address plus an action. GET reads, POST creates, PUT updates, DELETE removes.', 'Library: see books, add a book, edit a card, remove a book.', `app.get("/notes", listNotes);
app.post("/notes", addNote);
app.put("/notes/:id", editNote);
app.delete("/notes/:id", removeNote);`, 't:Method,Meaning,Example/GET,Read,Show notes/POST,Create,Add note/PUT,Update,Edit note/DELETE,Remove,Delete note;1:GET only reads;2:POST makes new data;4:DELETE removes it'),
L('Middleware', 'Middleware is a step that runs before your route. It can log, check login, or read JSON.', 'Security check at the gate before entering college.', `app.use(express.json());
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});`, 'f:Request arrives>Logger writes it down>JSON reader opens the body>Route answers'),
L('Database and login', 'A database keeps data even after the server stops. A JWT is a signed pass that proves who you are.', 'A cinema ticket: show it and you can enter.', `const token = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);`, 'f:User sends password>Server checks it>Server gives a token>User sends token next time>Server trusts it'),
L('Project: notes API', 'Build routes to add, read and delete notes. Test them, then put the server online.', 'Your own digital notebook that others apps can use.', `let notes = [];
app.post("/notes", (req, res) => {
  const note = { id: Date.now(), text: req.body.text };
  notes.push(note);
  res.status(201).json(note);
});
app.get("/notes", (req, res) => res.json(notes));`, 'f:Make the routes>Test with a tool>Add a database>Add login>Deploy online'),
],
}
