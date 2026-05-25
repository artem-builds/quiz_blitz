// Quiz Blitz — questions database
// Filled in step 5.

const QUIZ_DATA = {
javascript: {
id: 'javascript',
name: 'JavaScript',
emoji: '🟨',
questions: [
{
question: 'Which keyword declares a block-scoped variable?',
options: ['var', 'let', 'function', 'define'],
correct: 1,
explanation: 'The let keyword creates a variable scoped to the nearest block.'
},
{
question: 'What is the result of typeof null in JavaScript?',
options: ['null', 'undefined', 'object', 'boolean'],
correct: 2,
explanation: 'Due to a historical bug, typeof null returns object.'
},
{
question: 'Which array method adds an element to the end of an array?',
options: ['shift', 'push', 'pop', 'unshift'],
correct: 1,
explanation: 'push() appends one or more elements to the end of an array.'
},
{
question: 'What is the strict equality operator in JavaScript?',
options: ['==', '===', '!=', '='],
correct: 1,
explanation: '=== compares both value and type without coercion.'
},
{
question: 'Which method converts a JSON string into a JavaScript object?',
options: ['JSON.stringify()', 'JSON.parse()', 'JSON.object()', 'JSON.convert()'],
correct: 1,
explanation: 'JSON.parse() transforms a valid JSON string into an object.'
},
{
question: 'What value is returned by a function with no return statement?',
options: ['null', 'false', '0', 'undefined'],
correct: 3,
explanation: 'Functions without an explicit return statement return undefined.'
},
{
question: 'Which keyword is used to define a constant?',
options: ['let', 'const', 'static', 'final'],
correct: 1,
explanation: 'const creates a variable that cannot be reassigned.'
},
{
question: 'Which method removes the last element from an array?',
options: ['shift', 'slice', 'splice', 'pop'],
correct: 3,
explanation: 'pop() removes and returns the last element of an array.'
},
{
question: 'What does NaN stand for?',
options: ['No assigned Number', 'Not a Name', 'Not a Number', 'Negative and Null'],
correct: 2,
explanation: 'NaN is a special value meaning Not a Number.'
},
{
question: 'Which statement creates an arrow function?',
options: ['function => {}', '() => {}', '=> function() {}', 'arrow() {}'],
correct: 1,
explanation: 'Arrow functions use the syntax () => {}.'
},
{
question: 'What is the result of Boolean(0)?',
options: ['true', 'false', 'undefined', 'null'],
correct: 1,
explanation: '0 is a falsy value in JavaScript.'
},
{
question: 'Which loop iterates over iterable values like arrays?',
options: ['for...in', 'while', 'for...of', 'do...while'],
correct: 2,
explanation: 'for...of iterates directly over iterable values.'
},
{
question: 'Which method creates a new array by applying a function to each element?',
options: ['filter()', 'map()', 'reduce()', 'find()'],
correct: 1,
explanation: 'map() returns a new array with transformed elements.'
},
{
question: "What is the output of 2 + '2'?",
options: ['4', '22', 'NaN', 'undefined'],
correct: 1,
explanation: 'The number 2 is coerced into a string during concatenation.'
},
{
question: 'Which keyword refers to the current object context?',
options: ['self', 'that', 'this', 'current'],
correct: 2,
explanation: 'this refers to the current execution context object.'
},
{
question: 'What is hoisting in JavaScript?',
options: ['Moving code between files', 'Automatic variable and function declaration processing', 'Deleting unused variables', 'Importing libraries'],
correct: 1,
explanation: 'Hoisting moves declarations to the top of their scope during compilation.'
},
{
question: 'Which method joins array elements into a string?',
options: ['combine()', 'merge()', 'join()', 'concat()'],
correct: 2,
explanation: 'join() combines array elements into a single string.'
},
{
question: 'Which symbol is used for template literals?',
options: ['"', "'", '`', '#'],
correct: 2,
explanation: 'Template literals use backticks.'
},
{
question: 'What does Array.isArray([]) return?',
options: ['false', 'null', 'undefined', 'true'],
correct: 3,
explanation: 'Array.isArray() checks whether a value is an array.'
},
{
question: 'Which method returns the first matching element in an array?',
options: ['find()', 'map()', 'every()', 'sort()'],
correct: 0,
explanation: 'find() returns the first element matching a condition.'
},
{
question: 'Which value is falsy?',
options: ['[]', '{}', "'hello'", '0'],
correct: 3,
explanation: "0 is one of JavaScript's falsy values."
},
{
question: 'What does the spread operator look like?',
options: ['..', '***', '...', '=>'],
correct: 2,
explanation: 'The spread operator consists of three dots.'
},
{
question: 'Which method removes whitespace from both ends of a string?',
options: ['trim()', 'slice()', 'replace()', 'cut()'],
correct: 0,
explanation: 'trim() removes leading and trailing whitespace.'
},
{
question: "Which object method returns an array of an object's keys?",
options: ['Object.keys()', 'Object.values()', 'Object.entries()', 'Object.names()'],
correct: 0,
explanation: 'Object.keys() returns an array of property names.'
},
{
question: 'What will typeof undefined return?',
options: ['null', 'object', 'undefined', 'boolean'],
correct: 2,
explanation: 'The typeof operator returns undefined for undefined values.'
}
]
},
geography: {
id: 'geography',
name: 'Geography',
emoji: '🌍',
questions: [
{
question: 'What is the capital city of Australia?',
options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
correct: 2,
explanation: 'Canberra is the capital city of Australia.'
},
{
question: 'Which is the largest ocean on Earth?',
options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
correct: 2,
explanation: 'The Pacific Ocean is the largest ocean by surface area.'
},
{
question: 'Mount Everest is located in which mountain range?',
options: ['Andes', 'Rockies', 'Alps', 'Himalayas'],
correct: 3,
explanation: 'Mount Everest is part of the Himalayas.'
},
{
question: 'Which country has the largest population?',
options: ['India', 'United States', 'China', 'Brazil'],
correct: 0,
explanation: 'India has the largest population in the world as of recent estimates.'
},
{
question: 'What is the longest river in the world?',
options: ['Amazon River', 'Yangtze River', 'Nile River', 'Mississippi River'],
correct: 2,
explanation: 'The Nile River is traditionally considered the longest river.'
},
{
question: 'Which desert is the largest hot desert in the world?',
options: ['Gobi Desert', 'Kalahari Desert', 'Arabian Desert', 'Sahara Desert'],
correct: 3,
explanation: 'The Sahara is the largest hot desert on Earth.'
},
{
question: 'Which continent is Egypt located on?',
options: ['Asia', 'Europe', 'Africa', 'South America'],
correct: 2,
explanation: 'Egypt is located primarily in Africa.'
},
{
question: 'What is the capital of Canada?',
options: ['Toronto', 'Vancouver', 'Ottawa', 'Montreal'],
correct: 2,
explanation: 'Ottawa is the capital city of Canada.'
},
{
question: 'Which country is known as the Land of the Rising Sun?',
options: ['China', 'Thailand', 'South Korea', 'Japan'],
correct: 3,
explanation: 'Japan is commonly called the Land of the Rising Sun.'
},
{
question: 'Which European city is divided by the Danube River?',
options: ['Paris', 'Budapest', 'Madrid', 'Oslo'],
correct: 1,
explanation: 'The Danube River divides Budapest into Buda and Pest.'
},
{
question: 'Which country has the city of Marrakech?',
options: ['Morocco', 'Tunisia', 'Algeria', 'Turkey'],
correct: 0,
explanation: 'Marrakech is a major city in Morocco.'
},
{
question: 'Which U.S. state is known as the Aloha State?',
options: ['Florida', 'California', 'Hawaii', 'Alaska'],
correct: 2,
explanation: 'Hawaii is nicknamed the Aloha State.'
},
{
question: 'What is the smallest country in the world?',
options: ['Monaco', 'Malta', 'Vatican City', 'Luxembourg'],
correct: 2,
explanation: 'Vatican City is the smallest independent state.'
},
{
question: 'Which continent has the most countries?',
options: ['Europe', 'Africa', 'Asia', 'South America'],
correct: 1,
explanation: 'Africa has the highest number of recognized countries.'
},
{
question: 'Which country is home to the Great Barrier Reef?',
options: ['Indonesia', 'Australia', 'Philippines', 'New Zealand'],
correct: 1,
explanation: 'The Great Barrier Reef lies off the coast of Australia.'
},
{
question: 'What is the capital of Brazil?',
options: ['Rio de Janeiro', 'Brasilia', 'Sao Paulo', 'Salvador'],
correct: 1,
explanation: 'Brasilia became the capital of Brazil in 1960.'
},
{
question: 'Which river flows through Paris?',
options: ['Seine', 'Rhine', 'Thames', 'Loire'],
correct: 0,
explanation: 'The Seine River runs through Paris.'
},
{
question: 'Which country borders both Europe and Asia?',
options: ['Turkey', 'Portugal', 'Ireland', 'Belgium'],
correct: 0,
explanation: 'Turkey spans both Europe and Asia.'
},
{
question: 'What is the tallest waterfall in the world?',
options: ['Niagara Falls', 'Victoria Falls', 'Angel Falls', 'Iguazu Falls'],
correct: 2,
explanation: 'Angel Falls in Venezuela is the tallest waterfall.'
},
{
question: 'Which country has the most natural lakes?',
options: ['Russia', 'Canada', 'United States', 'Finland'],
correct: 1,
explanation: 'Canada contains more lakes than any other country.'
},
{
question: 'Which mountain is the highest in Africa?',
options: ['Mount Kenya', 'Kilimanjaro', 'Atlas Mountain', 'Mount Elgon'],
correct: 1,
explanation: 'Mount Kilimanjaro is the highest mountain in Africa.'
},
{
question: 'What is the capital of South Korea?',
options: ['Busan', 'Seoul', 'Incheon', 'Daegu'],
correct: 1,
explanation: 'Seoul is the capital and largest city of South Korea.'
},
{
question: 'Which sea separates Europe and Africa?',
options: ['Baltic Sea', 'Mediterranean Sea', 'Black Sea', 'Caspian Sea'],
correct: 1,
explanation: 'The Mediterranean Sea lies between Europe and Africa.'
},
{
question: 'Which country contains the city of Petra?',
options: ['Jordan', 'Israel', 'Egypt', 'Iran'],
correct: 0,
explanation: 'Petra is an ancient city located in Jordan.'
},
{
question: 'Which continent is the driest inhabited continent?',
options: ['Africa', 'Australia', 'Europe', 'Asia'],
correct: 1,
explanation: 'Australia is the driest inhabited continent.'
}
]
},
movies: {
id: 'movies',
name: 'Movies',
emoji: '🎬',
questions: [
{
question: "Who directed the movie 'Titanic'?",
options: ['Steven Spielberg', 'Christopher Nolan', 'James Cameron', 'Ridley Scott'],
correct: 2,
explanation: 'James Cameron directed Titanic.'
},
{
question: "Which movie features the quote 'I'll be back'?",
options: ['Rocky', 'The Terminator', 'Die Hard', 'Predator'],
correct: 1,
explanation: 'The famous quote comes from The Terminator.'
},
{
question: 'Who played Iron Man in the Marvel Cinematic Universe?',
options: ['Chris Evans', 'Robert Downey Jr.', 'Mark Ruffalo', 'Tom Holland'],
correct: 1,
explanation: 'Robert Downey Jr. portrayed Tony Stark.'
},
{
question: 'Which film won the Academy Award for Best Picture in 1994?',
options: ['Pulp Fiction', 'The Shawshank Redemption', 'Forrest Gump', 'Speed'],
correct: 2,
explanation: 'Forrest Gump won Best Picture at the Oscars.'
},
{
question: 'What is the highest-grossing film of all time without inflation adjustment?',
options: ['Avatar', 'Titanic', 'Avengers: Endgame', 'Star Wars: The Force Awakens'],
correct: 0,
explanation: 'Avatar remains the highest-grossing movie worldwide.'
},
{
question: 'Which actor played the Joker in The Dark Knight?',
options: ['Joaquin Phoenix', 'Jack Nicholson', 'Heath Ledger', 'Jared Leto'],
correct: 2,
explanation: 'Heath Ledger portrayed the Joker in The Dark Knight.'
},
{
question: 'Which movie franchise features the character Luke Skywalker?',
options: ['Star Trek', 'Star Wars', 'Dune', 'Alien'],
correct: 1,
explanation: 'Luke Skywalker is a central character in Star Wars.'
},
{
question: "Who directed 'Pulp Fiction'?",
options: ['Martin Scorsese', 'Quentin Tarantino', 'David Fincher', 'Guy Ritchie'],
correct: 1,
explanation: 'Quentin Tarantino directed Pulp Fiction.'
},
{
question: 'Which movie is about dreams within dreams?',
options: ['Interstellar', 'Inception', 'Memento', 'The Matrix'],
correct: 1,
explanation: 'Inception explores layered dream worlds.'
},
{
question: 'What color pill does Neo take in The Matrix?',
options: ['Blue', 'Green', 'Yellow', 'Red'],
correct: 3,
explanation: 'Neo chooses the red pill in The Matrix.'
},
{
question: "Which animated film features the song 'Let It Go'?",
options: ['Moana', 'Frozen', 'Tangled', 'Coco'],
correct: 1,
explanation: "Let It Go appears in Disney's Frozen."
},
{
question: 'Who played Jack Sparrow in Pirates of the Caribbean?',
options: ['Orlando Bloom', 'Johnny Depp', 'Brad Pitt', 'Tom Cruise'],
correct: 1,
explanation: 'Johnny Depp portrayed Captain Jack Sparrow.'
},
{
question: 'Which movie features a giant shark terrorizing a beach town?',
options: ['Deep Blue Sea', 'Jaws', 'The Meg', 'Open Water'],
correct: 1,
explanation: 'Jaws centers around a deadly shark attack.'
},
{
question: 'Which film begins with a bank robbery involving the Joker?',
options: ['Batman Begins', 'Joker', 'The Dark Knight', 'Heat'],
correct: 2,
explanation: "The Dark Knight opens with the Joker's bank heist."
},
{
question: 'Who directed the Lord of the Rings trilogy?',
options: ['Peter Jackson', 'George Lucas', 'Tim Burton', 'Ron Howard'],
correct: 0,
explanation: 'Peter Jackson directed the trilogy.'
},
{
question: 'Which movie won Best Picture at the Oscars in 2020?',
options: ['1917', 'Parasite', 'Joker', 'Ford v Ferrari'],
correct: 1,
explanation: 'Parasite won the Academy Award for Best Picture.'
},
{
question: 'Which actor played Wolverine in the X-Men films?',
options: ['Hugh Jackman', 'Christian Bale', 'Matt Damon', 'Chris Hemsworth'],
correct: 0,
explanation: 'Hugh Jackman is famous for portraying Wolverine.'
},
{
question: 'What fictional African nation appears in Black Panther?',
options: ['Zamunda', 'Genosha', 'Wakanda', 'Latveria'],
correct: 2,
explanation: 'Wakanda is the fictional nation in Black Panther.'
},
{
question: 'Which movie features the character Hannibal Lecter?',
options: ['Seven', 'The Silence of the Lambs', 'Zodiac', 'Psycho'],
correct: 1,
explanation: 'Hannibal Lecter appears in The Silence of the Lambs.'
},
{
question: 'Who voiced Woody in Toy Story?',
options: ['Tim Allen', 'Tom Hanks', 'Billy Crystal', 'Robin Williams'],
correct: 1,
explanation: 'Tom Hanks provided the voice of Woody.'
},
{
question: 'Which movie is set on the planet Pandora?',
options: ['Dune', 'Avatar', 'Starship Troopers', 'Guardians of the Galaxy'],
correct: 1,
explanation: 'Avatar takes place largely on Pandora.'
},
{
question: 'Which film stars Leonardo DiCaprio as Jordan Belfort?',
options: ['The Revenant', 'Catch Me If You Can', 'The Wolf of Wall Street', 'Shutter Island'],
correct: 2,
explanation: 'Leonardo DiCaprio plays Jordan Belfort in The Wolf of Wall Street.'
},
{
question: "Which movie features the quote 'May the Force be with you'?",
options: ['Star Wars', 'Blade Runner', 'Dune', 'Avatar'],
correct: 0,
explanation: 'The quote is iconic to the Star Wars franchise.'
},
{
question: "Who directed the movie 'Jaws'?",
options: ['George Lucas', 'Steven Spielberg', 'Francis Ford Coppola', 'James Cameron'],
correct: 1,
explanation: 'Steven Spielberg directed Jaws.'
},
{
question: "Which movie tells the story of Facebook's creation?",
options: ['Steve Jobs', 'The Internship', 'The Social Network', 'Moneyball'],
correct: 2,
explanation: 'The Social Network dramatizes the founding of Facebook.'
}
]
},
general: {
id: 'general',
name: 'General Knowledge',
emoji: '🧠',
questions: [
{
question: 'Who painted the Mona Lisa?',
options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Claude Monet'],
correct: 2,
explanation: 'Leonardo da Vinci painted the Mona Lisa.'
},
{
question: 'What planet is known as the Red Planet?',
options: ['Mars', 'Venus', 'Jupiter', 'Mercury'],
correct: 0,
explanation: 'Mars is called the Red Planet because of its reddish surface.'
},
{
question: 'Which element has the chemical symbol O?',
options: ['Gold', 'Oxygen', 'Osmium', 'Iron'],
correct: 1,
explanation: 'O is the chemical symbol for Oxygen.'
},
{
question: "Who wrote 'Romeo and Juliet'?",
options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
correct: 1,
explanation: 'William Shakespeare wrote Romeo and Juliet.'
},
{
question: 'Which sport uses a shuttlecock?',
options: ['Tennis', 'Squash', 'Badminton', 'Table Tennis'],
correct: 2,
explanation: 'Badminton is played using a shuttlecock.'
},
{
question: 'What is the hardest natural substance on Earth?',
options: ['Iron', 'Diamond', 'Quartz', 'Granite'],
correct: 1,
explanation: 'Diamond is the hardest known natural material.'
},
{
question: 'Which gas do plants absorb from the atmosphere?',
options: ['Oxygen', 'Nitrogen', 'Hydrogen', 'Carbon dioxide'],
correct: 3,
explanation: 'Plants absorb carbon dioxide during photosynthesis.'
},
{
question: 'Who was the first person to walk on the Moon?',
options: ['Buzz Aldrin', 'Yuri Gagarin', 'Neil Armstrong', 'Michael Collins'],
correct: 2,
explanation: 'Neil Armstrong first walked on the Moon in 1969.'
},
{
question: 'Which country invented paper?',
options: ['India', 'Egypt', 'China', 'Greece'],
correct: 2,
explanation: 'Paper was invented in ancient China.'
},
{
question: 'How many continents are there on Earth?',
options: ['5', '6', '7', '8'],
correct: 2,
explanation: 'There are seven continents.'
},
{
question: 'What is the largest mammal?',
options: ['African Elephant', 'Blue Whale', 'Giraffe', 'Hippopotamus'],
correct: 1,
explanation: 'The blue whale is the largest mammal on Earth.'
},
{
question: 'Which instrument has 88 keys?',
options: ['Violin', 'Piano', 'Flute', 'Trumpet'],
correct: 1,
explanation: 'A standard piano has 88 keys.'
},
{
question: 'Which scientist developed the theory of relativity?',
options: ['Isaac Newton', 'Galileo Galilei', 'Nikola Tesla', 'Albert Einstein'],
correct: 3,
explanation: 'Albert Einstein developed the theory of relativity.'
},
{
question: 'What is the main language spoken in Brazil?',
options: ['Spanish', 'Portuguese', 'French', 'English'],
correct: 1,
explanation: 'Portuguese is the official language of Brazil.'
},
{
question: 'Which organ pumps blood through the human body?',
options: ['Liver', 'Lungs', 'Heart', 'Brain'],
correct: 2,
explanation: 'The heart pumps blood throughout the body.'
},
{
question: 'Who composed the Four Seasons?',
options: ['Mozart', 'Bach', 'Vivaldi', 'Beethoven'],
correct: 2,
explanation: 'Antonio Vivaldi composed The Four Seasons.'
},
{
question: 'What is H2O commonly known as?',
options: ['Salt', 'Hydrogen', 'Water', 'Oxygen'],
correct: 2,
explanation: 'H2O is the chemical formula for water.'
},
{
question: 'Which empire built the Colosseum?',
options: ['Greek Empire', 'Roman Empire', 'Ottoman Empire', 'British Empire'],
correct: 1,
explanation: 'The Colosseum was built during the Roman Empire.'
},
{
question: 'Which planet has the most moons?',
options: ['Earth', 'Mars', 'Saturn', 'Venus'],
correct: 2,
explanation: 'Saturn currently has the highest known number of moons.'
},
{
question: 'What is the square root of 144?',
options: ['10', '11', '12', '13'],
correct: 2,
explanation: '12 multiplied by 12 equals 144.'
},
{
question: 'Which blood type is known as the universal donor?',
options: ['AB+', 'O-', 'A+', 'B-'],
correct: 1,
explanation: 'O-negative blood can be donated to most recipients.'
},
{
question: 'Who discovered penicillin?',
options: ['Marie Curie', 'Alexander Fleming', 'Louis Pasteur', 'Isaac Newton'],
correct: 1,
explanation: 'Alexander Fleming discovered penicillin in 1928.'
},
{
question: 'Which chess piece can move in an L-shape?',
options: ['Bishop', 'Rook', 'Knight', 'Queen'],
correct: 2,
explanation: 'The knight moves in an L-shaped pattern.'
},
{
question: 'What is the freezing point of water in Celsius?',
options: ['0', '32', '100', '-10'],
correct: 0,
explanation: 'Water freezes at 0 degrees Celsius.'
},
{
question: 'Which ancient civilization built Machu Picchu?',
options: ['Maya', 'Aztec', 'Roman', 'Inca'],
correct: 3,
explanation: 'Machu Picchu was built by the Inca civilization.'
}
]
}
};

