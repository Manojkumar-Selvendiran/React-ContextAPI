# React Context API Counter App

## Project Overview

This is a simple React project that shows how to use the **Context API** to share data between components without passing props through every level.

The app displays three user cards. Each card has a button. When any button is clicked, the counter at the top of the page increases by **1**.

---

## Features

- Display three user cards.
- Show user name and email.
- Each card has its own button.
- A shared counter is displayed at the top.
- Clicking any button increases the same counter.
- Uses React Context API for state sharing.
- Responsive design for desktop and mobile.

---

## Technologies Used

- React
- React Hooks (`useState`, `useContext`)
- Context API
- CSS

---

## Project Structure

```text
src/
│── components/
│   ├── button/
│   │   └── Button.jsx
│   ├── card/
│   │   ├── Card.jsx
│   │   └── Context.js
│
│── App.jsx
│── App.css
```

---

## How It Works

### App Component

- Creates a counter using `useState`.
- Wraps all components inside `Context.Provider`.
- Shares `count` and `setCount` with child components.
- Displays the current counter value.

---

### Context

- Created using `createContext()`.
- Stores the shared counter data.
- Makes the data available to all child components.

---

### Card Component

- Receives data using props:
  - Name
  - Email
  - Button Name

- Displays the user information.
- Renders the `Button` component.

---

### Button Component

- Uses `useContext()` to access the shared data.
- When clicked, it updates the counter.

```jsx
data.setCount(data.count + 1);
```

Every button updates the same counter because all buttons use the same Context.

---

## Output

- Counter starts at **0**.
- Three user cards are displayed.
- Clicking **Btn1**, **Btn2**, or **Btn3** increases the counter.
- The updated counter is shown immediately at the top.

---

## Learning Objectives

This project helps you learn:

- React Components
- Props
- `useState`
- `createContext`
- `useContext`
- Context Provider
- Sharing state between components
- Basic responsive CSS

---

## How to Run

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the browser and visit the local URL shown in the terminal.

---
