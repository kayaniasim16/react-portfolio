import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignIn() {
  const { signin } = useAuth(); const navigate = useNavigate();
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try { const user = await signin(email, password); navigate(user.role === 'admin' ? '/admin' : '/'); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <main className="auth-page"><section className="form-card"><h1>Sign In</h1><p>Sign in to your portfolio account.</p>
    {error && <p className="error-message">{error}</p>}
    <form onSubmit={submit}><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      <button disabled={busy}>{busy ? 'Signing in...' : 'Sign In'}</button></form>
    <p>New here? <Link to="/signup">Create an account</Link></p></section></main>;
}
