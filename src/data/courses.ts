import { Course } from '../types';

export const COURSES: Course[] = [
  // 1. Python 101 (The Legend of Python)
  {
    id: 'python',
    title: 'The Legend of Python',
    tagline: 'Embark on an epic text-based quest to master Python fundamentals.',
    description: 'Learn the most popular and friendly language in the world through interactive quests, variables, loops, conditional decisions, and custom text adventure games.',
    badgeId: 'python-initiate',
    iconName: 'Terminal',
    color: 'emerald',
    level: 'Beginner',
    estimatedHours: 8,
    totalXp: 950,
    chapters: [
      {
        id: 'py-ch-1',
        courseId: 'python',
        number: 1,
        title: 'Chapter 1: The First Incantation',
        description: 'Wake up in the digital forest and cast your first lines of Python code.',
        iconName: 'Sparkles',
        lessons: [
          {
            id: 'py-1-1',
            courseId: 'python',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. Hello World!',
            subtitle: 'The traditional greeting to the compiler gods',
            description: 'Before an apprentice can cast grand spells, they must whisper the ancient greeting to the terminal terminal.',
            storyContext: 'You find an ancient glowing tablet half-buried in moss. An engraved rune whispers: "Speak to me, traveler."',
            theory: `In Python, we use the \`print()\` function to output text or numbers to the console screen. Text must be wrapped in matching quotation marks.

Example:
\`\`\`python
print("Greetings, adventurer!")
print(42)
\`\`\``,
            codeSnippetExample: 'print("Hello, Codédex!")',
            starterCode: '# Cast your greeting spell below:\nprint("Hello, World!")\n',
            solutionCode: 'print("Hello, World!")',
            language: 'python',
            xpReward: 50,
            objectives: [
              'Use the `print()` function to output text.',
              'Ensure your output includes `"Hello, World!"` or `"Hello, Codédex!"`.',
            ],
            hints: [
              'Type `print("Hello, World!")` and click Run Code (Ctrl+Enter).',
              'Check that you have opening and closing quotation marks.',
            ],
            testCases: [
              {
                id: 'py-1-1-t1',
                description: 'Checks if print() outputs the greeting',
                expectedPattern: /Hello/i,
              },
            ],
          },
          {
            id: 'py-1-2',
            courseId: 'python',
            chapterNumber: 1,
            lessonNumber: 2,
            title: '2. Mana & Variables',
            subtitle: 'Storing power inside named memory containers',
            description: 'Variables are labeled storage boxes in your computer’s memory where you can keep numbers, names, and health points.',
            storyContext: 'To survive the journey, you must record your character name and starting health points (HP).',
            theory: `In Python, creating a variable is as simple as writing its name, an equals sign \`=\`, and its value.

\`\`\`python
hero_name = "Dex"
hp = 100
gold = 25
print("Player:", hero_name)
print("HP:", hp)
\`\`\``,
            codeSnippetExample: 'player_name = "Aria"\nplayer_hp = 100\nprint(player_name, player_hp)',
            starterCode: '# 1. Create a variable called player_name with any name string\nplayer_name = "Adventurer"\n\n# 2. Create a variable called player_level with an integer\nplayer_level = 1\n\n# 3. Print both variables\nprint("Player:", player_name)\nprint("Level:", player_level)\n',
            solutionCode: 'player_name = "Dex"\nplayer_level = 1\nprint("Player:", player_name)\nprint("Level:", player_level)',
            language: 'python',
            xpReward: 60,
            objectives: [
              'Define a `player_name` variable with a string value.',
              'Define a `player_level` variable with an integer value.',
              'Output both values using `print()`.',
            ],
            hints: [
              'Use `=` for assignment without extra quotes around the variable name.',
              'Example: `player_name = "Luna"`',
            ],
            testCases: [
              {
                id: 'py-1-2-t1',
                description: 'Output must show player information',
                expectedPattern: /Player:.*Level:/s,
              },
            ],
          },
          {
            id: 'py-1-3',
            courseId: 'python',
            chapterNumber: 1,
            lessonNumber: 3,
            title: '3. Temperature Converter',
            subtitle: 'Converting Fahrenheit to Celsius with Python arithmetic',
            description: 'Perform mathematical operations to convert temperatures in the frozen peaks of Codédex.',
            theory: `Python supports standard arithmetic: \`+\`, \`-\`, \`*\`, \`/\`, and parentheses \`()\`.
Formula: \`celsius = (fahrenheit - 32) / 1.8\`

\`\`\`python
temp_f = 72
temp_c = (temp_f - 32) / 1.8
print("Temp in Celsius:", round(temp_c, 1))
\`\`\``,
            starterCode: '# Convert 68 Fahrenheit to Celsius:\nfahrenheit = 68\ncelsius = (fahrenheit - 32) / 1.8\nprint("Celsius:", celsius)\n',
            solutionCode: 'fahrenheit = 68\ncelsius = (fahrenheit - 32) / 1.8\nprint("Celsius:", celsius)',
            language: 'python',
            xpReward: 60,
            objectives: [
              'Calculate Celsius using mathematical operators.',
              'Print the resulting Celsius value.',
            ],
            hints: ['Formula is `(fahrenheit - 32) / 1.8`.'],
            testCases: [
              {
                id: 'py-1-3-t1',
                description: 'Calculates 20 Celsius for 68 Fahrenheit',
                expectedPattern: /20/i,
              },
            ],
          },
        ],
      },
      {
        id: 'py-ch-2',
        courseId: 'python',
        number: 2,
        title: 'Chapter 2: The Forked Path (Control Flow)',
        description: 'Guide your character with if, elif, else conditional statements.',
        iconName: 'Compass',
        lessons: [
          {
            id: 'py-2-1',
            courseId: 'python',
            chapterNumber: 2,
            lessonNumber: 1,
            title: '1. The Magic 8-Ball',
            subtitle: 'Random fortunes and conditional branches',
            description: 'Ask the oracle a question and generate random answers based on integer numbers.',
            theory: `Use \`if\`, \`elif\`, and \`else\` to make decisions in code:

\`\`\`python
num = 2
if num == 1:
    print("Yes - definitely.")
elif num == 2:
    print("Ask again later.")
else:
    print("Outlook not so good.")
\`\`\``,
            starterCode: 'question = "Will I become a master coder?"\nnum = 1\n\nprint("Question:", question)\nif num == 1:\n    print("Magic 8-Ball: Yes - definitely.")\nelif num == 2:\n    print("Magic 8-Ball: Most likely.")\nelse:\n    print("Magic 8-Ball: Ask again later.")\n',
            solutionCode: 'print("Magic 8-Ball: Yes - definitely.")',
            language: 'python',
            xpReward: 70,
            objectives: ['Use `if` and `elif` conditionals to branch output.'],
            hints: ['Compare numbers using `==`.'],
            testCases: [
              {
                id: 'py-2-1-t1',
                description: 'Prints Magic 8-Ball response',
                expectedPattern: /Magic 8-Ball:/i,
              },
            ],
          },
          {
            id: 'py-2-2',
            courseId: 'python',
            chapterNumber: 2,
            lessonNumber: 2,
            title: '2. The Sorting Hat',
            subtitle: 'Scoring quiz choices to assign houses',
            description: 'Tally points across Gryffindor, Ravenclaw, Hufflepuff, and Slytherin.',
            theory: `Count scores using accumulator variables and compare who has the maximum score with conditional checks.`,
            starterCode: 'gryffindor = 0\nslytherin = 0\nravenclaw = 0\nhufflepuff = 0\n\n# Answer Q1: Dawn or Dusk?\nanswer = "Dawn"\nif answer == "Dawn":\n    gryffindor += 1\n    ravenclaw += 1\nelse:\n    slytherin += 1\n    hufflepuff += 1\n\nprint(f"Gryffindor points: {gryffindor}")\n',
            solutionCode: 'gryffindor = 1\nprint(f"Gryffindor points: {gryffindor}")',
            language: 'python',
            xpReward: 75,
            objectives: ['Update house points conditionally.'],
            hints: ['Use `+= 1` to increment scores.'],
            testCases: [
              {
                id: 'py-2-2-t1',
                description: 'Outputs house points',
                expectedPattern: /Gryffindor points:/i,
              },
            ],
          },
        ],
      },
      {
        id: 'py-ch-3',
        courseId: 'python',
        number: 3,
        title: 'Chapter 3: Loops & Collections',
        description: 'Tame wild for and while loops to iterate over inventory bags.',
        iconName: 'Repeat',
        lessons: [
          {
            id: 'py-3-1',
            courseId: 'python',
            chapterNumber: 3,
            lessonNumber: 1,
            title: '1. The Infinite Dungeon (While Loops)',
            subtitle: 'Looping until a condition is broken',
            description: 'Dodge dungeon traps while your shield durability holds up.',
            theory: `A \`while\` loop repeats code as long as its condition is \`True\`:

\`\`\`python
shield = 3
while shield > 0:
    print(f"Shield holding at {shield}!")
    shield -= 1
print("Shield shattered!")
\`\`\``,
            starterCode: 'shield = 3\nwhile shield > 0:\n    print(f"Shield absorbs attack! HP remaining: {shield}")\n    shield -= 1\n\nprint("Shield broken! Time to strike back!")\n',
            solutionCode: 'shield = 3\nwhile shield > 0:\n    print(f"Shield absorbs attack! HP remaining: {shield}")\n    shield -= 1\nprint("Shield broken! Time to strike back!")',
            language: 'python',
            xpReward: 80,
            objectives: ['Execute a while loop with a decreasing counter.'],
            hints: ['Remember to decrement `shield -= 1` to avoid an infinite loop!'],
            testCases: [
              {
                id: 'py-3-1-t1',
                description: 'Loop counts down shield durability',
                expectedPattern: /Shield broken!/i,
              },
            ],
          },
          {
            id: 'py-3-2',
            courseId: 'python',
            chapterNumber: 3,
            lessonNumber: 2,
            title: '2. FizzBuzz: The Arcane Trial',
            subtitle: 'The legendary developer trial',
            description: 'Iterate from 1 to 15: for multiples of 3 print "Fizz", for 5 "Buzz", and for both "FizzBuzz".',
            theory: `Use modulo \`%\` to check if a number divides evenly (\`num % 3 == 0\`).`,
            starterCode: 'for i in range(1, 16):\n    if i % 3 == 0 and i % 5 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)\n',
            solutionCode: 'for i in range(1, 16):\n    if i % 3 == 0 and i % 5 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)',
            language: 'python',
            xpReward: 90,
            objectives: ['Implement FizzBuzz from 1 to 15.'],
            hints: ['Check `i % 15 == 0` first for FizzBuzz.'],
            testCases: [
              {
                id: 'py-3-2-t1',
                description: 'Verifies FizzBuzz output',
                expectedPattern: /FizzBuzz/i,
              },
            ],
          },
        ],
      },
    ],
  },

  // 2. Intermediate Python 202 (The Odyssey of Python)
  {
    id: 'python-intermediate',
    title: 'The Odyssey of Python (202)',
    tagline: 'Deepen your Python mastery with OOP, Dictionaries, and File Operations.',
    description: 'Level up from scriptwriter to software engineer. Learn Object-Oriented Programming (OOP), classes, methods, list comprehensions, lambda expressions, dictionary lookups, and error handling.',
    badgeId: 'py-odyssey',
    iconName: 'Code2',
    color: 'emerald',
    level: 'Intermediate',
    estimatedHours: 10,
    totalXp: 1100,
    chapters: [
      {
        id: 'py2-ch-1',
        courseId: 'python-intermediate',
        number: 1,
        title: 'Chapter 1: Dictionaries & Spellbooks',
        description: 'Store key-value pairs, weapon stats, and quest inventories.',
        iconName: 'BookOpen',
        lessons: [
          {
            id: 'py2-1-1',
            courseId: 'python-intermediate',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. Key-Value Grimoires',
            subtitle: 'Dictionaries in Python',
            description: 'Build a grimoire of mythical beasts with stats, elements, and weakness attributes.',
            theory: `Dictionaries store pairs of keys and values inside curly braces \`{}\`.

\`\`\`python
grimoire = {
    "Dragon": {"hp": 500, "element": "Fire"},
    "Frost Giant": {"hp": 350, "element": "Ice"}
}
print(grimoire["Dragon"]["element"])
\`\`\``,
            starterCode: '# Build a hero stats dictionary:\nhero_stats = {\n    "name": "Dex",\n    "class": "Battle Mage",\n    "hp": 250,\n    "mana": 180,\n    "spells": ["Fireball", "Arcane Shield", "Teleport"]\n}\n\nprint("Hero:", hero_stats["name"])\nprint("Mana:", hero_stats["mana"])\nprint("Spells:", len(hero_stats["spells"]))\n',
            solutionCode: 'hero_stats = {"name": "Dex", "mana": 180}\nprint("Hero:", hero_stats["name"])\nprint("Mana:", hero_stats["mana"])',
            language: 'python',
            xpReward: 75,
            objectives: [
              'Create a dictionary with keys and nested lists.',
              'Access dictionary properties using brackets `dict[key]`.',
            ],
            hints: ['Use `hero_stats["name"]` to access the value for the `"name"` key.'],
            testCases: [
              {
                id: 'py2-1-1-t1',
                description: 'Verifies dictionary keys output',
                expectedPattern: /Hero: Dex.*Mana: 180/s,
              },
            ],
          },
          {
            id: 'py2-1-2',
            courseId: 'python-intermediate',
            chapterNumber: 1,
            lessonNumber: 2,
            title: '2. List Comprehensions',
            subtitle: 'Elegant one-line list transformations',
            description: 'Upgrade your mana potions by transforming numbers with clean comprehension syntax.',
            theory: `List comprehensions create new lists in a single concise line:

\`\`\`python
numbers = [1, 2, 3, 4, 5]
doubled = [n * 2 for n in numbers]
evens = [n for n in numbers if n % 2 == 0]
\`\`\``,
            starterCode: 'base_potions = [10, 25, 50, 75, 100]\n\n# Boost all potion potencies by 50%:\nboosted_potions = [p * 1.5 for p in base_potions]\n\nprint("Boosted Potions:", boosted_potions)\n',
            solutionCode: 'base_potions = [10, 25, 50, 75, 100]\nboosted_potions = [p * 1.5 for p in base_potions]\nprint("Boosted Potions:", boosted_potions)',
            language: 'python',
            xpReward: 80,
            objectives: ['Use list comprehension syntax `[expr for item in list]`.', 'Print boosted potion numbers.'],
            hints: ['Syntax: `[p * 1.5 for p in base_potions]`.'],
            testCases: [
              {
                id: 'py2-1-2-t1',
                description: 'Verifies comprehension result',
                expectedPattern: /Boosted Potions:/i,
              },
            ],
          },
        ],
      },
      {
        id: 'py2-ch-2',
        courseId: 'python-intermediate',
        number: 2,
        title: 'Chapter 2: Object-Oriented Realm (Classes & Objects)',
        description: 'Model real-world entities with classes, methods, and encapsulation.',
        iconName: 'Cpu',
        lessons: [
          {
            id: 'py2-2-1',
            courseId: 'python-intermediate',
            chapterNumber: 2,
            lessonNumber: 1,
            title: '1. The Hero Class',
            subtitle: 'Defining classes, __init__ constructors, and methods',
            description: 'Design a reusable Hero class to spawn multiple party members.',
            theory: `Classes define blueprints for objects:

\`\`\`python
class Adventurer:
    def __init__(self, name, role):
        self.name = name
        self.role = role
        self.hp = 100

    def attack(self, target):
        print(f"{self.name} attacks {target} for 25 damage!")
\`\`\``,
            starterCode: 'class Adventurer:\n    def __init__(self, name, role, hp=100):\n        self.name = name\n        self.role = role\n        self.hp = hp\n\n    def take_damage(self, amount):\n        self.hp -= amount\n        print(f"{self.name} took {amount} dmg! Remaining HP: {self.hp}")\n\nhero = Adventurer("Dex", "Mage", 120)\nhero.take_damage(30)\n',
            solutionCode: 'hero = Adventurer("Dex", "Mage", 120)\nhero.take_damage(30)',
            language: 'python',
            xpReward: 95,
            objectives: [
              'Instantiate an object from the Adventurer class.',
              'Call the method `take_damage()`.',
            ],
            hints: ['Call `hero.take_damage(30)` to test the method.'],
            testCases: [
              {
                id: 'py2-2-1-t1',
                description: 'Verifies method output and remaining HP',
                expectedPattern: /Remaining HP: 90/i,
              },
            ],
          },
        ],
      },
    ],
  },

  // 3. SQL 101 (The Relational Realm)
  {
    id: 'sql',
    title: 'The Relational Realm: SQL',
    tagline: 'Master database querying, filtering, aggregations, and table JOINs.',
    description: 'Learn SQL (Structured Query Language) to store, retrieve, filter, and organize massive datasets. Explore SELECT, WHERE, ORDER BY, GROUP BY, aggregations, and multi-table JOINs.',
    badgeId: 'sql-titan',
    iconName: 'Database',
    color: 'sky',
    level: 'Beginner',
    estimatedHours: 8,
    totalXp: 900,
    chapters: [
      {
        id: 'sql-ch-1',
        courseId: 'sql',
        number: 1,
        title: 'Chapter 1: Querying the Vault',
        description: 'Read records from database tables using SELECT and WHERE clauses.',
        iconName: 'Search',
        lessons: [
          {
            id: 'sql-1-1',
            courseId: 'sql',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. The Grand SELECT',
            subtitle: 'Extracting columns from table records',
            description: 'Query the `adventurers` table to list all heroes in the realm.',
            storyContext: 'The guild master needs an inventory of all active heroes currently in the kingdom.',
            theory: `SQL is used to talk to databases. The \`SELECT\` statement retrieves columns from a table.

\`\`\`sql
SELECT name, class, level FROM adventurers;
\`\`\`

To select every column, use the wildcard asterisk \`*\`:
\`\`\`sql
SELECT * FROM adventurers;
\`\`\``,
            codeSnippetExample: 'SELECT name, level, gold FROM adventurers;',
            starterCode: '-- Select all columns from the adventurers table:\nSELECT * FROM adventurers;\n',
            solutionCode: 'SELECT * FROM adventurers;',
            language: 'sql',
            xpReward: 55,
            objectives: [
              'Write a valid `SELECT * FROM adventurers;` query.',
              'Inspect the formatted ASCII database response table.',
            ],
            hints: ['End your SQL statement with a semicolon `;`.'],
            testCases: [
              {
                id: 'sql-1-1-t1',
                description: 'Verifies SELECT query returns adventurer rows',
                expectedPattern: /Dex/i,
              },
            ],
          },
          {
            id: 'sql-1-2',
            courseId: 'sql',
            chapterNumber: 1,
            lessonNumber: 2,
            title: '2. Filtering with WHERE & ORDER BY',
            subtitle: 'Finding high-level warriors and sorting by wealth',
            description: 'Filter adventurers who are Level 10 or higher and order them by gold descending.',
            theory: `Use \`WHERE\` to filter rows and \`ORDER BY\` to sort them:

\`\`\`sql
SELECT name, level, gold 
FROM adventurers 
WHERE level >= 10 
ORDER BY gold DESC;
\`\`\``,
            starterCode: '-- Find adventurers with level >= 10, ordered by gold DESC:\nSELECT name, class, level, gold \nFROM adventurers \nWHERE level >= 10 \nORDER BY gold DESC;\n',
            solutionCode: 'SELECT name, class, level, gold FROM adventurers WHERE level >= 10 ORDER BY gold DESC;',
            language: 'sql',
            xpReward: 65,
            objectives: [
              'Add a `WHERE level >= 10` filter clause.',
              'Add `ORDER BY gold DESC` sorting clause.',
            ],
            hints: ['ORDER BY comes after the WHERE clause.'],
            testCases: [
              {
                id: 'sql-1-2-t1',
                description: 'Verifies filtered and sorted results',
                expectedPattern: /Aria/i,
              },
            ],
          },
        ],
      },
      {
        id: 'sql-ch-2',
        courseId: 'sql',
        number: 2,
        title: 'Chapter 2: Aggregations & Table Alliances (JOINs)',
        description: 'Calculate average party levels and join adventurers with their guilds.',
        iconName: 'Link',
        lessons: [
          {
            id: 'sql-2-1',
            courseId: 'sql',
            chapterNumber: 2,
            lessonNumber: 1,
            title: '1. Aggregate Magic (COUNT & AVG)',
            subtitle: 'Calculating statistics across database tables',
            description: 'Calculate the total count and average level of all adventurers.',
            theory: `SQL functions like \`COUNT()\`, \`AVG()\`, \`SUM()\`, \`MAX()\`, and \`MIN()\` compute summaries:

\`\`\`sql
SELECT COUNT(*) FROM adventurers;
SELECT AVG(level) FROM adventurers;
\`\`\``,
            starterCode: '-- Calculate the total number of adventurers:\nSELECT COUNT(*) FROM adventurers;\n',
            solutionCode: 'SELECT COUNT(*) FROM adventurers;',
            language: 'sql',
            xpReward: 70,
            objectives: ['Use `COUNT(*)` to count rows.'],
            hints: ['Wrap the wildcard in count: `COUNT(*)`.'],
            testCases: [
              {
                id: 'sql-2-1-t1',
                description: 'Verifies aggregate count calculation',
                expectedPattern: /COUNT\(\*\)/i,
              },
            ],
          },
          {
            id: 'sql-2-2',
            courseId: 'sql',
            chapterNumber: 2,
            lessonNumber: 2,
            title: '2. The Guild Alliance (INNER JOIN)',
            subtitle: 'Merging rows from multiple relational tables',
            description: 'Join `adventurers` and `guilds` on `guild_id` to view guild names next to hero profiles.',
            theory: `Use \`JOIN ... ON\` to connect tables sharing a common key:

\`\`\`sql
SELECT adventurers.name, adventurers.class, guilds.guild_name
FROM adventurers
JOIN guilds ON adventurers.guild_id = guilds.guild_id;
\`\`\``,
            starterCode: '-- Join adventurers with guilds table:\nSELECT adventurers.name, adventurers.class, guilds.guild_name, guilds.region\nFROM adventurers\nJOIN guilds ON adventurers.guild_id = guilds.guild_id;\n',
            solutionCode: 'SELECT adventurers.name, guilds.guild_name FROM adventurers JOIN guilds ON adventurers.guild_id = guilds.guild_id;',
            language: 'sql',
            xpReward: 85,
            objectives: [
              'Join the `adventurers` and `guilds` tables.',
              'Display columns from both relational sources.',
            ],
            hints: ['Specify the matching key in the ON clause: `adventurers.guild_id = guilds.guild_id`.'],
            testCases: [
              {
                id: 'sql-2-2-t1',
                description: 'Verifies multi-table JOIN output with guild names',
                expectedPattern: /Knights of the Pixel/i,
              },
            ],
          },
        ],
      },
    ],
  },

  // 4. The Citadel of C++ (C++ 101)
  {
    id: 'cpp',
    title: 'The Citadel of C++',
    tagline: 'Harness high-performance systems programming with C++ fundamentals.',
    description: 'Step into the realm of compiled languages. Master standard input/output with std::cout, primitive types, loops, std::vector dynamic arrays, functions, and object-oriented structs.',
    badgeId: 'cpp-berserker',
    iconName: 'Cpu',
    color: 'indigo',
    level: 'Beginner',
    estimatedHours: 10,
    totalXp: 1050,
    chapters: [
      {
        id: 'cpp-ch-1',
        courseId: 'cpp',
        number: 1,
        title: 'Chapter 1: The Foundry & std::cout',
        description: 'Write, compile, and stream data to the terminal in C++.',
        iconName: 'Sparkles',
        lessons: [
          {
            id: 'cpp-1-1',
            courseId: 'cpp',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. Hello, C++ Citadel!',
            subtitle: 'The main() entry function and cout streams',
            description: 'Write your first C++ program using the standard iostream library.',
            theory: `C++ programs start inside the \`int main()\` function. We use \`std::cout\` to send output to the terminal:

\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Greetings from the Citadel!" << std::endl;
    return 0;
}
\`\`\``,
            starterCode: '#include <iostream>\n\nint main() {\n    // Output your greeting below:\n    std::cout << "Hello, Codédex C++!" << std::endl;\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\nint main() { std::cout << "Hello, Codédex C++!" << std::endl; return 0; }',
            language: 'cpp',
            xpReward: 60,
            objectives: [
              'Use `std::cout <<` to stream text to stdout.',
              'End the line with `std::endl;` and return 0.',
            ],
            hints: ['Remember to include semicolons `;` at the end of each statement.'],
            testCases: [
              {
                id: 'cpp-1-1-t1',
                description: 'Verifies std::cout output',
                expectedPattern: /Hello, Codédex C\+\+/i,
              },
            ],
          },
          {
            id: 'cpp-1-2',
            courseId: 'cpp',
            chapterNumber: 1,
            lessonNumber: 2,
            title: '2. Types, HP & Mana',
            subtitle: 'Statically-typed variables in C++',
            description: 'Declare integer, double, and boolean variables to track character statistics.',
            theory: `In C++, every variable must declare its type explicitly:

\`\`\`cpp
int hp = 250;
double crit_rate = 0.15;
std::string hero = "Dex";
bool is_alive = true;
\`\`\``,
            starterCode: '#include <iostream>\n#include <string>\n\nint main() {\n    int hp = 250;\n    int damage = 42;\n    std::cout << "Hero HP: " << hp << ", Base Attack: " << damage << std::endl;\n    return 0;\n}\n',
            solutionCode: 'int hp = 250;\nint damage = 42;\nstd::cout << "Hero HP: " << hp << ", Base Attack: " << damage << std::endl;',
            language: 'cpp',
            xpReward: 70,
            objectives: ['Declare typed C++ variables and output them.'],
            hints: ['Chain variables using `<<`: `std::cout << "HP: " << hp;`.'],
            testCases: [
              {
                id: 'cpp-1-2-t1',
                description: 'Checks formatted hero stat output',
                expectedPattern: /Hero HP: 250/i,
              },
            ],
          },
        ],
      },
      {
        id: 'cpp-ch-2',
        courseId: 'cpp',
        number: 2,
        title: 'Chapter 2: Vectors & Functions',
        description: 'Store dynamic collections with std::vector and encapsulate spells into reusable functions.',
        iconName: 'Layers',
        lessons: [
          {
            id: 'cpp-2-1',
            courseId: 'cpp',
            chapterNumber: 2,
            lessonNumber: 1,
            title: '1. Dynamic Vectors (std::vector)',
            subtitle: 'Adding and sizing elements dynamically',
            description: 'Create an inventory vector and push new loot items into it.',
            theory: `Vectors are resizable arrays in C++:

\`\`\`cpp
#include <vector>
std::vector<int> scores = {90, 85, 95};
scores.push_back(100);
std::cout << "Count: " << scores.size() << std::endl;
\`\`\``,
            starterCode: '#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> loot = {10, 20, 30};\n    loot.push_back(50);\n    std::cout << "Inventory Count: " << loot.size() << std::endl;\n    return 0;\n}\n',
            solutionCode: 'std::cout << "Inventory Count: " << loot.size() << std::endl;',
            language: 'cpp',
            xpReward: 80,
            objectives: ['Use `std::vector` and `.push_back()`.', 'Print the size of the vector.'],
            hints: ['Use `.size()` to get the length of the vector.'],
            testCases: [
              {
                id: 'cpp-2-1-t1',
                description: 'Checks vector output',
                expectedPattern: /Inventory Count:/i,
              },
            ],
          },
        ],
      },
    ],
  },

  // 5. Terminal Odyssey: Command Line (CLI 101)
  {
    id: 'command-line',
    title: 'Terminal Odyssey: Command Line',
    tagline: 'Navigate file systems, pipe streams, and master the Unix shell.',
    description: 'Conquer the black-box terminal. Learn essential Linux/Unix commands: directory navigation (pwd, ls, cd), file operations (mkdir, touch, cp, mv, rm), text filters (cat, grep), and powerful stream pipes (|).',
    badgeId: 'terminal-wizard',
    iconName: 'Terminal',
    color: 'emerald',
    level: 'Beginner',
    estimatedHours: 5,
    totalXp: 600,
    chapters: [
      {
        id: 'cli-ch-1',
        courseId: 'command-line',
        number: 1,
        title: 'Chapter 1: Navigating the File Realm',
        description: 'Discover your location in the file tree and inspect directory contents.',
        iconName: 'Folder',
        lessons: [
          {
            id: 'cli-1-1',
            courseId: 'command-line',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. pwd & ls',
            subtitle: 'Print working directory and list files',
            description: 'Find out where you are in the filesystem and reveal hidden treasures.',
            theory: `The Command Line Interface (CLI) is the ultimate superpower:
- \`pwd\`: Print Working Directory (where am I?)
- \`ls\`: List contents of the current directory
- \`ls -la\`: List all files including hidden ones with permissions and file sizes.`,
            starterCode: '# 1. Print current working directory:\npwd\n\n# 2. List all files:\nls -la\n',
            solutionCode: 'pwd\nls -la',
            language: 'bash',
            xpReward: 50,
            objectives: ['Run `pwd` to view current path.', 'Run `ls -la` to list files with details.'],
            hints: ['Type `pwd` on one line and `ls -la` on the next line.'],
            testCases: [
              {
                id: 'cli-1-1-t1',
                description: 'Verifies pwd execution output',
                expectedPattern: /\/home\/dex\/realm/i,
              },
            ],
          },
          {
            id: 'cli-1-2',
            courseId: 'command-line',
            chapterNumber: 1,
            lessonNumber: 2,
            title: '2. Directory Sorcery: mkdir & cd',
            subtitle: 'Creating directories and stepping inside them',
            description: 'Create a new secret folder for your potion recipes and step into it.',
            theory: `Use \`mkdir <name>\` to make a directory and \`cd <name>\` to change directories:
\`\`\`bash
mkdir potions
cd potions
pwd
\`\`\``,
            starterCode: '# Create a potions directory and navigate into it:\nmkdir potions\ncd potions\npwd\n',
            solutionCode: 'mkdir potions\ncd potions\npwd',
            language: 'bash',
            xpReward: 55,
            objectives: ['Create a directory with `mkdir`.', 'Navigate into it with `cd`.'],
            hints: ['Commands execute sequentially in the virtual terminal.'],
            testCases: [
              {
                id: 'cli-1-2-t1',
                description: 'Verifies directory creation and navigation',
                expectedPattern: /dex@adventurer-os/i,
              },
            ],
          },
        ],
      },
      {
        id: 'cli-ch-2',
        courseId: 'command-line',
        number: 2,
        title: 'Chapter 2: Streams, Grep & Pipes',
        description: 'Read file contents, filter keywords with grep, and chain commands with pipes.',
        iconName: 'Sliders',
        lessons: [
          {
            id: 'cli-2-1',
            courseId: 'command-line',
            chapterNumber: 2,
            lessonNumber: 1,
            title: '1. Cat & Grep Filter',
            subtitle: 'Finding lines in text files',
            description: 'Search for active quest entries in `quests.txt` using `grep`.',
            theory: `\`cat <file>\` prints the file content.
\`grep "<keyword>" <file>\` searches and returns lines containing that keyword.`,
            starterCode: '# Read the quests file:\ncat quests.txt\n\n# Search for Command Line quest:\ngrep "Command Line" quests.txt\n',
            solutionCode: 'cat quests.txt\ngrep "Command Line" quests.txt',
            language: 'bash',
            xpReward: 60,
            objectives: ['Use `cat` to read file.', 'Use `grep` to filter target lines.'],
            hints: ['Run `cat quests.txt`.'],
            testCases: [
              {
                id: 'cli-2-1-t1',
                description: 'Verifies cat or grep output',
                expectedPattern: /Master the Command Line/i,
              },
            ],
          },
        ],
      },
    ],
  },

  // 6. Version Control Vault: Git & GitHub (Git 101)
  {
    id: 'git',
    title: 'Version Control Vault: Git & GitHub',
    tagline: 'Track history, create branches, and collaborate on open-source repositories.',
    description: 'Never lose your code again. Master Git version control: git init, staging with git add, committing changes with git commit, branching, merging, and syncing with remote GitHub repositories.',
    badgeId: 'git-timetraveler',
    iconName: 'GitBranch',
    color: 'amber',
    level: 'Beginner',
    estimatedHours: 6,
    totalXp: 750,
    chapters: [
      {
        id: 'git-ch-1',
        courseId: 'git',
        number: 1,
        title: 'Chapter 1: Repository Genesis',
        description: 'Initialize a repository, inspect status, stage files, and commit milestones.',
        iconName: 'GitCommit',
        lessons: [
          {
            id: 'git-1-1',
            courseId: 'git',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. git init & git status',
            subtitle: 'Awakening a repository',
            description: 'Initialize a local git repository to begin tracking changes.',
            theory: `Git is a distributed version control system:
- \`git init\`: Creates a hidden \`.git\` directory.
- \`git status\`: Shows tracked and untracked changes.`,
            starterCode: '# Initialize git and check status:\ngit init\ngit status\n',
            solutionCode: 'git init\ngit status',
            language: 'git',
            xpReward: 50,
            objectives: ['Run `git init` to initialize the repo.', 'Run `git status` to see unstaged changes.'],
            hints: ['Type `git init` followed by `git status`.'],
            testCases: [
              {
                id: 'git-1-1-t1',
                description: 'Checks repository initialization output',
                expectedPattern: /Initialized empty Git repository/i,
              },
            ],
          },
          {
            id: 'git-1-2',
            courseId: 'git',
            chapterNumber: 1,
            lessonNumber: 2,
            title: '2. Staging & Committing (git add & commit)',
            subtitle: 'Saving milestones in history',
            description: 'Stage all files with `git add .` and record your first commit snapshot with a descriptive message.',
            theory: `Staging prepares files for snapshotting:
\`\`\`bash
git add .
git commit -m "feat: initial spellbook release"
git log
\`\`\``,
            starterCode: '# Stage files and commit:\ngit add .\ngit commit -m "feat: summon initial RPG spell engine"\ngit log\n',
            solutionCode: 'git add .\ngit commit -m "feat: summon initial RPG spell engine"\ngit log',
            language: 'git',
            xpReward: 65,
            objectives: [
              'Stage changes with `git add .`.',
              'Commit with `git commit -m "..."`.',
              'View history with `git log`.',
            ],
            hints: ['Commit messages should describe the changes clearly.'],
            testCases: [
              {
                id: 'git-1-2-t1',
                description: 'Verifies commit and log history',
                expectedPattern: /feat: summon initial RPG spell engine/i,
              },
            ],
          },
        ],
      },
      {
        id: 'git-ch-2',
        courseId: 'git',
        number: 2,
        title: 'Chapter 2: Parallel Universes (Branching & Remotes)',
        description: 'Branch off into feature timelines and push code to GitHub.',
        iconName: 'GitPullRequest',
        lessons: [
          {
            id: 'git-2-1',
            courseId: 'git',
            chapterNumber: 2,
            lessonNumber: 1,
            title: '1. Branching & Checkout',
            subtitle: 'Creating safe feature branches',
            description: 'Create a new feature branch `feature/dragon-boss` without risking the main timeline.',
            theory: `Branches let multiple developers work simultaneously:
\`\`\`bash
git branch feature/dragon-boss
git checkout feature/dragon-boss
\`\`\``,
            starterCode: '# Create and switch to new branch:\ngit branch feature/dragon-boss\ngit checkout feature/dragon-boss\n',
            solutionCode: 'git branch feature/dragon-boss\ngit checkout feature/dragon-boss',
            language: 'git',
            xpReward: 70,
            objectives: ['Create a branch with `git branch`.', 'Switch with `git checkout`.'],
            hints: ['You can also use `git switch <branch>`.'],
            testCases: [
              {
                id: 'git-2-1-t1',
                description: 'Verifies branch creation and switch',
                expectedPattern: /Switched to branch/i,
              },
            ],
          },
        ],
      },
    ],
  },

  // 7. Data Dimension: NumPy & Data Science (NumPy 101)
  {
    id: 'numpy',
    title: 'Data Dimension: NumPy',
    tagline: 'Unlock numerical computing, vectorization, and multi-dimensional matrices.',
    description: 'Dive into the backbone of modern Python data science and AI. Master multi-dimensional ndarrays, slicing, matrix mathematics, vectorized computations, statistical calculations, and reshaping.',
    badgeId: 'data-alchemist',
    iconName: 'BarChart',
    color: 'sky',
    level: 'Intermediate',
    estimatedHours: 8,
    totalXp: 850,
    chapters: [
      {
        id: 'numpy-ch-1',
        courseId: 'numpy',
        number: 1,
        title: 'Chapter 1: Multi-Dimensional Arrays',
        description: 'Create, inspect, and reshape NumPy ndarrays.',
        iconName: 'Layers',
        lessons: [
          {
            id: 'numpy-1-1',
            courseId: 'numpy',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. The ndarray Foundation',
            subtitle: 'np.array, shapes, and array generation',
            description: 'Create 1D and 2D arrays with NumPy and calculate their dimensions.',
            theory: `NumPy provides lightning-fast vectorized numerical arrays:

\`\`\`python
import numpy as np

# Create array from list:
arr = np.array([10, 20, 30, 40, 50])
print("Array:", arr)
print("Shape:", arr.shape)
print("Mean:", arr.mean())
\`\`\``,
            starterCode: 'import numpy as np\n\n# Create a 1D numpy array of player XP values:\nxp_values = np.array([120, 350, 480, 210, 950])\n\nprint("XP Array:", xp_values)\nprint("Average XP:", xp_values.mean())\nprint("Max XP:", xp_values.max())\n',
            solutionCode: 'import numpy as np\nxp_values = np.array([120, 350, 480, 210, 950])\nprint("XP Array:", xp_values)\nprint("Average XP:", xp_values.mean())',
            language: 'python',
            xpReward: 65,
            objectives: [
              'Create a NumPy array using `np.array()`.',
              'Calculate statistical mean using `.mean()`.',
            ],
            hints: ['Call `xp_values.mean()` to get the average.'],
            testCases: [
              {
                id: 'numpy-1-1-t1',
                description: 'Verifies average XP calculation',
                expectedPattern: /Average XP: 422/i,
              },
            ],
          },
          {
            id: 'numpy-1-2',
            courseId: 'numpy',
            chapterNumber: 1,
            lessonNumber: 2,
            title: '2. Array Generation & Vectorization',
            subtitle: 'np.zeros, np.arange, and element-wise math',
            description: 'Generate coordinate grids and perform instant vector math without slow Python loops.',
            theory: `Vectorization applies math across entire arrays simultaneously:

\`\`\`python
import numpy as np
grid = np.arange(1, 6) # [1, 2, 3, 4, 5]
boosted = grid * 10    # [10, 20, 30, 40, 50]
\`\`\``,
            starterCode: 'import numpy as np\n\n# Generate an array from 0 to 9:\nlevels = np.arange(0, 10)\nmana_per_level = levels * 25\n\nprint("Levels:", levels)\nprint("Mana per level:", mana_per_level)\nprint("Total Mana Pool:", mana_per_level.sum())\n',
            solutionCode: 'import numpy as np\nlevels = np.arange(0, 10)\nmana_per_level = levels * 25\nprint("Total Mana Pool:", mana_per_level.sum())',
            language: 'python',
            xpReward: 75,
            objectives: [
              'Use `np.arange()` to generate ranges.',
              'Perform vectorized arithmetic and sum.',
            ],
            hints: ['Use `mana_per_level.sum()` to compute the total.'],
            testCases: [
              {
                id: 'numpy-1-2-t1',
                description: 'Checks total mana pool sum',
                expectedPattern: /Total Mana Pool: 1125/i,
              },
            ],
          },
        ],
      },
    ],
  },

  // 8. The Origins I: HTML (HTML 101)
  {
    id: 'html-101',
    title: 'The Origins I: HTML',
    tagline: 'Craft the structural skeleton of the World Wide Web.',
    description: 'Learn the foundational markup language of the internet. Structure web pages with semantic headers, paragraphs, pixel character images, interactive hyper-portals (links), tables, and submission forms.',
    badgeId: 'pixel-architect',
    iconName: 'Layout',
    color: 'sky',
    level: 'Beginner',
    estimatedHours: 6,
    totalXp: 700,
    chapters: [
      {
        id: 'html-ch-1',
        courseId: 'html-101',
        number: 1,
        title: 'Chapter 1: Document Skeleton',
        description: 'Build web page foundations with tags, headings, and paragraphs.',
        iconName: 'FileCode',
        lessons: [
          {
            id: 'html-1-1',
            courseId: 'html-101',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. Headings & Paragraphs',
            subtitle: 'The building blocks of web markup',
            description: 'Write your first HTML hero greeting page.',
            theory: `HTML uses tags wrapped in angle brackets:
- \`<h1>\` to \`<h6>\` for headings
- \`<p>\` for paragraphs
- \`<button>\` for clickable triggers.`,
            starterCode: '<!-- Build your adventurer guild welcome page -->\n<h1>⚔️ Knights of the Pixel Guild</h1>\n<p>Welcome, brave traveler! Choose your quest below.</p>\n<button>Join Guild</button>\n',
            solutionCode: '<h1>⚔️ Knights of the Pixel Guild</h1>\n<p>Welcome, brave traveler! Choose your quest below.</p>\n<button>Join Guild</button>',
            language: 'html',
            xpReward: 50,
            objectives: [
              'Include an `<h1>` heading tag.',
              'Include a `<p>` paragraph and `<button>`.',
            ],
            hints: ['Check that tags have matching closing tags like `</h1>`.'],
            testCases: [
              {
                id: 'html-1-1-t1',
                description: 'Contains h1 tag with guild name',
                expectedPattern: /<h1>.*Guild.*<\/h1>/is,
              },
            ],
          },
          {
            id: 'html-1-2',
            courseId: 'html-101',
            chapterNumber: 1,
            lessonNumber: 2,
            title: '2. Forms & Inputs',
            subtitle: 'Collecting user input through web portals',
            description: 'Build a quest submission form with text inputs, labels, and submit buttons.',
            theory: `Forms let users send information to servers:

\`\`\`html
<form>
  <label for="hero-name">Hero Name:</label>
  <input type="text" id="hero-name" placeholder="Enter name" />
  <button type="submit">Deploy</button>
</form>
\`\`\``,
            starterCode: '<form>\n  <label>Hero Name:</label>\n  <input type="text" placeholder="e.g. Dex" />\n  \n  <label>Class:</label>\n  <select>\n    <option>Mage</option>\n    <option>Warrior</option>\n    <option>Rogue</option>\n  </select>\n  \n  <button type="submit">Create Character</button>\n</form>\n',
            solutionCode: '<form><input type="text" /><button type="submit">Create Character</button></form>',
            language: 'html',
            xpReward: 60,
            objectives: ['Create a `<form>` containing `<input>` and `<button>`.'],
            hints: ['Use `<input type="text" />`.'],
            testCases: [
              {
                id: 'html-1-2-t1',
                description: 'Verifies form and inputs',
                expectedPattern: /<form.*<input.*<button/is,
              },
            ],
          },
        ],
      },
    ],
  },

  // 9. The Origins II: CSS (CSS 101)
  {
    id: 'css-101',
    title: 'The Origins II: CSS',
    tagline: 'Paint web interfaces with colors, typography, Flexbox, and CSS Grid.',
    description: 'Transform raw HTML wireframes into visually stunning websites. Learn CSS selectors, color models (HEX, RGB, HSL), typography, the Box Model, Flexbox layouts, and CSS Grid dungeon maps.',
    badgeId: 'css-stylist',
    iconName: 'Palette',
    color: 'sky',
    level: 'Beginner',
    estimatedHours: 6,
    totalXp: 750,
    chapters: [
      {
        id: 'css-ch-1',
        courseId: 'css-101',
        number: 1,
        title: 'Chapter 1: The Color & Box Model',
        description: 'Style containers with padding, margins, borders, and gradients.',
        iconName: 'Box',
        lessons: [
          {
            id: 'css-1-1',
            courseId: 'css-101',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. Styling Hero Cards',
            subtitle: 'Background colors, border-radius, and padding',
            description: 'Apply CSS styling rules to turn plain HTML into a sleek fantasy character badge.',
            theory: `CSS rules target HTML elements:

\`\`\`html
<style>
  .hero-card {
    background-color: #1e293b;
    color: #38bdf8;
    padding: 16px;
    border-radius: 8px;
    border: 2px solid #0284c7;
  }
</style>
<div class="hero-card">
  <h2>Archmage Dex</h2>
</div>
\`\`\``,
            starterCode: '<style>\n  .quest-badge {\n    background: #0f172a;\n    color: #38bdf8;\n    padding: 20px;\n    border-radius: 12px;\n    border: 2px solid #38bdf8;\n    font-family: sans-serif;\n    text-align: center;\n  }\n</style>\n\n<div class="quest-badge">\n  <h2>🧙‍♂️ Legendary Sorcerer</h2>\n  <p>Level 20 • Mana: 500 / 500</p>\n</div>\n',
            solutionCode: '<style>.quest-badge { background: #0f172a; padding: 20px; }</style><div class="quest-badge"></div>',
            language: 'html',
            xpReward: 60,
            objectives: ['Style element using `<style>` block and class selectors.'],
            hints: ['Check that classes match `.quest-badge`.'],
            testCases: [
              {
                id: 'css-1-1-t1',
                description: 'Verifies CSS style definition and class application',
                expectedPattern: /\.quest-badge\s*\{/i,
              },
            ],
          },
        ],
      },
    ],
  },

  // 10. The JavaScript Realm (JS 101)
  {
    id: 'javascript',
    title: 'The JavaScript Realm',
    tagline: 'Bring web pages to life with interactivity, DOM spells, and events.',
    description: 'Transform static documents into dynamic web experiences. Learn variables, data structures, arrow functions, DOM manipulation, click handlers, timers, and asynchronous network fetch requests.',
    badgeId: 'js-sorcerer',
    iconName: 'Zap',
    color: 'amber',
    level: 'Beginner',
    estimatedHours: 10,
    totalXp: 1000,
    chapters: [
      {
        id: 'js-ch-1',
        courseId: 'javascript',
        number: 1,
        title: 'Chapter 1: The Modern Syntax',
        description: 'Variables with let/const, template literals, and arrow functions.',
        iconName: 'Sparkles',
        lessons: [
          {
            id: 'js-1-1',
            courseId: 'javascript',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. Variables & Template Literals',
            subtitle: 'let, const, and backtick string interpolation',
            description: 'Create hero variables in modern JavaScript and format console output.',
            theory: `In modern JavaScript (ES6+):
- \`const\`: for values that never change
- \`let\`: for variables that get reassigned
- Template literals (\` \`): combine variables using \`\${varName}\`.`,
            starterCode: 'const heroName = "Dex";\nlet hp = 100;\nlet gold = 50;\n\nconsole.log(`Adventurer ${heroName} has ${hp} HP and ${gold} gold pieces!`);\n',
            solutionCode: 'console.log(`Adventurer Dex has 100 HP and 50 gold pieces!`);',
            language: 'javascript',
            xpReward: 55,
            objectives: [
              'Use `const` and `let` declarations.',
              'Print formatted message using `console.log()`.',
            ],
            hints: ['Use backticks \` for template strings.'],
            testCases: [
              {
                id: 'js-1-1-t1',
                description: 'Verifies console.log output with hero name',
                expectedPattern: /Adventurer Dex/i,
              },
            ],
          },
          {
            id: 'js-1-2',
            courseId: 'javascript',
            chapterNumber: 1,
            lessonNumber: 2,
            title: '2. Array Spells (.map & .filter)',
            subtitle: 'Transforming and filtering quest data in JS',
            description: 'Filter high-level quests and double reward experience.',
            theory: `Array methods make data transformation clean:

\`\`\`javascript
const xpList = [100, 250, 400];
const doubleXp = xpList.map(x => x * 2);
const highXp = xpList.filter(x => x >= 200);
\`\`\``,
            starterCode: 'const questRewards = [50, 150, 300, 75, 500];\n\n// Double all rewards:\nconst boostedRewards = questRewards.map(xp => xp * 2);\nconsole.log("Boosted Rewards:", boostedRewards);\n',
            solutionCode: 'const questRewards = [50, 150, 300, 75, 500];\nconst boostedRewards = questRewards.map(xp => xp * 2);\nconsole.log("Boosted Rewards:", boostedRewards);',
            language: 'javascript',
            xpReward: 70,
            objectives: ['Use `.map()` to double array numbers.'],
            hints: ['Arrow function syntax: `xp => xp * 2`.'],
            testCases: [
              {
                id: 'js-1-2-t1',
                description: 'Verifies array map output',
                expectedPattern: /Boosted Rewards:/i,
              },
            ],
          },
        ],
      },
    ],
  },

  // 11. Framework Valley: React (React 101)
  {
    id: 'react',
    title: 'Framework Valley: React',
    tagline: 'Construct reactive component trees, hooks, and responsive UI.',
    description: 'Learn modern React with JSX, functional components, props, useState state management, useEffect lifecycle hooks, and interactive web application state trees.',
    badgeId: 'grandmaster-coder',
    iconName: 'Atom',
    color: 'purple',
    level: 'Intermediate',
    estimatedHours: 12,
    totalXp: 1200,
    chapters: [
      {
        id: 'react-ch-1',
        courseId: 'react',
        number: 1,
        title: 'Chapter 1: The Reactive State',
        description: 'Create dynamic counters and reactive inventory item drawers.',
        iconName: 'Cpu',
        lessons: [
          {
            id: 'react-1-1',
            courseId: 'react',
            chapterNumber: 1,
            lessonNumber: 1,
            title: '1. State & Props: The Mana Pool Counter',
            subtitle: 'Managing stateful UI with React hooks',
            description: 'Build a reactive mana pool counter using React state.',
            theory: `In React, \`useState\` creates dynamic values that update the screen automatically whenever they change.

\`\`\`javascript
const [mana, setMana] = useState(100);
return <button onClick={() => setMana(mana + 10)}>Recharge ({mana})</button>;
\`\`\``,
            starterCode: `// React State Simulator
function ManaCounter() {
  const [mana, setMana] = React.useState(50);
  const [casts, setCasts] = React.useState(0);

  const castSpell = () => {
    if (mana >= 10) {
      setMana(mana - 10);
      setCasts(casts + 1);
    }
  };

  const potionDrink = () => {
    setMana(Math.min(100, mana + 25));
  };

  console.log(\`Current Mana: \${mana}, Spells Cast: \${casts}\`);
  return { mana, casts, castSpell, potionDrink };
}

const instance = ManaCounter();
instance.castSpell();
instance.potionDrink();
`,
            solutionCode: 'console.log("Mana reactive state initialized");',
            language: 'javascript',
            xpReward: 90,
            objectives: [
              'Understand reactive state changes in functional components.',
              'Execute the mana casting simulator.',
            ],
            hints: ['State setters trigger re-renders with fresh values.'],
            testCases: [
              {
                id: 'react-1-1-t1',
                description: 'Verifies mana state execution',
                expectedPattern: /Current Mana:/i,
              },
            ],
          },
        ],
      },
    ],
  },
];
