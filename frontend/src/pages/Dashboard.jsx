import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Dashboard() {
  const [data,setData]=useState(null); const [error,setError]=useState('');
  useEffect(()=>{api.get('/tasks/stats').then(r=>setData(r.data)).catch(e=>setError(e.response?.data?.message||'Unable to load dashboard'));},[]);
  if(error)return <div className="alert error">{error}</div>; if(!data)return <div className="loading">Loading dashboard…</div>;
  const cards=[['Total Tasks',data.stats.total,'#'],['Pending',data.stats.pending,'◷'],['Completed',data.stats.completed,'✓'],['High Priority',data.stats.high,'!']];
  return <><div className="page-heading"><div><span className="eyebrow">Overview</span><h1>Dashboard</h1></div><Link className="btn primary" to="/tasks/add">+ Add task</Link></div>
  <div className="stat-grid">{cards.map(([label,value,icon],i)=><div className={`stat-card stat-${i}`} key={label}><div className="stat-icon">{icon}</div><div><span>{label}</span><strong>{value}</strong></div></div>)}</div>
  <section className="panel"><div className="panel-heading"><div><span className="eyebrow">Latest activity</span><h2>Recent tasks</h2></div><Link to="/tasks">View all</Link></div>
  {data.recent.length===0?<div className="empty"><b>No tasks yet</b><p>Create your first task to get started.</p><Link className="btn primary" to="/tasks/add">Create task</Link></div>:<div className="task-list">{data.recent.map(t=><Link className="task-row" to={`/tasks/edit/${t._id}`} key={t._id}><span className={`status-dot ${t.status}`}></span><div><b>{t.title}</b><small>{t.description || 'No description'}</small></div><span className={`badge ${t.priority}`}>{t.priority}</span></Link>)}</div>}</section></>;
}
