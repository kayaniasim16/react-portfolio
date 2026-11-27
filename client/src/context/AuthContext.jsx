import { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('portfolioToken'));
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('portfolioUser') || 'null'); }
    catch { return null; }
  });
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    apiRequest('/api/auth/me', {}, token)
      .then((currentUser) => { setUser(currentUser); localStorage.setItem('portfolioUser', JSON.stringify(currentUser)); })
      .catch(() => { setToken(null); setUser(null); localStorage.removeItem('portfolioToken'); localStorage.removeItem('portfolioUser'); })
      .finally(() => setLoading(false));
  }, [token]);

  async function signin(email, password) {
    const result = await apiRequest('/api/auth/signin', { method: 'POST', body: JSON.stringify({ email, password }) });
    setToken(result.token); setUser(result.user);
    localStorage.setItem('portfolioToken', result.token);
    localStorage.setItem('portfolioUser', JSON.stringify(result.user));
    return result.user;
  }

  async function signup(name, email, password) {
    await apiRequest('/api/users', { method: 'POST', body: JSON.stringify({ name, email, password }) });
    return signin(email, password);
  }

  async function signout() {
    try { if (token) await apiRequest('/api/auth/signout', {}, token); } catch { /* local sign-out still proceeds */ }
    setToken(null); setUser(null);
    localStorage.removeItem('portfolioToken'); localStorage.removeItem('portfolioUser');
  }

  return <AuthContext.Provider value={{ token, user, loading, signin, signup, signout }}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
