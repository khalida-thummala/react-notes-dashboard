import React, { useState, useRef, useEffect, useContext } from 'react';
import { NotesContext } from '../context/NotesContext';

const NotesInput = () => {
    const [inputValue, setInputValue] = useState('');
    const { addNote } = useContext(NotesContext);
    const inputRef = useRef(null);

    // Focus input on load
    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            addNote(inputValue.trim());
            setInputValue('');
        }
    };

    return (
        <div className="input-container">
            <form onSubmit={handleSubmit}>
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Write a note..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="note-input"
                />
                <button type="submit" className="add-button">
                    Add Note
                </button>
            </form>
        </div>
    );
};

export default NotesInput;
