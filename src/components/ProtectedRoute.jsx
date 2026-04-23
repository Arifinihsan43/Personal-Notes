import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

function ProtectedRoute({ children }) {
  const { authUser, initializing } = useAuth();
  const { t } = useLanguage();

  if (initializing) {
    return (
      <div className="loading-container">
        <p>{t('loading')}</p>
      </div>
    );
  }

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
