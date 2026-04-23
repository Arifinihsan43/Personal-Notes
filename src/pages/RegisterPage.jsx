import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register as registerAPI, login as loginAPI } from '../utils/local-data';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, authUser } = useAuth();
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError('Kata sandi tidak cocok');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { error: regErr } = await registerAPI({ name, email, password });

      if (regErr) {
        setError('Email sudah terdaftar');
        setLoading(false);
      } else {
        // Auto login after registration
        const { error: loginErr, data } = await loginAPI({ email, password });
        if (!loginErr) {
          login(data.accessToken, data.user);
          // Navigation will happen automatically
        } else {
          setError('Registrasi berhasil, silakan login');
          setLoading(false);
          navigate('/login');
        }
      }
    } catch (e) {
      console.error('Register exception:', e);
      setError('Terjadi kesalahan saat registrasi');
      setLoading(false);
    }
  };

  // If user is already logged in, redirect to home
  if (authUser) {
    console.log('User already logged in, redirecting to home');
    navigate('/');
    return null;
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{t('register')}</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">{t('name')}</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">{t('email')}</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">{t('password')}</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">{t('confirmPassword')}</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? t('loading') : t('register')}
          </button>
        </form>
        <p className="auth-link">
          Sudah punya akun? <Link to="/login">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}
