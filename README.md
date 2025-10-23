# Async Weather & News Dashboard

This project demonstrates different asynchronous programming styles in TypeScript (callbacks, promises, and async/await) by fetching weather data and news headlines from public APIs.

## Project Structure

- `src/callbackVersion.ts`: Implements data fetching using Node.js `https` module with callbacks, showcasing "callback hell."
- `src/promiseVersion.ts`: Implements data fetching using Promises, including chaining, `Promise.all()`, and `Promise.race()`.
- `src/asyncAwaitVersion.ts`: Refactors the Promise-based code to use `async/await` with `try...catch` for error handling.

## Core Features

- **Fetch Weather Data**: Utilizes the Open-Meteo API.
- **Fetch News Headlines**: Utilizes the DummyJSON Posts API.
- **Asynchronous Styles**:
    - Callbacks
    - Promises (chaining, `Promise.all()`, `Promise.race()`)
    - Async/Await (with `try...catch`)
- **Error Handling**: Consistent error handling across all versions.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/MRNMT/Task-3.4.git
   cd Async Weather & News Dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

To run each version, use the following npm scripts. These scripts will first compile the TypeScript files to JavaScript in the `dist/` directory and then execute the resulting JS files using Node.js.

### Callback Version
```bash
npm run callback
```
**Sample Output:**
```
--- Callback Version ---
Weather: { temperature: 12.1, unit: '°C', time: '2025-10-23T07:30' }
News Headlines:
- His mother had always taught him
- He was an expert but not in a discipline
- Dave watched as the forest burned up on the hill.
- All he wanted was a candy bar.
- Hopes and dreams were dashed that day.
```

### Promise Version
```bash
npm run promise
```
**Sample Output (Chaining):**
```
--- Promise Version (Chaining) ---
Weather: { temperature: 12.1, unit: '°C', time: '2025-10-23T07:30' }
News Headlines:
- His mother had always taught him
- He was an expert but not in a discipline
- Dave watched as the forest burned up on the hill.
- All he wanted was a candy bar.
- Hopes and dreams were dashed that day.
```
**Sample Output (Promise.all):**
```
--- Promise Version (Promise.all) ---
Weather (Promise.all): { temperature: 12.1, unit: '°C', time: '2025-10-23T07:30' }
News Headlines (Promise.all):
- His mother had always taught him
- He was an expert but not in a discipline
- Dave watched as the forest burned up on the hill.
- All he wanted was a candy bar.
- Hopes and dreams were dashed that day.
```
**Sample Output (Promise.race):**
```
--- Promise Version (Promise.race) ---
Fastest response (Promise.race): [array of news posts]
```

### Async/Await Version
```bash
npm run async
```
**Sample Output:**
```
--- Async/Await Version ---
Weather: { temperature: 12.1, unit: '°C', time: '2025-10-23T07:30' }
News Headlines:
- His mother had always taught him
- He was an expert but not in a discipline
- Dave watched as the forest burned up on the hill.
- All he wanted was a candy bar.
- Hopes and dreams were dashed that day.
```

## Learning Outcomes

This project demonstrates:
- The evolution of asynchronous programming in JavaScript/TypeScript from callbacks to Promises and `async/await`.
- How to handle asynchronous operations for fetching data from external APIs.
- Techniques for managing control flow and error handling in asynchronous code.
- The benefits of `Promise.all()` for concurrent requests and `Promise.race()` for competitive requests.
# Async-Weather-News-Dashboard
