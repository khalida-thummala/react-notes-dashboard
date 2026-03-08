import React, { createContext, useState, useEffect, useMemo } from 'react';

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [selectedNoteId, setSelectedNoteId] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('notes-dashboard-data');
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes));
      } catch (e) {
        console.error("Failed to parse notes from localStorage", e);
      }
    }
  }, []);

  // Save to localStorage when notes change
  useEffect(() => {
    localStorage.setItem('notes-dashboard-data', JSON.stringify(notes));
  }, [notes]);

  const addNote = (text) => {
    const newNote = {
      id: Date.now(),
      text,
      createdAt: new Date().toISOString(),
    };
    setNotes(prevNotes => [newNote, ...prevNotes]);
  };

  const deleteNote = (id) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
    if (selectedNoteId === id) setSelectedNoteId(null);
  };

  const selectNote = (id) => {
    setSelectedNoteId(id);
  };

  // useMemo for total count
  const totalNotes = useMemo(() => {
    console.log("Computing total notes count...");
    return notes.length;
  }, [notes]);

  return (
    <NotesContext.Provider value={{
      notes,
      addNote,
      deleteNote,
      selectedNoteId,
      selectNote,
      totalNotes
    }}>
      {children}
    </NotesContext.Provider>
  );
};
