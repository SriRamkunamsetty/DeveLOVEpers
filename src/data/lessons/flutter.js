import { L } from './make.js'

export default {
  flutter: [
    L('Set up Flutter and run a starter app',
      'Flutter is a toolkit for making apps. Dart is the language you write them in. Flutter includes the Dart tools. An emulator acts like a phone on your computer.',
      'You can run a first app on an Android emulator, then change a label and see it update.',
      `# Install the Flutter SDK and an editor using the official setup guide.
flutter doctor
flutter create habit_tracker
cd habit_tracker
flutter run
# Edit lib/main.dart and use hot reload while the app is running.`,
      'f:Install Flutter>Check setup with doctor>Create project>Run on a device>Edit main.dart',
      { try: 'Choose a connected device or emulator when prompted. On macOS, an iOS simulator also needs Xcode setup.',
        links: [['Install Flutter', 'https://docs.flutter.dev/get-started/install'], ['Dart language guide', 'https://dart.dev/language']] }),
    L('Dart values, types and text',
      'A variable holds a value. final means you set it once. var lets the value change. Dart can infer the type or you can write the type yourself.',
      'A delivery app stores a customer name and the current parcel count.',
      `void main() {
  final String customer = 'Asha';
  var parcels = 2;
  final double weight = 3.5;
  parcels += 1;
  print('$customer has $parcels parcels');
  print(weight);
}`, 'b:customer=Asha|parcels=2 then 3|weight=3.5',
      { out: 'Asha has 3 parcels\n3.5', try: 'Run this in DartPad. Change the count and predict the output.' }),
    L('Decisions and loops in Dart',
      'An if chooses between actions. A for loop visits each item in a list. A switch can choose from several cases.',
      'A café app can tell a customer when an order is ready and list its drinks.',
      `void main() {
  final drinks = ['Tea', 'Coffee'];
  final ready = true;
  print(ready ? 'Pick up' : 'Wait');
  for (final drink in drinks) {
    print(drink);
  }
  final size = 'M';
  final price = switch (size) {
    'S' => 60,
    'M' => 80,
    _ => 100,
  };
  print(price);
}`, 'f:Check ready>Print pickup>Visit each drink>Choose price',
      { try: 'Set ready to false and size to S. The switch expression needs Dart 3 or later.' }),
    L('Functions and named parameters',
      'A function performs a named action. Parameters are the values it takes. Named parameters let the caller say which value goes where.',
      'A basket can calculate a total using a price and a quantity.',
      `int total(int price, {int quantity = 1}) {
  return price * quantity;
}

void main() {
  print(total(80, quantity: 3));
  print(total(50));
}`, 'f:Receive price and quantity>Multiply values>Return total',
      { out: '240\n50', try: 'Add a discount parameter and keep the final total at zero or above.' }),
    L('Missing values and null safety',
      'A type ending in ? can contain null, meaning no value. The ?. operator only calls a method when a value exists. The ?? operator supplies a fallback.',
      'A profile can greet a guest until a display name is available.',
      `String greeting(String? name) {
  final trimmed = name?.trim();
  final label = (trimmed == null || trimmed.isEmpty) ? 'Guest' : trimmed;
  return 'Hello, $label';
}

void main() {
  print(greeting(null));
  print(greeting('  Mira  '));
}`, 'f:Read optional name>Trim when present>Choose a fallback>Show greeting',
      { out: 'Hello, Guest\nHello, Mira', try: 'Try null, an empty string and a string of spaces.' }),
    L('Lists, where and map',
      'A List holds items in order. where keeps matching items and map changes each item into a new value. toList makes a new list from the result.',
      'A study app can show only the titles of unfinished tasks.',
      `class Task {
  final String title;
  final bool done;
  const Task(this.title, {this.done = false});
}

void main() {
  const tasks = [
    Task('Read', done: true),
    Task('Practice'),
    Task('Review'),
  ];
  final open = tasks.where((task) => !task.done).map((task) => task.title).toList();
  print(open);
}`, 'f:Start with tasks>Keep unfinished tasks>Read their titles>Show labels',
      { out: '[Practice, Review]', try: 'Sort the titles with sort() on the new list.' }),
    L('Classes and immutable data',
      'A class describes the values and actions of an object. A constructor creates it. final fields cannot be reassigned after creation.',
      'A recipe card contains a title and serving count. A changed count can be represented by a new card.',
      `class Recipe {
  final String title;
  final int servings;
  const Recipe({required this.title, required this.servings});

  Recipe withServings(int count) => Recipe(title: title, servings: count);
}

void main() {
  const recipe = Recipe(title: 'Lemon rice', servings: 2);
  final familyRecipe = recipe.withServings(4);
  print(familyRecipe.title + ': ' + familyRecipe.servings.toString());
}`, 'v:Original=title: Lemon rice,servings: 2|New value=title: Lemon rice,servings: 4',
      { try: 'Add a preparation time and return a new Recipe when it changes.' }),
    L('Futures, async and streams',
      'A Future represents one result that arrives later. await pauses an async function until the result is ready. A Stream can send several values over time.',
      'A timetable can wait for departures, while a live counter sends a new value every second.',
      `Future<List<String>> loadMenu() async {
  await Future<void>.delayed(const Duration(milliseconds: 500));
  return ['Idli', 'Dosa'];
}

Stream<int> countUp() async* {
  for (var i = 1; i <= 3; i++) {
    await Future<void>.delayed(const Duration(seconds: 1));
    yield i;
  }
}

Future<void> main() async {
  print(await loadMenu());
  await for (final count in countUp()) {
    print(count);
  }
}`, 'o:Start work>Wait without blocking>Receive a value>Continue for the next value',
      { try: 'Change the delay and the number of counts. Notice that a Future finishes once and the Stream yields repeatedly.' }),
    L('Your first Flutter widget',
      'Widgets describe what appears on screen. MaterialApp sets up a Material app. Scaffold provides the screen structure, and Text displays words.',
      'A welcome screen can show an app title and a message.',
      `// Replace lib/main.dart in the starter project.
import 'package:flutter/material.dart';

void main() => runApp(const WelcomeApp());

class WelcomeApp extends StatelessWidget {
  const WelcomeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Study planner')),
        body: const Center(child: Text('Welcome!')),
      ),
    );
  }
}`, 'f:main starts app>MaterialApp creates app>Scaffold holds screen>Text shows message',
      { try: 'Change the title and message. Save the file and use hot reload to see the changes.' }),
    L('Lay out screens with constraints',
      'Row places children side by side. Column stacks them. Parents give children space limits; Expanded lets a child fill available space inside a Row or Column.',
      'A ticket card can put a route above a row with time and platform.',
      `// Inside build() with material.dart imported:
Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [
    const Text('Central to Airport'),
    Row(
      children: [
        const Text('10:30'),
        const SizedBox(width: 16),
        const Expanded(child: Text('Platform 2')),
      ],
    ),
  ],
)`, 'v:Column=Route,Details row|Row=Time,Platform',
      { try: 'Add a second card. Put a long route name inside Expanded and use a scroll view when the screen is too tall.' }),
    L('Stateful widgets and user actions',
      'A StatelessWidget describes a screen from its inputs. A StatefulWidget can hold changing state. setState tells Flutter to rebuild after a change.',
      'A visit counter increases when someone taps Add.',
      `// Replace lib/main.dart to run this small app.
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: CounterPage()));

class CounterPage extends StatefulWidget {
  const CounterPage({super.key});
  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int count = 0;
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(child: Text('Visits: $count')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => setState(() => count++),
        child: const Icon(Icons.add),
      ),
    );
  }
}`, 'o:Show count>User taps Add>setState changes count>Flutter rebuilds',
      { try: 'Add a button that subtracts one without going below zero.' }),
    L('Build scrolling lists',
      'ListView.builder creates visible rows as they are needed. The builder receives an index so it can find the matching item.',
      'A library screen can show hundreds of books without building every row at once.',
      `// Inside build() with material.dart imported:
final books = ['Dune', 'The Hobbit', 'A Brief History'];
return ListView.builder(
  itemCount: books.length,
  itemBuilder: (context, index) {
    return ListTile(
      key: ValueKey(books[index]),
      title: Text(books[index]),
    );
  },
);`, 'f:Receive books>Ask for a row>Read the item at index>Show visible row',
      { try: 'Use a unique ID for each ValueKey if titles can repeat. Add a subtitle with the author.' }),
    L('Forms and validation',
      'A Form groups input fields. A validator returns a message when input needs changing and null when it is valid. A controller holds the field value.',
      'A habit form can ask for a name and explain when the name is empty.',
      `// Inside a State class; import material.dart.
final formKey = GlobalKey<FormState>();
final nameController = TextEditingController();

@override
void dispose() {
  nameController.dispose();
  super.dispose();
}

@override
Widget build(BuildContext context) {
  return Form(
    key: formKey,
    child: Column(children: [
      TextFormField(
        controller: nameController,
        decoration: const InputDecoration(labelText: 'Habit name'),
        validator: (value) => value == null || value.trim().isEmpty
            ? 'Enter a name' : null,
      ),
      ElevatedButton(
        onPressed: () {
          if (formKey.currentState!.validate()) {
            final name = nameController.text.trim();
            ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Saved $name')));
          }
        },
        child: const Text('Save'),
      ),
    ]),
  );
}`, 'f:Enter a name>Validate the form>Show an error or accept>Give feedback',
      { try: 'Place this State in a StatefulWidget. Add a second field and dispose of any controller you create.' }),
    L('Navigate between screens',
      'Navigator keeps a stack of screens. push opens a new route and pop returns to the previous one. Pass the data a detail screen needs through its constructor.',
      'A book list can open a detail page, and Back returns to the list.',
      `// With material.dart imported:
class BookPage extends StatelessWidget {
  const BookPage({super.key});
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: ElevatedButton(
        onPressed: () => Navigator.of(context).push(
          MaterialPageRoute<void>(builder: (_) => const BookDetail(title: 'Dune')),
        ),
        child: const Text('Open Dune'),
      ),
    );
  }
}

class BookDetail extends StatelessWidget {
  final String title;
  const BookDetail({super.key, required this.title});
  @override
  Widget build(BuildContext context) {
    return Scaffold(appBar: AppBar(title: Text(title)), body: Center(child: Text(title)));
  }
}`, 'f:Open book list>Push detail route>Display book title>Back pops route',
      { try: 'Set BookPage as the home of MaterialApp. Open details from a list item and pass its title.' }),
    L('Fetch and decode JSON',
      'JSON is a text format for sending values. An HTTP client can request it, and jsonDecode turns it into Dart values. Handle waiting, empty data and failures in your screen.',
      'A reading app can request sample book titles from a public demo service.',
      `// In the Flutter project: flutter pub add http
import 'dart:convert';
import 'package:http/http.dart' as http;

class BookRepository {
  Future<List<String>> titles() async {
    final response = await http.get(
      Uri.https('jsonplaceholder.typicode.com', '/posts'),
    );
    if (response.statusCode != 200) {
      throw Exception('Could not load sample posts');
    }
    final rows = jsonDecode(response.body) as List<dynamic>;
    return rows.map((row) => (row as Map<String, dynamic>)['title'] as String).toList();
  }
}`, 'f:Screen requests titles>Repository fetches JSON>Decode title fields>Render result',
      { try: 'The demo service returns sample posts. Call titles() once from a state owner, then display loading, success or an error with a retry action.' }),
    L('Persist small settings locally',
      'Local storage keeps values after an app closes. Shared preferences suits small settings such as a chosen display mode. Use a database for larger collections and queries.',
      'A study app can remember whether the user chose a compact layout.',
      `// In the Flutter project: flutter pub add shared_preferences
import 'package:shared_preferences/shared_preferences.dart';

class LayoutSettings {
  final SharedPreferencesAsync prefs = SharedPreferencesAsync();

  Future<void> saveCompact(bool value) async {
    await prefs.setBool('compact', value);
  }

  Future<bool> readCompact() async {
    return await prefs.getBool('compact') ?? false;
  }
}`, 'f:Choose compact layout>Save preference>Close and reopen app>Read saved value',
      { try: 'Load the setting when your screen starts and update it when the user switches the layout. Keep a default for the first launch.' }),
    L('Manage shared state',
      'A state owner stores a value and tells listeners when it changes. ChangeNotifier can notify widgets; ListenableBuilder rebuilds the part that listens.',
      'Two screens can share the number of items in a basket.',
      `// With material.dart imported:
class BasketModel extends ChangeNotifier {
  int _count = 0;
  int get count => _count;

  void add() {
    _count++;
    notifyListeners();
  }
}

class BasketView extends StatelessWidget {
  final BasketModel model;
  const BasketView({super.key, required this.model});

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: model,
      builder: (context, child) => ElevatedButton(
        onPressed: model.add,
        child: Text('Items: ' + model.count.toString()),
      ),
    );
  }
}`, 'f:User taps button>Model changes count>Notify listeners>Button shows new count',
      { try: 'Create the model in a parent that owns its lifetime and dispose it when no longer needed. Pass the same model to a second view.' }),
    L('Separate views and repositories',
      'A view displays state. A view model handles actions. A repository supplies data. Passing a repository into a constructor makes the pieces easier to change and test.',
      'A weather screen can use a fake forecast source while a team builds the screen.',
      `class Forecast {
  final String city;
  final int high;
  const Forecast(this.city, this.high);
}

abstract class ForecastRepository {
  Future<Forecast> forCity(String city);
}

class DemoForecastRepository implements ForecastRepository {
  @override
  Future<Forecast> forCity(String city) async => Forecast(city, 30);
}

class ForecastViewModel {
  final ForecastRepository repository;
  ForecastViewModel(this.repository);
  Future<Forecast> load(String city) => repository.forCity(city);
}`, 'f:View sends action>View model calls repository>Repository returns forecast>View shows state',
      { try: 'Create another repository that returns a different temperature. Pass it to the same view model.',
        links: [['Flutter app architecture', 'https://docs.flutter.dev/app-architecture/guide']] }),
    L('Show asynchronous screen states',
      'A FutureBuilder can display the pending result, an error or completed data. Keep the Future in state so rebuilding the screen does not start a new request each time.',
      'A library screen can show a spinner, a list or a retry button.',
      `// With material.dart imported:
class TitlesPage extends StatefulWidget {
  final Future<List<String>> Function() load;
  const TitlesPage({super.key, required this.load});
  @override
  State<TitlesPage> createState() => _TitlesPageState();
}

class _TitlesPageState extends State<TitlesPage> {
  late Future<List<String>> result;
  @override
  void initState() {
    super.initState();
    result = widget.load();
  }

  @override
  Widget build(BuildContext context) {
    return FutureBuilder<List<String>>(
      future: result,
      builder: (context, snapshot) {
        if (snapshot.connectionState != ConnectionState.done) {
          return const Center(child: CircularProgressIndicator());
        }
        if (snapshot.hasError) {
          return Center(child: ElevatedButton(
            onPressed: () => setState(() { result = widget.load(); }),
            child: const Text('Retry'),
          ));
        }
        final titles = snapshot.data ?? [];
        if (titles.isEmpty) return const Center(child: Text('No titles yet'));
        return ListView.builder(itemCount: titles.length,
          itemBuilder: (_, i) => ListTile(title: Text(titles[i])));
      },
    );
  }
}`, 'v:Waiting=Show progress|Finished=Show list or empty state,Offer retry on error',
      { try: 'Pass a fake load function that returns an empty list. Then make it throw an exception and try Retry.' }),
    L('Responsive and accessible screens',
      'LayoutBuilder gives the available width. You can show one pane on a phone and two on a larger screen. Semantics gives assistive tools a useful label for an action.',
      'A reading app can show the selected book beside the list on a tablet.',
      `// With material.dart imported:
class ReadingPane extends StatelessWidget {
  final Widget list;
  final Widget detail;
  const ReadingPane({super.key, required this.list, required this.detail});

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(builder: (context, constraints) {
      if (constraints.maxWidth >= 600) {
        return Row(children: [Expanded(child: list), Expanded(child: detail)]);
      }
      return list;
    });
  }
}

// Give an icon action a label, for example:
IconButton(
  tooltip: 'Add book',
  onPressed: () {},
  icon: const Icon(Icons.add),
)`, 'v:Phone=Show list,Open detail on tap|Wide screen=Show list and detail,Use available width',
      { try: 'Connect the phone list to a detail route. Try larger text settings and check labels with a screen reader.' }),
    L('Animate changes and measure performance',
      'An implicit animation changes between values over time. Use builders for long lists and measure slow screens with Flutter DevTools before changing them.',
      'A progress card can animate its color when a task is complete.',
      `// With material.dart imported:
class StatusCard extends StatelessWidget {
  final bool done;
  const StatusCard({super.key, required this.done});

  @override
  Widget build(BuildContext context) {
    return AnimatedContainer(
      duration: const Duration(milliseconds: 250),
      padding: const EdgeInsets.all(16),
      color: done ? Colors.green.shade100 : Colors.amber.shade100,
      child: Text(done ? 'Complete' : 'In progress'),
    );
  }
}`, 'f:State changes>Choose target color>Animate between colors>Measure on a device',
      { try: 'Toggle done from a parent. Use DevTools to inspect frame timing in profile mode on a device.' }),
    L('Unit and widget tests',
      'A unit test checks a small rule. A widget test builds part of the UI and can tap controls. Both compare a result with an expected value.',
      'A basket rule should never return a negative total after a discount.',
      `// test/price_test.dart in a Flutter project with flutter_test.
import 'package:flutter_test/flutter_test.dart';

int discountedPrice(int price, int discount) {
  final result = price - discount;
  return result < 0 ? 0 : result;
}

void main() {
  test('discount cannot make price negative', () {
    expect(discountedPrice(50, 80), 0);
  });

  test('subtracts discount', () {
    expect(discountedPrice(50, 20), 30);
  });
}`, 'f:Arrange sample values>Call the price rule>Compare with expected value>Read result',
      { try: 'Add a zero discount case. For a widget test, use testWidgets to tap a button and find its updated text.' }),
    L('Test a Flutter widget interaction',
      'A widget test builds a screen in a test environment. A tester can enter text, tap a button and check the widgets that appear.',
      'A habit tracker should show the habit after someone adds it, then mark it complete when tapped.',
      `// test/habit_page_test.dart
// Uses the HabitApp from the portfolio project below.
// Change habit_tracker if your project has a different package name.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:habit_tracker/main.dart';

void main() {
  testWidgets('add and complete a habit', (tester) async {
    await tester.pumpWidget(const HabitApp());
    await tester.enterText(find.byType(TextField), 'Read');
    await tester.tap(find.text('Add habit'));
    await tester.pump();
    expect(find.text('Read'), findsOneWidget);

    await tester.tap(find.byType(CheckboxListTile));
    await tester.pump();
    final row = tester.widget<CheckboxListTile>(find.byType(CheckboxListTile));
    expect(row.value, isTrue);
  });
}`, 'f:Build HabitApp>Enter a habit>Tap Add>Tap the checkbox>Check completion',
      { try: 'Add the portfolio screen first, then run flutter test. Change the expected value to see how a failing test is reported.',
        links: [['Flutter widget testing', 'https://docs.flutter.dev/cookbook/testing/widget/introduction']] }),
    L('Prepare a build and portfolio',
      'A release build packages the app for distribution. A portfolio should explain the problem, setup, screenshots and key decisions. Builds for iOS require macOS and Xcode.',
      'A hiring reviewer should be able to run your project and understand the main screen quickly.',
      `# From the Flutter project folder:
flutter analyze
flutter test
flutter run
# Android App Bundle:
flutter build appbundle
# On macOS with Xcode configured:
flutter build ios --release`, 'f:Review project>Run checks and tests>Build release package>Document the app',
      { try: 'Read the build output, fix setup issues and add a README with commands and screenshots. Follow the official platform release guide before publishing.' }),
    L('Portfolio project: build a habit tracker',
      'Start with a small working app, then improve it in stages. Add local storage, separate the state owner from the view, and write tests for the main actions.',
      'A habit tracker lets a person add habits and mark them complete. A polished portfolio includes the app and the reasons behind its design.',
      `// Replace lib/main.dart in the starter Flutter project.
import 'package:flutter/material.dart';

void main() => runApp(const HabitApp());

class Habit {
  final int id;
  final String name;
  final bool done;
  const Habit(this.id, this.name, {this.done = false});
  Habit withDone(bool value) => Habit(id, name, done: value);
}

class HabitApp extends StatelessWidget {
  const HabitApp({super.key});
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(colorSchemeSeed: Colors.green),
      home: const HabitPage(),
    );
  }
}

class HabitPage extends StatefulWidget {
  const HabitPage({super.key});
  @override
  State<HabitPage> createState() => _HabitPageState();
}

class _HabitPageState extends State<HabitPage> {
  final input = TextEditingController();
  List<Habit> habits = [];
  int nextId = 1;

  @override
  void dispose() {
    input.dispose();
    super.dispose();
  }

  void addHabit() {
    final name = input.text.trim();
    if (name.isEmpty) return;
    setState(() {
      habits = [...habits, Habit(nextId++, name)];
      input.clear();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Habit tracker')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(children: [
          TextField(controller: input,
            decoration: const InputDecoration(labelText: 'New habit')),
          ElevatedButton(onPressed: addHabit, child: const Text('Add habit')),
          Expanded(child: ListView.builder(
            itemCount: habits.length,
            itemBuilder: (context, index) {
              final habit = habits[index];
              return CheckboxListTile(
                key: ValueKey(habit.id),
                title: Text(habit.name),
                value: habit.done,
                onChanged: (value) => setState(() {
                  habits = habits.map((item) =>
                    item.id == habit.id ? item.withDone(value ?? false) : item
                  ).toList();
                }),
              );
            },
          )),
        ]),
      ),
    );
  }
}`, 'f:Add a habit>Mark it complete>Move logic into a model>Add persistence>Document and share',
      { try: 'Run this in the starter project. This version keeps habits in memory. Add persistence, a detail screen, accessibility checks and tests; document your decisions in the README.' }),
  ],
}

