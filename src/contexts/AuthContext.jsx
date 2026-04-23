import React, { createContext, useState, useContext, useEffect } from 'react';
import { getAccessToken, putAccessToken, getUserLogged } from '../utils/local-data';


const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // Check if user is already logged in on app load
  useEffect(() => {
    const checkLoginStatus = async () => {
      const token = getAccessToken();
      if (token) {
        const { error, data } = await getUserLogged();
        if (!error) {
          setAuthUser(data);
        } else {
          // Token invalid, clear it
          localStorage.removeItem('accessToken');
        }
      }
      setInitializing(false);
    };

    checkLoginStatus();
  }, []);

  const login = (accessToken, user) => {
    putAccessToken(accessToken);
    setAuthUser(user);
    setInitializing(false);
  };

  const logout = () => {
    putAccessToken(undefined);
    setAuthUser(null);
    setInitializing(false);
  };

  return (
    <AuthContext.Provider value={{ authUser, login, logout, initializing }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
