import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/local-data';

function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchNote();
  }, [id]);

  const fetchNote = async () => {
    setLoading(true);
    setError('');
    const { error: err, data } = await getNote(id);
    if (err) {
      setError('Catatan tidak ditemukan');
    } else {
      setNote(data);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      const { error: err } = await deleteNote(id);
      if (err) {
        alert('Gagal menghapus catatan');
      } else {
        navigate('/');
      }
    }
  };

  const handleArchive = async () => {
    const { error: err } = await archiveNote(id);
    if (err) {
      alert('Gagal mengarsipkan catatan');
    } else {
      fetchNote();
    }
  };

  const handleUnarchive = async () => {
    const { error: err } = await unarchiveNote(id);
    if (err) {
      alert('Gagal membuka arsip catatan');
    } else {
      fetchNote();
    }
  };

  if (loading) {
    return <div className="loading">Memuat...</div>;
  }

  if (!note || error) {
    return (
      <div className="page-container">
        <div className="note-not-found">
          <h2>Catatan tidak ditemukan</h2>
          <button
            className="button button-secondary"
            onClick={() => navigate('/')}
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(note.createdAt).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="page-container">
      <div className="detail-header">
        <button
          className="button button-secondary"
          onClick={() => navigate('/')}
        >
          ← Kembali
        </button>
      </div>

      <article className="note-detail">
        <h1 className="note-title">{note.title}</h1>
        <p className="note-date">{formattedDate}</p>
        {note.archived && <span className="badge badge-archived">Terarsip</span>}

        <div className="note-body">
          {note.body}
        </div>

        <div className="note-actions">
          <button
            className="button button-danger"
            onClick={handleDelete}
          >
            Hapus Catatan
          </button>
          <button
            className={`button ${note.archived ? 'button-success' : 'button-warning'}`}
            onClick={note.archived ? handleUnarchive : handleArchive}
          >
            {note.archived ? 'Buka Arsip' : 'Arsipkan'}
          </button>
        </div>
      </article>
    </div>
  );
}

export default NoteDetailPage;
