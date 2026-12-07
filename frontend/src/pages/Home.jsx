import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  return <div className="landing">
    <nav className="landing-nav"><div className="brand"><span className="brand-mark">✓</span>TaskFlow</div><div>
      {user ? <Link className="btn primary" to="/dashboard">Open Dashboard</Link> : <><Link className="nav-link" to="/login">Login</Link><Link className="btn primary" to="/register">Get Started</Link></>}
    </div></nav>
    <section className="hero-section"><div><span className="eyebrow">Smart productivity workspace</span><h1>Plan clearly.<br/><span>Finish confidently.</span></h1><p>Organize your work, prioritize what matters, and turn every task into progress.</p><div className="hero-actions"><Link className="btn primary large" to={user ? '/dashboard' : '/register'}>Start for free</Link><Link className="btn secondary large" to="/login">Sign in</Link></div></div>
    <div className="hero-preview"><div className="preview-card"><div className="preview-header"><b>Today</b><span>3 tasks</span></div>{['Finalize project design','Review team feedback','Prepare presentation'].map((t,i)=><div className="preview-task" key={t}><span className={i===0?'done':''}>{i===0?'✓':''}</span><div><b>{t}</b><small>{i===0?'Completed':'In progress'}</small></div><em>{i===0?'Low':i===1?'High':'Medium'}</em></div>)}</div></div></section>
  </div>;
}
