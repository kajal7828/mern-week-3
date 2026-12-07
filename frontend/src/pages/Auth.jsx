import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Login() { return <AuthForm mode="login" />; }
export function Register() { return <AuthForm mode="register" />; }

function AuthForm({ mode }) {
  const registerMode = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login, register, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const submit = async (event) => {
    event.preventDefault(); setError('');
    try { await (registerMode ? register(form) : login(form)); navigate(location.state?.from || '/dashboard', { replace: true }); }
    catch (err) { setError(err.response?.data?.message || 'Something went wrong'); }
  };
  return <div className="auth-page"><Link className="brand auth-brand" to="/"><span className="brand-mark">✓</span>TaskFlow</Link><form className="auth-card" onSubmit={submit}>
    <span className="eyebrow">{registerMode ? 'Create account' : 'Welcome back'}</span><h1>{registerMode ? 'Start organizing' : 'Sign in to TaskFlow'}</h1>
    {error && <div className="alert error">{error}</div>}
    {registerMode && <label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Alex Morgan" /></label>}
    <label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="alex@example.com" /></label>
    <label>Password<input required type="password" minLength="6" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Minimum 6 characters" /></label>
    <button className="btn primary full" disabled={loading}>{loading ? 'Please wait…' : registerMode ? 'Create account' : 'Sign in'}</button>
    <p className="auth-switch">{registerMode ? 'Already have an account?' : 'New to TaskFlow?'} <Link to={registerMode ? '/login' : '/register'}>{registerMode ? 'Sign in' : 'Create account'}</Link></p>
  </form></div>;
}
