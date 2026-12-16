import { L } from './make.js'

export default {
sql: [
L('What is a database?', 'A database keeps data in tables. A table has rows and columns. SQL is the language to ask it questions.', 'An attendance register: one row for each student.', `SELECT * FROM students;`, 't:name,branch,marks/Asha,CSE,81/Ravi,ECE,67/Meena,CSDS,92;1:One row is one student;2:This row is another student;1,2,3:SELECT * shows every row and column', {try:'Change * to name, marks.'}),
L('Choose columns', 'SELECT picks the columns you want. FROM says which table.', 'Asking only for names, not the whole form.', `SELECT name, city FROM students;`, 'f:Look in students table>Keep name and city>Show the result', {try:'Show only the branch column.'}),
L('Filter with WHERE', 'WHERE keeps only the rows that match your rule.', 'A sieve keeps only the big grains.', `SELECT name, marks
FROM students
WHERE marks > 70;`, 't:name,marks/Asha,81/Ravi,67/Meena,92/Kiran,55;1,3:Only marks above 70 stay', {try:"Find students from 'Ongole'."}),
L('Sort and limit', 'ORDER BY sorts the rows. DESC means biggest first. LIMIT shows only a few.', 'A rank list on the notice board.', `SELECT name, marks
FROM students
ORDER BY marks DESC
LIMIT 3;`, 'g:Meena=92,Asha=81,Divya=74', {try:'Show the lowest two marks.'}),
L('Join two tables', 'Data often sits in two tables. JOIN connects rows that share an id.', 'Matching a student roll number with the fee receipt.', `SELECT students.name, fees.paid
FROM students
JOIN fees ON students.id = fees.student_id;`, 'f:students table has id>fees table has student_id>Match equal ids>One combined row', {try:'Use LEFT JOIN. Who has no fee record?'}),
L('Count and group', 'COUNT, AVG and SUM do maths. GROUP BY does it separately for each group.', 'Counting students in each branch.', `SELECT branch, COUNT(*) AS total, AVG(marks) AS average
FROM students
GROUP BY branch;`, 'g:CSE=2,CSDS=2,ECE=1', {try:'Group by city.'}),
L('HAVING', 'WHERE filters rows before grouping. HAVING filters groups after grouping.', 'First remove absent students, then pick classes with many present.', `SELECT branch, COUNT(*) AS total
FROM students
GROUP BY branch
HAVING COUNT(*) > 1;`, 'f:All rows>WHERE filters rows>GROUP BY makes groups>HAVING filters groups', {try:'Show branches with average marks above 70.'}),
L('Subqueries', 'A query inside another query. The inner one runs first.', 'First find the class average, then find who is above it.', `SELECT name, marks
FROM students
WHERE marks > (SELECT AVG(marks) FROM students);`, 'f:Inner query: average is 73.8>Outer query: marks above 73.8>Asha, Meena, Divya', {try:'Find the student with the highest marks.'}),
L('Project: college records', 'Make your own table, add rows, change them, then report.', 'Building your own class register.', `CREATE TABLE books (title TEXT, price INTEGER);
INSERT INTO books VALUES ('C Basics', 300), ('SQL Easy', 250);
UPDATE books SET price = 200 WHERE title = 'SQL Easy';
SELECT * FROM books;`, 'f:CREATE TABLE>INSERT rows>UPDATE a row>SELECT the report', {try:'Delete a row using DELETE FROM books WHERE ...'}),
],
'python-data': [
L('What is data analysis?', 'It means looking at data to find useful answers. We collect, clean, study and show it.', 'A doctor reads your reports to find the problem.', `marks = [81, 67, 92, 55]
average = sum(marks) / len(marks)`, 'f:Collect data>Clean it>Study it>Show the answer', {out:'average is 73.75'}),
L('NumPy arrays', 'NumPy is a library for fast maths on many numbers at once.', 'Stamping 100 papers with one big stamp.', `import numpy as np
a = np.array([10, 20, 30])
print(a * 2)
print(a.mean())`, 'c:10 20 30;0,1,2:a * 2 works on every item together', {out:'[20 40 60]\n20.0'}),
L('DataFrames', 'pandas keeps data as a table called a DataFrame.', 'An Excel sheet inside Python.', `import pandas as pd
df = pd.DataFrame({"team": ["CSK", "MI"], "points": [18, 14]})
print(df[df.points > 15])`, 't:team,points/CSK,18/MI,14;1:Only rows with more than 15 points', {out:'  team  points\n0  CSK      18'}),
L('Cleaning data', 'Real data has empty cells, copies and wrong values. Clean it before you trust it.', 'Removing stones from rice before cooking.', `df = df.drop_duplicates()
df = df.dropna()
df["city"] = df["city"].str.strip().str.title()`, 'f:Remove copies>Remove empty rows>Fix spaces and capital letters>Data is clean'),
L('Grouping', 'groupby splits rows into groups and calculates for each group.', 'Sorting clothes by colour, then counting each pile.', `df.groupby("team")["runs"].sum()`, 'g:CSK=182,MI=165,RCB=201'),
L('Project: season report', 'Load match data, clean it, group by team and draw a chart. Write three findings.', 'Making a cricket season summary for friends.', `df = pd.read_csv("matches.csv")
wins = df["winner"].value_counts()
wins.plot(kind="bar")`, 'f:Load the file>Clean>Count wins>Draw chart>Write what you found'),
],
stats: [
L('Average, middle and most', 'Mean is the average. Median is the middle value. Mode is the most common value.', 'Usual travel time to college.', `marks = [40, 50, 50, 60, 100]
mean = sum(marks) / len(marks)
median = sorted(marks)[len(marks) // 2]
mode = max(set(marks), key=marks.count)
print(mean, median, mode)`, 'c:40 50 50 60 100;0,1,2,3,4:Mean: add all and divide by 5 = 60;2:Median: the middle one = 50;1,2:Mode: 50 comes twice'),
L('Spread', 'Spread shows how far values are from each other. Standard deviation is a common measure.', 'Two batsmen with the same average: one steady, one up and down.', `def spread(x):
    m = sum(x) / len(x)
    return (sum((v - m) ** 2 for v in x) / len(x)) ** 0.5

print(spread([50, 50, 50]))
print(spread([10, 50, 90]))`, 'v:Steady=48,50,52,small spread|Up and down=5,100,45,big spread'),
L('Probability', 'Probability tells how likely something is, from 0 to 1.', 'Tossing a coin: heads has a chance of one half.', `import random
heads = 0
for i in range(1000):
    if random.random() < 0.5:
        heads += 1
print(heads / 1000)`, 'g:1 dice face=17,Even number=50,Heads=50,Sure event=100'),
L('Normal distribution', 'Many things cluster around the middle with fewer at both ends. The shape looks like a bell.', 'Heights of students in a college.', `# about 68% of values lie within 1 standard deviation
mean, sd = 165, 7
print(mean - sd, "to", mean + sd)`, 'g:144=2,151=14,158=34,165=40,172=34,179=14,186=2'),
L('Sampling and testing', 'We cannot ask everyone, so we study a sample. A test checks whether a difference is real or just luck.', 'Taste one spoon of sambar to judge the pot.', `import random
people = list(range(1, 101))
sample = random.sample(people, 10)
print(sample)`, 'f:Make a guess (no difference)>Collect a sample>Measure the difference>Very unlikely by luck? Reject the guess'),
L('Project: A/B test', 'Show two designs to two groups. Compare how many clicked.', 'Two tea recipes: which one sells more?', `a_clicks, a_views = 40, 1000
b_clicks, b_views = 55, 1000
print("A:", a_clicks / a_views * 100, "%")
print("B:", b_clicks / b_views * 100, "%")`, 'g:Design A=40,Design B=55'),
],
dataviz: [
L('Why charts?', 'Eyes understand pictures faster than rows of numbers.', 'A map is easier than written directions.', ``, 'g:Jan=20,Feb=35,Mar=30,Apr=55'),
L('Choosing a chart', 'Bars compare things. Lines show change over time. Scatter shows a link between two numbers.', 'Different tools for different jobs.', ``, 't:Question,Best chart/Which is biggest?,Bar/How did it change?,Line/Are two things linked?,Scatter;1:Comparing: use bars;2:Time: use a line;3:Relation: use dots'),
L('Colour', 'Use one strong colour for what matters and grey for the rest.', 'A highlighter pen marks only key lines.', ``, 'v:Good=one highlight colour,easy to read,same meaning everywhere|Bad=rainbow colours,hard to read,colour means nothing'),
L('Labels', 'Add a clear title, axis names and units. The reader should not have to guess.', 'A signboard tells the place name and distance.', ``, 'f:Title says the message>Name both axes>Add units>Label key values'),
L('Honest dashboards', 'Start bar charts at zero. Put the most important number first.', 'A car dashboard shows speed in the middle.', ``, 'v:Honest=bars start at zero,same scale,clear source|Misleading=cut axis,changed scale,no source'),
L('Project: one-page report', 'Pick one question. Make two charts that answer it. Write one sentence under each.', 'A school progress report on one sheet.', ``, 'f:Ask a question>Get the data>Draw two charts>Write the answer>Share it'),
],
}
