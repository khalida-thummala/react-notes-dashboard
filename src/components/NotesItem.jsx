import React, { useContext } from 'react';
import { NotesContext } from '../context/NotesContext';

const NotesItem = ({ note }) => {
    const { selectedNoteId, selectNote, deleteNote } = useContext(NotesContext);

    const isSelected = selectedNoteId === note.id;

    return (
        <div
            className={`note-item ${isSelected ? 'selected' : ''}`}
            onClick={() => selectNote(note.id)}
        >
            <div className="note-content">
                <p className="note-text">{note.text}</p>
                <span className="note-date">
                    {new Date(note.createdAt).toLocaleDateString()}
                </span>
            </div>
            <button
                className="delete-btn"
                onClick={(e) => {
                    e.stopPropagation();
                    deleteNote(note.id);
                }}
            >
                ×
            </button>
        </div>
    );
};

export default NotesItem;
