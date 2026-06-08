# Quiz Blitz

Quiz Blitz is a single-page quiz web application. The user selects a category and a difficulty level, then answers questions one at a time within a per-question time limit. When the last question has been answered, the application displays the final score along with a review of every question.

The project is built with vanilla HTML, CSS, and JavaScript. There are no frameworks, no build step, and no backend.

🌐 **Live demo:** https://artem-builds.github.io/quiz_blitz/

---

## What the application does

The application is structured around four screens: home, setup, game, and results. From the home screen the user clicks the Play button to move to the setup screen. There they select one of four categories (JavaScript, Geography, Movies, or General Knowledge) and one of three difficulty levels.

Difficulty does not affect the questions themselves but determines how many questions appear in a single game and how much time the player has to answer each one. On Easy the player faces ten questions and has twenty seconds for each. Medium presents fifteen questions with fifteen seconds each, and Hard pushes that to twenty questions at ten seconds apiece. The setup screen also shows the player's previous best score for the chosen category and difficulty pair, when one exists.

When the player clicks Start, the application picks the required number of random questions from the chosen category and shuffles the order of the four answer options for each one. It then switches to the game screen, where the player sees the question text, four buttons labelled A through D, a digital seconds counter, and a horizontal progress bar that fills as the quiz advances. The progress bar changes colour according to how much time is left on the current question: green when more than a third of the time remains, yellow when less than a third does, and red in the last few seconds.

Clicking an answer marks the chosen button with a neutral colour, disables all four buttons, and after a pause of roughly a second and a half advances the player to the next question. During the game the application deliberately does not reveal whether the chosen answer was correct. If the timer reaches zero before any answer is clicked, the question is counted as wrong and the application advances automatically.

After the final answer, the player sees the results screen. It shows the score in the form "X / Y", the corresponding percentage, a short message that depends on the percentage, and either a "New record!" badge if the player has beaten their previous best or a comparison line showing the previous best score otherwise. Below the score is a per-question review that lists every question, the answer the player gave, the correct answer when the player got it wrong, and the question's explanation. Two buttons let the player start a new game with the same settings or return to the home screen.

The header on every screen contains a theme toggle that switches between light and dark mode, and a weather widget that shows the current temperature and a weather icon for the player's location. Both features work independently of the rest of the application.

---

## Screenshots

![Home screen](assets/images/home_screen.png)

![Setup screen](assets/images/setup_screen.png)

![Game screen](assets/images/game_screen.png)

---

## Performance

The application has been audited with Google PageSpeed Insights on the production GitHub Pages deployment. Both the mobile and desktop runs produce high scores, with low Total Blocking Time and Time to Interactive figures, which confirms that the JavaScript does not block the main thread during page load or gameplay.

### PageSpeed Insights — Desktop

![PageSpeed desktop](assets/images/performance_desctop.png)

### PageSpeed Insights — Mobile

![PageSpeed mobile](assets/images/performance_mobile.png)

---

## How the code is organised

The JavaScript code is split across four files, and they are loaded in a specific order from `index.html`. First comes `data.js`, which defines the global object `quizData` containing all four categories with twenty-five questions each. Every question is represented as a small object that holds the question text, an array of four answer options, the index of the correct option within that array, and a brief explanation that is shown later on the review screen. Because this file is pure content with no logic, the only thing that can prevent the application from loading is a syntax error inside the question data.

Next comes `storage.js`, which defines a small `Storage` object exposing three methods. The `get` method reads a value from `localStorage` and parses it as JSON, falling back to a default if the key does not exist. The `set` method serialises a value as JSON before writing it, and `remove` simply deletes the entry. The point of having this wrapper is to keep all serialisation logic in one place so that the rest of the codebase never deals with raw `localStorage` strings.

After that comes `weather.js`, which handles the weather widget in the header. When the page finishes loading, it asks the browser for the user's geolocation. If the user grants permission, the application queries OpenWeatherMap using the latitude and longitude. If the user denies permission or the request times out after five seconds, it falls back to looking up London by name. Once the response comes back, the temperature is rounded and the appropriate emoji icon (sun, moon, clouds, rain, and so on, with day and night variants) is written into the widget. If the API call itself fails, the failure is logged to the console and the placeholder remains in place, leaving the rest of the application functional.

The last file is `app.js`. This is the largest file and contains everything not handled by the other three. It is organised top-to-bottom into clearly separated sections: the configuration constants come first, followed by the global runtime state, then the shuffle helpers, the score storage helpers, the screen navigation functions, the background decoration logic, the theme functions, and finally the sections that handle the setup, game, and results screens. At the very end of the file there is a `DOMContentLoaded` event listener that runs once the page is ready. It applies the saved theme, generates the background, and attaches click handlers to all of the buttons.

---

## The flow of a single game

When the user clicks the Play button on the home screen, the `openSetup` function reads the previous category and difficulty choices from `localStorage` and uses them to pre-select the corresponding cards. It then calls `renderCategories` and `renderDifficulties` to build the visible buttons. As the user clicks a category or a difficulty, the value is stored in a module-level variable and the cards are re-rendered so the selection is reflected visually. The Start button is enabled only once both a category and a difficulty are selected.

When the user clicks Start, the `handleStartClick` function writes the selection to `localStorage` and calls `startGame` with the chosen category and difficulty. The `startGame` function looks up the difficulty preset to find out how many questions are needed and how much time each one should get. It then calls `prepareQuiz`, which retrieves the full list of questions for the chosen category from `quizData`, runs them through `shuffleArray` to randomise the order, slices off the required number from the top, and finally passes each chosen question through `prepareQuestion`, which shuffles the answer options and recalculates the index of the correct one. The resulting array of ready-to-show questions is stored in the `game` object along with the rest of the runtime state, and the application switches to the game screen.

On the game screen, `renderCurrentQuestion` writes the question text to the DOM, builds the four answer buttons, and calls `startTimer`. The timer is implemented with `setInterval`: every second, `tickTimer` decrements the remaining time, updates the displayed digits, and adjusts the colour of the progress bar based on how much time is left. When the timer reaches zero, `tickTimer` calls `handleAnswer` with a null index, which is treated as a timeout and counted as a wrong answer. When the user clicks one of the answer buttons, `handleAnswer` is called with the index of the chosen button. It stops the timer, appends a record of the answer to `game.userAnswers`, marks the chosen button with the neutral selection class, disables all four buttons, and schedules the next question with `setTimeout` after a pause of about a second and a half.

When the last question has been answered, `finishGame` runs. It counts the correct answers, compares the count with the previous best for this category and difficulty, updates the best score if it has been beaten, builds a data object describing the result, and calls `renderResults`. That function fills in the score, the percentage, the message, and the record badge, and then calls `renderReview`, which iterates through every question and builds the breakdown below the score.

---

## State and navigation

The runtime state of the application is kept in a small number of module-level variables. There is one for the currently active screen, one each for the selected category and difficulty, and one called `game` that is populated only while a quiz is in progress. The `game` object holds the category and difficulty identifiers, the seconds per question for the chosen difficulty, the prepared questions, the index of the current question, the array of answers given so far, and the state of the timer. A boolean called `answered` is used to prevent the application from registering two answers for the same question during the brief pause between an answer and the next question.

Screen navigation is intentionally simple. Every screen is a `<section>` with the class `screen` inside the main application container, and only one of them has the class `active` at any given time. The function `showScreen` removes the `active` class from all of them and adds it to the one whose id matches. The Back button in the header is shown or hidden depending on which screen is currently active, based on a lookup table that maps each screen to its parent. The home screen has no parent, so the Back button is hidden there. When the user presses Back during an active game, the application displays a confirm dialog, and only if the user confirms does it stop the timer, clear the `game` object, and route back to the setup screen. The deferred next-question callback inside `handleAnswer` checks whether `game` is still set before continuing, so quitting mid-pause does not cause an error.

---

## Persistence

The application uses three kinds of keys in `localStorage`. The first stores the chosen theme as either `'light'` or `'dark'`. The second stores the player's last category and difficulty selection so they can be restored when the setup screen is reopened. The third is a family of keys, one for each combination of category and difficulty, used to store the best score achieved for that combination. All reads and writes pass through the `Storage` wrapper described above.

---

## The background emoji layer

Behind the content of every screen is a layer of decorative emojis. To get a distribution that feels organic without obvious clumping, the viewport is divided into an eight-by-eight grid of cells, and a single emoji is placed in each cell at a random offset within that cell. A small margin around each cell prevents emojis in adjacent cells from visually touching. The positions are kept identical across page reloads by using a deterministic pseudo-random function: instead of `Math.random`, the application uses `fakeRandom`, which is `Math.sin(n * 9999) * 10000` minus its integer part. Because the same input always produces the same output, the emoji layout looks the same every time the page is loaded, unless the seed constant is changed in the code.

---

## Running locally

The project has no build step. The simplest way to try it is to open `index.html` directly in any modern browser. Most things work fine that way, but the weather API can occasionally complain about CORS when the page is opened from a `file://` URL, so it is worth running a small local server for a cleaner experience. If Node.js is installed, running `npx serve .` in the project folder is enough; with Python the equivalent is `python3 -m http.server`. Either command prints a URL, typically `http://localhost:8000`, which can be opened in the browser.

---

## Deployment via GitHub Pages

The site is deployed using GitHub Pages. After pushing the repository to GitHub, open the repository's settings, navigate to the Pages section, and under "Source" choose "Deploy from a branch". Select `main` as the branch and `/ (root)` as the folder, then save. About a minute later the application becomes available at `https://<username>.github.io/quiz_blitz/`. Subsequent pushes to `main` redeploy the site automatically.

---

## Project structure

```
quiz_blitz/
├── index.html              ← markup and screen sections
├── README.md
├── .gitignore
└── assets/
    ├── css/
    │   └── style.css       ← base, themes, all screens, decorations
    ├── js/
    │   ├── data.js         ← 100 questions across 4 categories
    │   ├── storage.js      ← localStorage wrapper
    │   ├── weather.js      ← weather widget
    │   └── app.js          ← screens, game loop, results, init
    └── images/             ← reserved for future assets
```

---

## Credits

The quiz content was generated with ChatGPT (OpenAI) from a structured prompt and then reviewed and edited by hand. The weather data comes from [OpenWeatherMap](https://openweathermap.org) on their free plan. All the icons in the user interface are system Unicode emojis, and the application uses the operating system's UI font stack rather than a custom font.

---

## AI tools used (LO6)

AI was used as a coding assistant and content generator during this project. Claude (Anthropic) was used to scaffold the JavaScript modules, draft CSS for the four screens, and write the timer and progress-bar logic; every suggestion was reviewed before being kept. ChatGPT (OpenAI) generated the hundred quiz questions from a strict prompt that specified the exact object shape and the output was validated with `node --check` and a small script that counts questions per category. When the question file failed to load because of unescaped apostrophes in a few of the generated questions, AI helped trace the failures to specific lines and the affected strings were fixed by hand. The decision to hide answer correctness during gameplay and only reveal it on the review screen came out of a discussion with the AI about player motivation.

The architectural decisions in the project were made by the developer rather than the AI. These include the choice to split the code into four files by responsibility, the decision to keep the result hidden until the end of the game, and the structure of the record-tracking system. The AI was used primarily to speed up implementation: translating verbal descriptions into working code, catching typos and missing cleanup calls, and writing the kind of repetitive boilerplate that is easy to get slightly wrong by hand. Visual decisions such as the look of the background layer and the contrast between the game card and the page background required several rounds of manual iteration.

---

_Built for the WAES Full Stack Bootcamp — Project 2._
