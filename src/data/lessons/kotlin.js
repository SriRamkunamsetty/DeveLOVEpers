import { L } from './make.js'

export default {
  'kotlin-android': [
    L('Start an Android project',
      'Kotlin is a language. Android Studio builds and runs Android apps. A project contains source files, settings and a place for images and text.',
      'A bus app starts as a screen on an emulator, a virtual phone that runs on your computer.',
      `# In Android Studio:
# 1. Choose New Project > Empty Activity (Jetpack Compose).
# 2. Start a virtual device in Device Manager.
# 3. Select the device and press Run.
# 4. Find MainActivity.kt under app/src/main/java/.`,
      'f:Install Android Studio>Make Compose project>Start emulator>Run app',
      { try: 'Change the greeting in MainActivity.kt and press Run again. Keep the package line created by Android Studio.',
        links: [['Android Basics with Compose', 'https://developer.android.com/courses/android-basics-compose/course']] }),
    L('Values, types and text',
      'A variable holds a value. Use val for a value you do not reassign and var when it changes. Kotlin can often work out the type from the value.',
      'A delivery screen keeps the customer name as text and the number of parcels as a whole number.',
      `fun main() {
    val customer = "Asha"
    var parcels = 2
    val weight: Double = 3.5
    parcels += 1
    println(customer + " has " + parcels + " parcels")
    println(weight)
}`, 'b:customer= Asha|parcels= 2 then 3|weight= 3.5',
      { out: 'Asha has 3 parcels\n3.5', try: 'Change the number of parcels and predict the first line before running it in Kotlin Playground.' }),
    L('Decisions and loops',
      'An if chooses between actions. A for loop visits each item in a collection. A when chooses one result from several cases.',
      'A café app can mark a pickup as ready and show each drink in an order.',
      `fun main() {
    val drinks = listOf("Tea", "Coffee")
    val ready = true
    println(if (ready) "Pick up" else "Wait")
    for (drink in drinks) {
        println(drink)
    }
    val size = "M"
    val price = when (size) {
        "S" -> 60
        "M" -> 80
        else -> 100
    }
    println(price)
}`, 'f:Check ready>Print pickup>Visit each drink>Choose price',
      { try: 'Set ready to false and add a small size. Work out the output first.' }),
    L('Functions and parameters',
      'A function gives a name to a small action. Parameters are the values it receives. A return value is the result it gives back.',
      'A shopping basket can call the same total function for every order.',
      `fun total(price: Int, quantity: Int = 1): Int {
    return price * quantity
}

fun main() {
    println(total(price = 80, quantity = 3))
    println(total(50))
}`, 'f:Give price and quantity>Multiply them>Return total',
      { out: '240\n50', try: 'Add a function that subtracts a fixed discount without letting the total fall below zero.' }),
    L('Missing values and null safety',
      'A nullable type can hold a value or null, which means no value. The ?. operator only uses a value when it exists. The ?: operator supplies a fallback.',
      'A profile may have no display name yet. Show Guest until the person adds one.',
      `fun greeting(name: String?): String {
    val label = name?.trim()?.takeIf { it.isNotEmpty() } ?: "Guest"
    return "Hello, " + label
}

fun main() {
    println(greeting(null))
    println(greeting("  Mira  "))
}`, 'f:Read optional name>Trim when present>Use Guest if missing>Show greeting',
      { out: 'Hello, Guest\nHello, Mira', try: 'Try an empty name and a name with spaces. Explain why both show Guest.' }),
    L('Lists and transformations',
      'A list keeps items in order. filter keeps matching items and map changes each item into a new value. A mutable list can change in place.',
      'A study app can show unfinished tasks and then turn them into labels.',
      `data class Task(val title: String, val done: Boolean)

fun main() {
    val tasks = listOf(
        Task("Read", true),
        Task("Practice", false),
        Task("Review", false)
    )
    val openTitles = tasks.filter { !it.done }.map { it.title }
    println(openTitles)
}`, 'f:Start with tasks>Keep unfinished tasks>Read their titles>Show labels',
      { out: '[Practice, Review]', try: 'Sort the titles alphabetically using sorted().' }),
    L('Classes and data classes',
      'A class describes an object. A data class is useful for holding values and can make a changed copy with copy.',
      'A recipe card has a title and a serving count. Editing servings makes a new card value.',
      `data class Recipe(val title: String, val servings: Int)

fun main() {
    val recipe = Recipe("Lemon rice", 2)
    val familyRecipe = recipe.copy(servings = 4)
    println(recipe)
    println(familyRecipe)
}`, 'v:Original=title: Lemon rice,servings: 2|Copy=title: Lemon rice,servings: 4',
      { try: 'Add a preparation time and make a copy with a different title.' }),
    L('Model loading, success and failure',
      'A sealed interface lists the kinds of result your code can handle. A when expression can choose what to show for each kind.',
      'A timetable screen can be loading, show departures, or explain that data could not be loaded.',
      `sealed interface TimetableState {
    data object Loading : TimetableState
    data class Ready(val departures: List<String>) : TimetableState
    data class Failed(val message: String) : TimetableState
}

fun label(state: TimetableState): String = when (state) {
    TimetableState.Loading -> "Loading"
    is TimetableState.Ready -> state.departures.joinToString()
    is TimetableState.Failed -> state.message
}`, 'f:Receive a state>Choose its matching branch>Return the screen label',
      { try: 'Call label with Ready(listOf("09:30", "10:15")) and with Failed("Try again"). Use a current Kotlin project for data object.' }),
    L('Coroutines and work that takes time',
      'A suspend function can pause without blocking its thread. A coroutine lets the app wait for work while the screen stays responsive. Scope controls how long the work lives.',
      'A meal app can wait for a menu while the user still scrolls.',
      `// In a Kotlin project with kotlinx-coroutines-core:
import kotlinx.coroutines.delay
import kotlinx.coroutines.runBlocking

suspend fun loadMenu(): List<String> {
    delay(500)
    return listOf("Idli", "Dosa")
}

fun main() = runBlocking {
    println(loadMenu())
}`, 'f:Start coroutine>Pause while waiting>Resume with menu>Print result',
      { try: 'Change the delay. In Android screens, use a lifecycle owned scope such as viewModelScope; do not block the main thread with runBlocking.' }),
    L('Build your first Compose screen',
      'A composable is a function that describes part of a screen. MaterialTheme provides a shared visual style. Compose redraws the parts that need to change.',
      'A welcome screen can show a title and a button with a clear action.',
      `// MainActivity.kt: keep the package line from your project above these imports.
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                var count by remember { mutableIntStateOf(0) }
                Column(Modifier.padding(24.dp)) {
                    Text("Visits: " + count)
                    Button(onClick = { count++ }) {
                        Text("Add visit")
                    }
                }
            }
        }
    }
}`, 'f:Activity starts>Compose shows text>User taps button>Count changes',
      { try: 'Replace visits with completed lessons. Run this in the Compose project from lesson 1.' }),
    L('Arrange screens with layouts',
      'Column stacks items vertically, Row places them side by side and Box can stack them. Modifier adds size, spacing or actions. The order of modifiers matters.',
      'A train ticket card puts the route above a row with the time and platform.',
      `// Use inside a @Composable function. Import foundation.layout.*,
// material3.Text, runtime.*, ui.Modifier and ui.unit.dp.
Column(Modifier.padding(16.dp)) {
    Text("Central to Airport")
    Row {
        Text("10:30", Modifier.padding(end = 16.dp))
        Text("Platform 2")
    }
}`, 'v:Column=Route,Details row|Row=Time,Platform',
      { try: 'Add a second ticket card. Use spacing to make the two cards easy to tell apart.' }),
    L('State and reusable components',
      'State is the current value a screen shows. Hoisting state means the parent owns it and passes the value and change action to a child.',
      'A quantity control displays the number selected by a shopper and tells the basket when it changes.',
      `// Imports: androidx.compose.foundation.layout.*, material3.*,
// runtime.*, ui.Alignment, ui.Modifier, ui.unit.dp
@Composable
fun QuantityControl(quantity: Int, onAdd: () -> Unit) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text("Quantity: " + quantity, Modifier.padding(8.dp))
        Button(onClick = onAdd) { Text("Add") }
    }
}

@Composable
fun Basket() {
    var quantity by rememberSaveable { mutableIntStateOf(1) }
    QuantityControl(quantity = quantity, onAdd = { quantity++ })
}`, 'o:Parent owns quantity>Child shows it>User taps Add>Parent updates state',
      { try: 'Add an onRemove callback and stop at 1. Import rememberSaveable from androidx.compose.runtime.saveable.' }),
    L('Efficient scrolling lists',
      'LazyColumn creates visible rows as needed. A stable key tells Compose which item is which when the list changes.',
      'A library screen can display hundreds of books without creating every row at once.',
      `// Imports: foundation.lazy.LazyColumn and items, material3.Text,
// foundation.layout.padding, runtime.Composable, ui.Modifier, ui.unit.dp
data class Book(val id: String, val title: String)

@Composable
fun BookList(books: List<Book>) {
    LazyColumn {
        items(books, key = { it.id }) { book ->
            Text(book.title, Modifier.padding(12.dp))
        }
    }
}`, 'f:Receive book list>Show visible rows>Use ID for each row>Load more as you scroll',
      { try: 'Create three books with distinct IDs. Reverse the list and observe how the same books keep their identities.' }),
    L('Forms and clear feedback',
      'A form holds user input. Validation checks whether it can be accepted. Show a useful message beside the field when it needs a change.',
      'A new habit needs a name. An empty name should show a message instead of creating a blank row.',
      `// Imports: material3.*, runtime.*, ui.Modifier
@Composable
fun HabitForm(onSave: (String) -> Unit) {
    var name by rememberSaveable { mutableStateOf("") }
    val missing = name.isBlank()
    OutlinedTextField(
        value = name,
        onValueChange = { name = it },
        label = { Text("Habit name") },
        isError = missing,
        supportingText = { if (missing) Text("Enter a name") }
    )
    Button(
        onClick = { onSave(name.trim()) },
        enabled = !missing
    ) { Text("Save habit") }
}`, 'f:Type a name>Check for empty text>Enable Save>Send name to parent',
      { try: 'Place the controls in a Column. Show the error only after the field is touched or Save is attempted. Import rememberSaveable as in the previous lesson.' }),
    L('Navigate between screens',
      'Navigation keeps a back stack of destinations. A route names a screen. Pass a small ID and look up the item on the destination screen.',
      'A book list opens one book detail screen, then Back returns to the list.',
      `// Add androidx.navigation:navigation-compose to the app dependencies.
// Imports: androidx.compose.runtime.Composable, material3.*,
// androidx.navigation.compose.*
@Composable
fun BookNavigation() {
    val nav = rememberNavController()
    NavHost(navController = nav, startDestination = "books") {
        composable("books") {
            Button(onClick = { nav.navigate("book/42") }) {
                Text("Open book 42")
            }
        }
        composable("book/{id}") { entry ->
            val id = entry.arguments?.getString("id").orEmpty()
            Button(onClick = { nav.popBackStack() }) {
                Text("Book " + id + " · Back")
            }
        }
    }
}`, 'f:Open book list>Navigate with ID>Read route ID>Pop back',
      { try: 'Replace 42 with a book ID from a list. Use the Navigation Compose dependency version shown in the official setup guide for your project.' }),
    L('ViewModel and screen state',
      'A ViewModel holds screen logic across configuration changes such as rotation. A StateFlow publishes the latest value. The UI collects it with the screen lifecycle.',
      'A shopping cart keeps its item count when the phone rotates.',
      `// Imports: androidx.lifecycle.ViewModel, androidx.lifecycle.compose.collectAsStateWithLifecycle,
// androidx.compose.runtime.*, material3.*, kotlinx.coroutines.flow.*
data class CartState(val count: Int = 0)

class CartViewModel : ViewModel() {
    private val _state = MutableStateFlow(CartState())
    val state = _state.asStateFlow()
    fun add() {
        _state.update { it.copy(count = it.count + 1) }
    }
}

@Composable
fun CartScreen(model: CartViewModel) {
    val state by model.state.collectAsStateWithLifecycle()
    Button(onClick = model::add) { Text("Items: " + state.count) }
}`, 'f:User taps>Add event reaches ViewModel>StateFlow emits>Screen updates',
      { try: 'Add lifecycle ViewModel and lifecycle runtime Compose dependencies, then obtain the ViewModel with viewModel() in the parent screen. Add a remove action.' }),
    L('Load data through a repository',
      'A repository gives the app one place to ask for data. A Retrofit interface describes an HTTP endpoint and converts the response using a configured converter. Show loading, empty and failure states in the UI.',
      'A library app can load a list of books from a service and show a retry button if the service is unavailable.',
      `// Add Retrofit and its Gson converter to the Android project.
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import retrofit2.http.GET

data class BookDto(val id: Int, val title: String)

interface BookService {
    @GET("posts")
    suspend fun listBooks(): List<BookDto>
}

class BookRepository(private val service: BookService) {
    suspend fun books(): List<BookDto> = service.listBooks()
}

val service: BookService = Retrofit.Builder()
    .baseUrl("https://jsonplaceholder.typicode.com/")
    .addConverterFactory(GsonConverterFactory.create())
    .build()
    .create(BookService::class.java)`, 'f:Screen asks ViewModel>Repository calls service>Service returns data>Screen shows state',
      { try: 'This demo endpoint returns sample posts with id and title. Call books() from viewModelScope and map results to loading, ready or failed state. Use a fake repository while learning offline.' }),
    L('Store structured data with Room',
      'Room maps Kotlin classes to local database tables. A DAO lists the operations you can do. A Flow can notify the screen when stored rows change.',
      'An offline reading list can keep saved books after the app closes.',
      `// Add Room runtime, Room KTX and the Room compiler using KSP.
// Imports: androidx.room.*, kotlinx.coroutines.flow.Flow
@Entity(tableName = "books")
data class SavedBook(@PrimaryKey val id: Int, val title: String)

@Dao
interface BookDao {
    @Query("SELECT * FROM books ORDER BY title")
    fun observeAll(): Flow<List<SavedBook>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun save(book: SavedBook)
}

@Database(entities = [SavedBook::class], version = 1)
abstract class AppDatabase : RoomDatabase() {
    abstract fun books(): BookDao
}`, 'f:Save a book>Room writes a row>Flow emits the list>Screen displays books',
      { try: 'Create the database once with Room.databaseBuilder, then pass the DAO to a repository. Save from a coroutine and observe the Flow in your ViewModel.',
        links: [['Room setup and examples', 'https://developer.android.com/training/data-storage/room']] }),
    L('Separate UI, logic and data',
      'The screen displays state. A ViewModel handles actions and asks a repository for data. Passing dependencies into a constructor makes it easier to replace them in a test.',
      'A weather app can use a fake forecast in development and a real service when available.',
      `data class Forecast(val city: String, val high: Int)

interface ForecastRepository {
    suspend fun get(city: String): Forecast
}

class DemoForecastRepository : ForecastRepository {
    override suspend fun get(city: String) = Forecast(city, 30)
}

class ForecastUseCase(private val repository: ForecastRepository) {
    suspend fun forCity(city: String): Forecast = repository.get(city)
}`, 'f:View receives state>ViewModel handles action>Use case asks repository>Repository returns data',
      { try: 'Write a second repository that returns a different temperature. Pass it to ForecastUseCase without changing the use case.',
        links: [['Compose UI architecture', 'https://developer.android.com/develop/ui/compose/architecture']] }),
    L('Accessible and adaptive screens',
      'Accessible screens name actions, support larger text and avoid relying on color alone. Adaptive layouts use available space instead of assuming one phone size.',
      'A tablet can show a list and detail side by side while a phone shows one at a time.',
      `// Inside a @Composable function; imports: foundation.layout.*,
// material3.Text, runtime.Composable, ui.Modifier, ui.unit.dp
@Composable
fun ReadingPane(list: @Composable () -> Unit, detail: @Composable () -> Unit) {
    BoxWithConstraints {
        if (maxWidth >= 600.dp) {
            Row { Box(Modifier.weight(1f)) { list() }; Box(Modifier.weight(1f)) { detail() } }
        } else {
            Column { list() }
        }
    }
}`, 'v:Phone=List,Open detail on tap|Wide screen=List and detail together,Use available width',
      { try: 'Add a clear label to icon buttons using contentDescription. Check large font settings and make sure the phone can still open details.' }),
    L('Measure and improve performance',
      'Recomposition is Compose updating a part of the screen after state changes. Keep expensive work away from the screen, use stable list keys and measure before changing code.',
      'A photo feed should stay smooth while the user scrolls through many items.',
      `// Inside a @Composable function; imports: runtime.*, foundation.lazy.*,
// material3.Text
@Composable
fun FilteredList(titles: List<String>, query: String) {
    val matches = remember(titles, query) {
        titles.filter { it.contains(query, ignoreCase = true) }
    }
    LazyColumn {
        items(matches) { title -> Text(title) }
    }
}`, 'f:Change query>Compute matching titles>Render visible items>Measure scrolling',
      { try: 'Use immutable input lists with remember. Try a large sample and inspect the app with Android Studio profiling tools.' }),
    L('Check behavior with unit and UI tests',
      'A unit test checks a small rule. A UI test checks what a person can see or do. Give each test a clear starting value and expected result.',
      'A discount rule should never produce a negative price.',
      `// app/src/test/java/.../PriceTest.kt
// Add the JUnit dependency used by your Android project.
import org.junit.Assert.assertEquals
import org.junit.Test

fun discountedPrice(price: Int, discount: Int): Int =
    (price - discount).coerceAtLeast(0)

class PriceTest {
    @Test fun discountCannotMakePriceNegative() {
        assertEquals(0, discountedPrice(50, 80))
    }
    @Test fun subtractsDiscount() {
        assertEquals(30, discountedPrice(50, 20))
    }
}`, 'f:Arrange sample values>Call price rule>Compare with expected value>Read test result',
      { try: 'Move discountedPrice into your app source and import it in the test. Add cases for zero discount and equal prices.' }),
    L('Test a Compose interaction',
      'A Compose UI test can show a composable, find a visible label and tap a button. The test checks the result a person would see.',
      'A quantity control should show 2 after someone taps Add once when it starts at 1.',
      `// app/src/androidTest/java/.../QuantityTest.kt
// Uses QuantityControl from the state lesson in app source.
// Add Compose UI testing dependencies to androidTest.
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.*
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createComposeRule
import org.junit.Rule
import org.junit.Test

class QuantityTest {
    @get:Rule val compose = createComposeRule()

    @Test fun addUpdatesQuantity() {
        compose.setContent {
            var quantity by remember { mutableIntStateOf(1) }
            MaterialTheme {
                QuantityControl(quantity, onAdd = { quantity++ })
            }
        }
        compose.onNodeWithText("Add").performClick()
        compose.onNodeWithText("Quantity: 2").assertExists()
    }
}`, 'f:Show quantity 1>Find Add>Tap the button>Check quantity 2',
      { try: 'Run this instrumented test on an emulator. Use the Compose testing setup guide for your project dependencies.',
        links: [['Compose testing', 'https://developer.android.com/develop/ui/compose/testing']] }),
    L('Build and present your Android app',
      'Gradle builds the Android project. A debug build is useful on a device during development. A portfolio should explain how to run the app and what you built.',
      'A reviewer can open your habit tracker, see screenshots and follow the steps in your README.',
      `# From the Android project folder on Windows:
.\\gradlew.bat :app:assembleDebug
# The debug APK is under:
# app/build/outputs/apk/debug/`, 'f:Build debug app>Run on a device>Capture screens>Document setup and decisions',
      { try: 'Use Android Studio Build > Generate App Bundles or APKs for distribution. Add screenshots, architecture notes and test instructions to the README.',
        links: [['Build from the command line', 'https://developer.android.com/build/building-cmdline']] }),
    L('Portfolio project: build a habit tracker',
      'Bring the pieces together in a small app. Start with a working screen, then move state into a ViewModel and add local storage, navigation and tests as separate changes.',
      'A habit tracker lets people add habits and mark them complete each day. A finished portfolio shows the app, the code and the decisions behind it.',
      `// MainActivity.kt: keep your project package line above these imports.
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

data class Habit(val id: Int, val name: String, val done: Boolean = false)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { HabitTracker() } }
    }
}

@Composable
fun HabitTracker() {
    var draft by rememberSaveable { mutableStateOf("") }
    var nextId by remember { mutableIntStateOf(1) }
    var habits by remember { mutableStateOf(listOf<Habit>()) }
    Column(Modifier.fillMaxSize().padding(16.dp)) {
        Text("Habit tracker", style = MaterialTheme.typography.headlineMedium)
        OutlinedTextField(value = draft, onValueChange = { draft = it },
            label = { Text("New habit") })
        Button(enabled = draft.isNotBlank(), onClick = {
            habits = habits + Habit(nextId++, draft.trim())
            draft = ""
        }) { Text("Add habit") }
        LazyColumn {
            items(habits, key = { it.id }) { habit ->
                Row {
                    Checkbox(checked = habit.done, onCheckedChange = { checked ->
                        habits = habits.map {
                            if (it.id == habit.id) it.copy(done = checked) else it
                        }
                    })
                    Text(habit.name, Modifier.padding(8.dp))
                }
            }
        }
    }
}`, 'f:Add habit>Mark it complete>Move state to ViewModel>Add Room storage>Document and share',
      { try: 'Run this in your Compose project. This starter keeps habits in memory; add Room persistence, a detail screen and tests. Build an Android App Bundle in Android Studio, and include screenshots and setup steps in your README.' }),
  ],
}

