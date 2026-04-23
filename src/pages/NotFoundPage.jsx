import React from 'react';
import { useNavigate } from 'react-router-dom';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="not-found-container">
        <h1>404</h1>
        <h2>Halaman Tidak Ditemukan</h2>
        <p>Maaf, halaman yang Anda cari tidak tersedia.</p>
        <button
          className="button button-primary"
          onClick={() => navigate('/')}
        >
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
}

export default NotFoundPage;
