import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote as addNoteAPI } from '../utils/local-data';
import { useLanguage } from '../contexts/LanguageContext';

function AddNotePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() && !body.trim()) {
      alert('Judul dan isi catatan tidak boleh kosong');
      return;
    }

    setLoading(true);
    setError('');

    const { error: err } = await addNoteAPI({
      title: title.trim() || '(untitled)',
      body: body.trim(),
    });

    if (err) {
      setError('Gagal menyimpan catatan');
      setLoading(false);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="page-container">
      <div className="form-header">
        <button
          className="button button-secondary"
          onClick={() => navigate('/')}
        >
          ← Batalkan
        </button>
      </div>

      <div className="form-container">
        <h1>Tambah Catatan Baru</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="note-form">
          <div className="form-group">
            <label htmlFor="title">Judul Catatan</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masukkan judul catatan..."
              maxLength="100"
            />
            <small>{title.length}/100</small>
          </div>

          <div className="form-group">
            <label htmlFor="body">Isi Catatan</label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Masukkan isi catatan..."
              rows="10"
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="button button-primary"
              disabled={loading}
            >
              {loading ? t('loading') : 'Simpan Catatan'}
            </button>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => navigate('/')}
              disabled={loading}
            >
              Batalkan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddNotePage;
