import React from 'react';
import { NotesProvider } from './context/NotesContext';
import NotesInput from './components/NotesInput';
import NotesList from './components/NotesList';
import NotesCount from './components/NotesCount';
import './index.css';

function App() {
  return (
    <NotesProvider>
      <div className="dashboard-container">
        <header className="header">
          <h1>Notes Dashboard</h1>
        </header>

        <NotesInput />

        <main className="main-content">
          <section className="notes-section">
            <NotesList />
          </section>

          <aside className="summary-section">
            <NotesCount />
          </aside>
        </main>
      </div>
    </NotesProvider>
  );
}

export default App;
