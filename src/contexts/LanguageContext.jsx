import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  id: {
    title: 'Catatan Pribadi',
    login: 'Masuk',
    register: 'Daftar',
    logout: 'Keluar',
    email: 'Email',
    password: 'Kata Sandi',
    confirmPassword: 'Konfirmasi Kata Sandi',
    name: 'Nama',
    home: 'Beranda',
    archived: 'Arsip',
    addNote: 'Tambah Catatan',
    deleteNote: 'Hapus Catatan',
    archiveNote: 'Arsipkan Catatan',
    unarchiveNote: 'Buka Arsip',
    confirm: 'Apakah Anda yakin?',
    loading: 'Memuat...',
    noNotes: 'Tidak ada catatan',
    notFound: 'Halaman tidak ditemukan',
  },
  en: {
    title: 'Personal Notes',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    name: 'Name',
    home: 'Home',
    archived: 'Archived',
    addNote: 'Add Note',
    deleteNote: 'Delete Note',
    archiveNote: 'Archive Note',
    unarchiveNote: 'Unarchive',
    confirm: 'Are you sure?',
    loading: 'Loading...',
    noNotes: 'No notes',
    notFound: 'Page not found',
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'id';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prevLang => prevLang === 'id' ? 'en' : 'id');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
