import React, { useContext } from 'react';
import { NotesContext } from '../context/NotesContext';

const NotesCount = () => {
    const { totalNotes } = useContext(NotesContext);

    return (
        <div className="count-container">
            <h3>Summary</h3>
            <div className="stat-card">
                <span className="stat-label">Total Notes</span>
                <span className="stat-value">{totalNotes}</span>
            </div>
        </div>
    );
};

export default NotesCount;
