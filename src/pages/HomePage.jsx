import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getActiveNotes, deleteNote, archiveNote } from '../utils/local-data';
import { useLanguage } from '../contexts/LanguageContext';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';

function HomePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    console.log('HomePage mounted, fetching notes...');
    fetchNotes(true); // Pass true for initial load
  }, []);

  const fetchNotes = async (isInitial = false) => {
    if (!isInitial) {
      setLoading(true); // Only show loading when manually retrying
    }
    setError('');
    try {
      console.log('Fetching active notes...');
      const { error: err, data } = await getActiveNotes();
      if (err) {
        console.error('API error:', err);
        setError('Gagal mengambil catatan. Silakan coba lagi.');
        setNotes([]);
      } else {
        console.log('Notes fetched - data:', data);
        console.log('Notes fetched - is array:', Array.isArray(data));
        if (Array.isArray(data)) {
          console.log('Notes fetched - length:', data.length);
          data.forEach((note, idx) => {
            console.log(`Note ${idx}:`, note);
          });
        }
        setNotes(Array.isArray(data) ? data : []);
        setError('');
      }
    } catch (e) {
      console.error('Fetch exception:', e);
      setError('Terjadi kesalahan saat mengambil catatan');
      setNotes([]);
    } finally {
      setLoading(false);
      setIsInitialLoad(false);
    }
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      setSearchParams({ search: query });
    } else {
      setSearchParams({});
    }
  };

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const title = (note.title || '').toLowerCase();
      const body = (note.body || '').toLowerCase();
      const query = searchQuery.toLowerCase();
      return title.includes(query) || body.includes(query);
    });
  }, [notes, searchQuery]);

  const handleDelete = async (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      const { error: err } = await deleteNote(id);
      if (err) {
        alert('Gagal menghapus catatan');
      } else {
        fetchNotes();
      }
    }
  };

  const handleArchive = async (id) => {
    const { error: err } = await archiveNote(id);
    if (err) {
      alert('Gagal mengarsipkan catatan');
    } else {
      fetchNotes();
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Daftar Catatan</h1>
        <div className="header-actions">
          <button
            className="button button-primary"
            onClick={() => navigate('/add')}
          >
            + Tambah Catatan Baru
          </button>
          <button
            className="button button-secondary"
            onClick={() => navigate('/archived')}
          >
            📁 Arsip
          </button>
        </div>
      </div>

      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />

      {loading && !isInitialLoad && (
        <div className="loading">
          {t('loading')}...
        </div>
      )}

      {error && (
        <div className="error-message">
          {error}
          <button 
            className="button button-small button-primary" 
            onClick={fetchNotes}
            style={{ marginLeft: '10px' }}
          >
            Coba Lagi
          </button>
        </div>
      )}

      {!loading && !error && filteredNotes.length === 0 ? (
        <div className="empty-message">
          <p>{t('noNotes')}</p>
          {searchQuery && <p>Coba ubah kata kunci pencarian Anda</p>}
        </div>
      ) : (
        !loading && !error && (
          <NotesList
            notes={filteredNotes}
            onDelete={handleDelete}
            onArchive={handleArchive}
          />
        )
      )}
    </div>
  );
}

export default HomePage;
