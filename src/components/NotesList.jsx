import React, { useContext } from 'react';
import { NotesContext } from '../context/NotesContext';
import NotesItem from './NotesItem';

const NotesList = () => {
    const { notes } = useContext(NotesContext);

    return (
        <div className="notes-list">
            {notes.length === 0 ? (
                <p className="no-notes">No notes yet. Start by adding one!</p>
            ) : (
                notes.map(note => (
                    <NotesItem key={note.id} note={note} />
                ))
            )}
        </div>
    );
};

export default NotesList;
