# Tour Price Calculator

## Project Description

The Tour Price Calculator is a simple TypeScript-based command-line application that allows users to view available tours, select a tour, enter the number of participants, and calculate the total tour price.

This project was developed to practice TypeScript fundamentals, including types, interfaces, optional properties, arrays, and basic error handling.

## Features

- Display available tour packages.
- Select a tour package.
- Enter the number of participants.
- Calculate the total tour price.
- Handle invalid user inputs.
- Use TypeScript interfaces and type annotations for type safety.

## Technologies Used

- **TypeScript** – Main programming language.
- **Node.js** – JavaScript runtime environment.
- **Node.js Readline** – For handling command-line user input.
- **ESLint** – For code quality and consistency.
- **TypeScript Compiler (tsc)** – For compiling and checking TypeScript code.


## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/dureksha-ista/Tour_Calculator.git
```

### 2. Navigate to the Project Directory

```bash
cd Tour_Calculator
```

### 3. Install Dependencies

```bash
npm install
```

## How to Run the Project

### 1. Check TypeScript Errors

```bash
npx tsc --noEmit
```

### 2. Compile TypeScript

```bash
npx tsc
```

### 3. Run the Application

```bash
node dist/index.js
```

## TypeScript Concepts Practiced

- **Types:** Defining data types for variables and function parameters.
- **Interfaces:** Defining the structure of tour objects.
- **Optional Properties:** Using optional properties in interfaces.
- **Arrays:** Storing and managing multiple tour packages.
- **Array Methods:** Practicing `map()` and `filter()`.
- **Async/Await:** Handling asynchronous operations.
- **Try/Catch:** Handling errors and exceptions.
- **Strict Type Checking:** Ensuring type safety using TypeScript compiler settings.

## TypeScript Configuration

The project uses `tsconfig.json` with strict type checking enabled.

Important compiler options:

- `strict`: Enables strict type checking.
- `target`: Specifies the JavaScript version (ES2020).
- `module`: Uses Node16 module configuration.
- `rootDir`: Specifies the source directory.
- `outDir`: Specifies the compiled output directory.
- `noEmit`: Set to `false` to generate JavaScript files.




