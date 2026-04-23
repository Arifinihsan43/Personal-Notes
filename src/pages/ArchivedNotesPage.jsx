import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../utils/local-data';
import { useLanguage } from '../contexts/LanguageContext';
import NotesList from '../components/NotesList';

function ArchivedNotesPage() {
  const navigate = useNavigate();
  const [archivedNotes, setArchivedNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { t } = useLanguage();

  useEffect(() => {
    fetchArchivedNotes();
  }, []);

  const fetchArchivedNotes = async () => {
    setLoading(true);
    setError('');
    const { error: err, data } = await getArchivedNotes();
    if (err) {
      setError('Gagal mengambil catatan arsip');
    } else {
      setArchivedNotes(data || []);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      const { error: err } = await deleteNote(id);
      if (err) {
        alert('Gagal menghapus catatan');
      } else {
        fetchArchivedNotes();
      }
    }
  };

  const handleUnarchive = async (id) => {
    const { error: err } = await unarchiveNote(id);
    if (err) {
      alert('Gagal membuka arsip catatan');
    } else {
      fetchArchivedNotes();
    }
  };

  if (loading) {
    return <div className="loading">{t('loading')}</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Catatan Terarsip</h1>
        <button
          className="button button-secondary"
          onClick={() => navigate('/')}
        >
          ← Kembali ke Catatan Aktif
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {archivedNotes.length === 0 ? (
        <div className="empty-message">
          <p>Arsip kosong</p>
          <p>Anda belum memiliki catatan yang terarsip.</p>
        </div>
      ) : (
        <NotesList
          notes={archivedNotes}
          onDelete={handleDelete}
          onArchive={handleUnarchive}
        />
      )}
    </div>
  );
}

export default ArchivedNotesPage;
