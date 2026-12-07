import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = [
    ['Dashboard', '/dashboard', '▦'], ['All Tasks', '/tasks', '☷'],
    ['Add Task', '/tasks/add', '+'], ['Profile', '/profile', '◉']
  ];
  const handleLogout = () => { logout(); navigate('/'); };

  return <div className="app-shell">
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="brand"><span className="brand-mark">✓</span><span>TaskFlow</span></div>
      <nav>{links.map(([label, to, icon]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}><span className="nav-icon">{icon}</span>{label}</NavLink>)}</nav>
      <button className="logout-button" onClick={handleLogout}>↪ Logout</button>
    </aside>
    {open && <button className="overlay" aria-label="Close menu" onClick={() => setOpen(false)} />}
    <div className="main-area">
      <header className="topbar">
        <button className="menu-button" onClick={() => setOpen(true)}>☰</button>
        <div className="topbar-title">Task Manager</div>
        <button className="avatar" onClick={() => navigate('/profile')}>{user?.name?.charAt(0)?.toUpperCase()}</button>
      </header>
      <main className="page-content"><Outlet /></main>
    </div>
  </div>;
}
