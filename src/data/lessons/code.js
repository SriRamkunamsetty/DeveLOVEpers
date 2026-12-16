import { L } from './make.js'

export default {
python: [
L('Your first program', 'Python is a language that reads almost like English. print shows things on the screen.', 'Like speaking: print means "say this".', `print("Hello!")
print(10 + 5)`, 'f:Write print("Hello!")>Press Run>Computer shows Hello!', {try:'Print your name and your city.'}),
L('Variables and types', 'A variable is a name for a value. Text is called a string. Whole numbers are int. Decimal numbers are float.', 'Name tags on bags.', `name = "Sri"
age = 20
price = 49.5
print(name, age, price)
print(type(age))`, 'b:name="Sri" (text)|age=20 (int)|price=49.5 (float)', {try:'Add your college name as a new variable.'}),
L('If, else and loops', 'if makes a choice. for repeats. The spaces at the start of a line are important in Python.', 'Check every bag at the gate, one by one.', `marks = [35, 72, 90]
for m in marks:
    if m >= 40:
        print(m, "Pass")
    else:
        print(m, "Fail")`, 'x:2~m=35~Take the first mark|3~m=35~35 is less than 40|6~m=35~Print 35 Fail|2~m=72~Take the next mark|4~m=72~Print 72 Pass', {try:'Add more marks to the list.'}),
L('Lists and dictionaries', 'A list keeps items in order. A dictionary keeps pairs: a key and its value.', 'List: train coaches. Dictionary: phone contacts.', `fruits = ["mango", "banana"]
fruits.append("guava")
phone = {"Asha": "98480", "Ravi": "90000"}
print(fruits)
print(phone["Asha"])`, 'c:mango banana guava;0:fruits[0] is mango;2:append adds guava at the end', {try:'Add your friend to the phone dictionary.'}),
L('Functions', 'def makes a function. Write the steps once, then call it again and again.', 'A recipe card you can use every day.', `def area(length, width):
    return length * width

print(area(5, 3))
print(area(10, 2))`, 'f:Call area(5, 3)>length is 5, width is 3>Multiply them>Return 15', {try:'Write a function that finds the bigger of two numbers.'}),
L('Errors and safety', 'Programs can fail. try and except catch the error, so your program does not crash.', 'A helmet: you hope you do not fall, but you are ready.', `def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Cannot divide by zero"

print(divide(10, 2))
print(divide(5, 0))`, 'f:Try the risky line>Did it fail?>No: return the answer>Yes: except block handles it', {try:'Call divide with your own numbers.'}),
L('Classes and objects', 'A class is a plan. An object is a real thing made from that plan.', 'A house drawing is the class. Each built house is an object.', `class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def result(self):
        return "Pass" if self.marks >= 40 else "Fail"

a = Student("Asha", 81)
print(a.name, a.result())`, 'r:Student_class(Asha_marks_81,Ravi_marks_35)', {try:'Make a second student and print the result.'}),
L('Files', 'Programs can save data in files. with open closes the file for you.', 'Writing in a diary and reading it later.', `with open("diary.txt", "w") as f:
    f.write("I learned Python today")

with open("diary.txt") as f:
    print(f.read())`, 'f:Open file for writing>Write the text>Close it>Open again and read', {run:false, out:'I learned Python today'}),
L('Project: expense tracker', 'Keep your daily spending in a list, then find the total and the biggest spend.', 'Your pocket money notebook.', `spends = [("tea", 15), ("bus", 30), ("book", 250)]

total = 0
for item, amount in spends:
    total += amount

biggest = max(spends, key=lambda s: s[1])
print("Total:", total)
print("Biggest:", biggest[0])`, 'g:tea=15,bus=30,book=250', {try:'Add more items and run again.'}),
],
'c-prog': [
L('Your first C program', 'Every C program starts from main. printf prints text. A compiler turns your code into a program.', 'Translator: you speak English, computer hears machine language.', String.raw`#include <stdio.h>

int main() {
    printf("Hello!\n");
    return 0;
}`, 'f:Write code>Compiler checks it>Makes a program file>Run the program', {out:'Hello!'}),
L('Types and input', 'In C you must say the type of each variable. int for whole numbers, float for decimals, char for one letter. scanf reads input.', 'Different containers for milk, rice and pickle.', String.raw`int age;
float cgpa = 8.5;
scanf("%d", &age);
printf("Age %d, CGPA %.1f\n", age, cgpa);`, 'b:int age=20|float cgpa=8.5|char grade=A', {out:'(you type 20)\nAge 20, CGPA 8.5'}),
L('Control flow', 'if chooses a path. for and while repeat work.', 'Traffic light: red stop, green go.', String.raw`int sum = 0;
for (int i = 1; i <= 3; i++) {
    sum = sum + i;
}
printf("%d\n", sum);`, 'x:1~sum=0~Start with zero|3~sum=1, i=1~Add 1|3~sum=3, i=2~Add 2|3~sum=6, i=3~Add 3|5~sum=6~Print 6', {out:'6'}),
L('Functions', 'A function does one job. Declare its return type and the type of each input.', 'A tailor: give cloth, get shirt.', String.raw`int add(int a, int b) {
    return a + b;
}

int main() {
    printf("%d\n", add(4, 5));
}`, 'f:main calls add(4, 5)>a is 4, b is 5>add returns 9>main prints 9', {out:'9'}),
L('Pointers', 'A pointer keeps the address of a variable, not the value. & gives the address. * reads the value at that address.', 'A paper with the address of your friend written on it.', String.raw`int x = 10;
int *p = &x;
*p = 25;
printf("%d\n", x);`, 'x:1~x=10~x holds 10|2~x=10, p=address of x~p points to x|3~x=25, p=address of x~Change x through p|4~x=25~Print 25', {out:'25'}),
L('Project: contact manager', 'A struct groups related data. Keep many contacts in an array of structs.', 'A phone book with name and number on each line.', String.raw`struct Contact { char name[30]; char phone[15]; };

struct Contact list[100] = { {"Asha", "98480"} };
printf("%s - %s\n", list[0].name, list[0].phone);`, 'f:Make the struct>Add a contact>Show all>Search by name>Delete one', {out:'Asha - 98480'}),
],
java: [
L('Hello Java', 'Java code lives inside classes. The main method is where the program starts. The same code runs on many computers.', 'One charger that fits every phone.', String.raw`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello!");
    }
}`, 'f:Write Main.java>javac makes bytecode>JVM runs it on any computer', {out:'Hello!'}),
L('Classes and objects', 'A class describes data and actions. new makes an object from it.', 'A cookie cutter and many cookies.', String.raw`class Dog {
    String name;
    void bark() { System.out.println(name + " says woof"); }
}
Dog d = new Dog();
d.name = "Tommy";
d.bark();`, 'r:Dog_class(Tommy,Rocky,Bruno)', {out:'Tommy says woof'}),
L('Inheritance', 'A child class gets the fields and methods of a parent class using extends.', 'A child gets features from parents.', String.raw`class Animal { void eat() { System.out.println("Eating"); } }
class Cat extends Animal { void meow() { System.out.println("Meow"); } }

Cat c = new Cat();
c.eat();
c.meow();`, 'r:Animal(Cat,Dog,Cow)', {out:'Eating\nMeow'}),
L('Interfaces', 'An interface is a promise. Any class that implements it must write those methods.', 'Every TV remote promises an ON button.', String.raw`interface Shape { double area(); }

class Square implements Shape {
    public double area() { return 4 * 4; }
}
System.out.println(new Square().area());`, 'v:Interface=says what to do,no body,a promise|Class=says how to do it,has code,keeps the promise', {out:'16.0'}),
L('Exceptions', 'An exception is an error while running. try and catch handle it safely.', 'A spare tyre in the car.', String.raw`try {
    int x = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
}`, 'f:Run code in try>Error happens>Jump to catch>Program keeps running', {out:'Cannot divide by zero'}),
L('Project: library system', 'Collections like ArrayList and HashMap keep many objects. Use them to add, issue and return books.', 'The register at your college library.', String.raw`Map<String, Boolean> books = new HashMap<>();
books.put("Java Basics", true);
books.put("Java Basics", false);   // issued
System.out.println(books.get("Java Basics"));`, 'f:Add books>Issue a book>Mark not available>Return it>Mark available', {out:'false'}),
],
dsa: [
L('What is fast code?', 'We count how many steps code takes when data grows. This is called time complexity, written with Big O.', 'Finding a friend: ask one person, or ask everyone in the hall.', `items = [4, 8, 15, 16, 23, 42]
print(items[0])        # one step: O(1)

steps = 0
for x in items:        # n steps: O(n)
    steps += 1
print(steps)`, 'g:O(1)=1,O(log n)=7,O(n)=100,O(n log n)=664'),
L('Arrays and hashing', 'An array finds items by position. A hash map finds items by name, almost instantly.', 'Roll number list against a contact search.', `nums = [2, 7, 11, 15]
target = 9
seen = {}
for i, n in enumerate(nums):
    if target - n in seen:
        print(seen[target - n], i)
    seen[n] = i`, 'x:3~seen={}~Start with an empty map|7~i=0, n=2~Remember 2 is at 0|5~i=1, n=7~Is 9 - 7 = 2 already seen? Yes|6~i=1, n=7~Print 0 1'),
L('Stacks and queues', 'A stack removes the last item first. A queue removes the first item first.', 'Stack of plates. Queue at a ticket counter.', `stack = []
stack.append("A")
stack.append("B")
print(stack.pop())    # B

queue = ["A", "B"]
print(queue.pop(0))   # A`, 'v:Stack=last in first out,undo button,plates|Queue=first in first out,ticket line,printer jobs'),
L('Binary search and trees', 'In a sorted list, check the middle and throw away half. Trees use the same idea.', 'Finding a word in a dictionary book.', `def search(a, x):
    low, high = 0, len(a) - 1
    while low <= high:
        mid = (low + high) // 2
        if a[mid] == x:
            return mid
        if a[mid] < x:
            low = mid + 1
        else:
            high = mid - 1
    return -1

print(search([3, 7, 9, 12, 18, 25], 18))`, 'c:3 7 9 12 18 25;2:Middle is 9. 18 is bigger, so go right;4:Middle is now 18. Found at position 4'),
L('Graphs', 'A graph has points and lines between them. Breadth first search visits near points first.', 'Friends of friends on social media.', `graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}
queue, seen = ["A"], ["A"]
while queue:
    node = queue.pop(0)
    for nxt in graph[node]:
        if nxt not in seen:
            seen.append(nxt)
            queue.append(nxt)
print(seen)`, 'r:A(B(D),C)'),
L('Dynamic programming', 'Solve small problems once, save the answers, and reuse them for bigger problems.', 'Remembering 12 x 12 so you do not count again.', `def stairs(n):
    a, b = 1, 1
    for i in range(n - 1):
        a, b = b, a + b
    return b

print(stairs(5))   # ways to climb 5 stairs`, 'c:1 2 3 5 8;0:1 stair: 1 way;1:2 stairs: 2 ways;2:3 stairs: 1 + 2 = 3;3:4 stairs: 2 + 3 = 5;4:5 stairs: 3 + 5 = 8'),
],
}
