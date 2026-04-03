import type { Lesson } from '../types/lesson';

export const lessons: Lesson[] = [
  {
    id: 'lesson_1',
    title: 'Variables & Data Types',
    description: 'Learn how to store and work with different types of data in JavaScript.',
    icon: '📦',
    sections: [
      {
        type: 'explanation',
        content:
          'Variables are containers for storing data values. In modern JavaScript, we use `let` for values that can change and `const` for values that stay the same. Think of a variable like a labeled box — the label is the name, and what\'s inside is the value.',
      },
      {
        type: 'code_to_type',
        code: 'let age = 25;',
        hint: "Use 'let' followed by the variable name, equals sign, and the value. Don't forget the semicolon.",
      },
      {
        type: 'code_to_type',
        code: 'const name = "Alice";',
        hint: "Use 'const' for values that won't change. Strings go inside quotes.",
      },
      {
        type: 'explanation',
        content:
          'JavaScript has several data types: **string** (text in quotes), **number** (integers or decimals), **boolean** (true/false), **undefined** (no value assigned), and **null** (intentionally empty). You can check a value\'s type using the `typeof` operator.',
      },
      {
        type: 'definition_to_type',
        term: 'string',
        definition: 'A sequence of characters surrounded by quotes.',
        hint: 'Type the full definition exactly as shown.',
      },
      {
        type: 'code_to_type',
        code: 'let isStudent = true;',
        hint: "Boolean values are either true or false — no quotes needed.",
      },
      {
        type: 'code_to_type',
        code: 'console.log(typeof 42);',
        hint: "typeof is an operator, not a function. No dot needed.",
      },
    ],
    mcqs: [
      {
        question: 'Which keyword declares a variable that can be reassigned?',
        options: ['const', 'let', 'var', 'def'],
        correct: 'let',
      },
      {
        question: 'What is the result of typeof "hello"?',
        options: ['"text"', '"string"', '"char"', '"word"'],
        correct: '"string"',
      },
      {
        question: 'Which of these is a boolean value?',
        options: ['"true"', '0', 'true', 'null'],
        correct: 'true',
      },
    ],
    freeResponse: {
      prompt: "Write a variable named 'city' that stores the string 'New York'.",
      expectedPatterns: [
        "let city = 'New York';",
        'let city = "New York";',
        "const city = 'New York';",
        'const city = "New York";',
      ],
      hint: "Use let or const, then city = 'New York'; — don't forget quotes and semicolon.",
    },
  },
  {
    id: 'lesson_2',
    title: 'Control Flow',
    description: 'Master if/else statements and comparison operators to control program logic.',
    icon: '🔀',
    sections: [
      {
        type: 'explanation',
        content:
          'Control flow determines which code runs based on conditions. The `if` statement checks a condition — if it\'s true, the code block executes. You can add `else` for an alternative path. This is how programs make decisions.',
      },
      {
        type: 'code_to_type',
        code: 'if (age >= 18) {\n  console.log("Adult");\n}',
        hint: "Start with 'if', then parentheses around the condition, then curly braces for the code block.",
      },
      {
        type: 'explanation',
        content:
          'Comparison operators let you compare values: `===` (strict equals), `!==` (not equals), `>` (greater than), `<` (less than), `>=` (greater or equal), `<=` (less or equal). Always prefer `===` over `==` in JavaScript.',
      },
      {
        type: 'code_to_type',
        code: 'if (score > 90) {\n  console.log("A");\n} else {\n  console.log("B");\n}',
        hint: 'The else block runs when the if condition is false.',
      },
      {
        type: 'definition_to_type',
        term: 'conditional statement',
        definition: 'A statement that executes different code based on whether a condition is true or false.',
        hint: 'Type the definition exactly.',
      },
      {
        type: 'code_to_type',
        code: 'let result = age >= 18 ? "adult" : "minor";',
        hint: "The ternary operator uses ? and : as a shorthand for if/else.",
      },
    ],
    mcqs: [
      {
        question: 'Which operator checks for strict equality in JavaScript?',
        options: ['=', '==', '===', '!='],
        correct: '===',
      },
      {
        question: 'What does the else block do?',
        options: [
          'Runs when the if condition is true',
          'Always runs',
          'Runs when the if condition is false',
          'Stops the program',
        ],
        correct: 'Runs when the if condition is false',
      },
      {
        question: 'Which is the correct ternary syntax?',
        options: [
          'condition : true ? false',
          'condition ? true : false',
          'if condition then true else false',
          'condition ?? true :: false',
        ],
        correct: 'condition ? true : false',
      },
    ],
    freeResponse: {
      prompt:
        "Write an if/else statement that logs 'Pass' if a variable called 'grade' is greater than or equal to 50, otherwise logs 'Fail'.",
      expectedPatterns: [
        'if (grade >= 50) {\n  console.log("Pass");\n} else {\n  console.log("Fail");\n}',
        "if (grade >= 50) {\n  console.log('Pass');\n} else {\n  console.log('Fail');\n}",
      ],
      hint: "Use if (grade >= 50) with console.log inside curly braces, then else with the other message.",
    },
  },
  {
    id: 'lesson_3',
    title: 'Functions',
    description: 'Learn to write reusable blocks of code with function declarations and arrow functions.',
    icon: '⚡',
    sections: [
      {
        type: 'explanation',
        content:
          'Functions are reusable blocks of code that perform a specific task. You define a function once and can call it many times. Functions can take **parameters** (input) and **return** a value (output).',
      },
      {
        type: 'code_to_type',
        code: 'function greet(name) {\n  return "Hello, " + name;\n}',
        hint: "Start with the 'function' keyword, then the name, parentheses with parameter, and curly braces.",
      },
      {
        type: 'code_to_type',
        code: 'const add = (a, b) => a + b;',
        hint: 'Arrow functions use => instead of the function keyword. For single expressions, no return needed.',
      },
      {
        type: 'explanation',
        content:
          'Arrow functions (`=>`) are a shorter way to write functions. If the function body is a single expression, you can skip the curly braces and the `return` keyword — the result is returned automatically. For multiple statements, you still need braces and an explicit `return`.',
      },
      {
        type: 'definition_to_type',
        term: 'parameter',
        definition: 'A variable listed in the function definition that receives a value when the function is called.',
        hint: 'Type the definition exactly as shown.',
      },
      {
        type: 'code_to_type',
        code: 'const multiply = (x, y) => {\n  return x * y;\n};',
        hint: 'Multi-line arrow functions need curly braces and an explicit return statement.',
      },
      {
        type: 'code_to_type',
        code: 'console.log(greet("World"));',
        hint: 'Call the function by name with parentheses and pass an argument.',
      },
    ],
    mcqs: [
      {
        question: 'What does the return keyword do in a function?',
        options: [
          'Prints a value to the console',
          'Sends a value back to the caller',
          'Stops the entire program',
          'Creates a new variable',
        ],
        correct: 'Sends a value back to the caller',
      },
      {
        question: 'Which is a valid arrow function?',
        options: [
          'const fn = (x) -> x * 2;',
          'const fn = (x) => x * 2;',
          'const fn = function(x) => x * 2;',
          'const fn => (x) = x * 2;',
        ],
        correct: 'const fn = (x) => x * 2;',
      },
      {
        question: 'What happens if a function has no return statement?',
        options: [
          'It throws an error',
          'It returns undefined',
          'It returns null',
          'It returns 0',
        ],
        correct: 'It returns undefined',
      },
    ],
    freeResponse: {
      prompt:
        "Write an arrow function called 'square' that takes a number and returns its square (number times itself).",
      expectedPatterns: [
        'const square = (n) => n * n;',
        'const square = (num) => num * num;',
        'const square = (x) => x * x;',
        'const square = n => n * n;',
        'const square = (n) => {\n  return n * n;\n};',
      ],
      hint: 'Use const square = (n) => n * n; or with curly braces and return.',
    },
  },
];
