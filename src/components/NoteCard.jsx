import React from 'react';
import { Link } from 'react-router-dom';
import {useLanguage} from '../contexts/LanguageContext';

function NoteCard({ note, onDelete, onArchive }) {
  const formattedDate = new Date(note.createdAt).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="note-card">
      <Link to={`/notes/${note.id}`} className="note-card-content">
        <h3 className="note-card-title">{note.title}</h3>
        <p className="note-card-body">{note.body.substring(0, 150)}...</p>
        <p className="note-card-date">{formattedDate}</p>
      </Link>

      <div className="note-card-actions">
        <button
          className="button button-small button-warning"
          onClick={() => onArchive(note.id)}
          title={note.archived ? 'Aktifkan' : 'Arsipkan'}
        >
          {note.archived ? '↻' : '◌'}
        </button>
        <button
          className="button button-small button-danger"
          onClick={() => onDelete(note.id)}
          title="Hapus"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
