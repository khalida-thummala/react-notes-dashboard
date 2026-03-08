# 📝 Notes Dashboard

A modern, high-performance React application designed to demonstrate the mastery of core React Hooks and the Context API. This project provides a clean, premium interface for managing personal notes with persistent storage.

## ✨ Key Features

- **Add Notes**: Instantly create and categorize notes.
- **Persistent Storage**: All notes are automatically saved to `localStorage`, so your data persists even after refreshing the page.
- **Selection System**: Click on any note to highlight it with a modern visual indicator.
- **Auto-Focus Logic**: The input field is automatically focused upon page load for an immediate writing experience.
- **Live Summary**: Real-time update of the total number of notes using optimized calculation patterns.
- **Premium UI**: Sleek dark mode design with glassmorphism effects and smooth transitions.

---

## 🛠️ React Hooks & Concepts Demonstrated

This project is a showcase of clean React architecture using the following hooks:

1.  **`useState`**
    - Manages the notes array and the current state of the input field.
2.  **`useEffect`**
    - **Initialization**: Hydrates the application state from `localStorage` on mount.
    - **Synchronization**: Automatically syncs the notes state to local storage whenever a change is detected.
3.  **Context API (`createContext` + `useContext`)**
    - Provides a global `NotesContext` to share state and utility functions (add, delete, select) across the component tree without prop drilling.
4.  **`useRef`**
    - Directly accesses the DOM to programmatically focus the input element when the application initializes.
5.  **`useMemo`**
    - Optimizes performance by memoizing the total note count, ensuring it only re-calculates when the notes array actually changes.

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── NotesInput.jsx    # Input form with auto-focus (useRef)
│   ├── NotesList.jsx     # Renders the collection from context
│   ├── NotesItem.jsx     # Individual note with selection logic
│   └── NotesCount.jsx    # Real-time stats (useMemo)
├── context/
│   └── NotesContext.jsx  # Global state management & persistence
├── App.jsx               # Application layout and Provider wrapper
└── index.css             # Premium custom styling
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start development server**:
    ```bash
    npm run dev
    ```

3.  **Build for production**:
    ```bash
    npm run build
    ```

---

## 🎨 Design Philosophy

The Notes Dashboard leverages a **Minimalist Dark Aesthetic**:
- **Palette**: Deep slate and indigo backgrounds with vibrant blue accents.
- **Typography**: Uses 'Inter' for maximum readability.
- **Interactions**: Subtle scale transformations and border transitions for a tactile feel.
- **Glassmorphism**: Soft blurs and transparent overlays for a modern, depth-oriented layout.

---

*Built with ❤️ using React + Vite.*
