import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login as loginAPI } from '../utils/local-data';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import {useTheme} from '../contexts/ThemeContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, authUser } = useAuth();
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error: err, data } = await loginAPI({ email, password });

      if (err) {
        console.error('Login error:', err);
        setError('Email atau password salah');
        setLoading(false);
      } else {
        console.log('Login success, data:', data);
        login(data.accessToken, data.user);
        // Navigation will happen automatically
      }
    } catch (e) {
      console.error('Login exception:', e);
      setError('Terjadi kesalahan saat login');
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
        <h2>{t('login')}</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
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
          <button type="submit" disabled={loading}>
            {loading ? t('loading') : t('login')}
          </button>
        </form>
        <p className="auth-link">
          Belum punya akun? <Link to="/register">Daftar di sini</Link>
        </p>
      </div>
    </div>
  );
}
