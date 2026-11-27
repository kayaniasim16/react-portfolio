import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';

const sections = [
  { key: 'projects', label: 'Projects', fields: ['title', 'firstname', 'lastname', 'email', 'completion', 'description'] },
  { key: 'qualifications', label: 'Education / Qualifications', fields: ['title', 'firstname', 'lastname', 'email', 'completion', 'description'] },
  { key: 'contacts', label: 'Contacts', fields: ['firstname', 'lastname', 'email', 'contactNumber', 'message'] }
];
const blank = fields => Object.fromEntries(fields.map(field => [field, '']));

export default function Admin() {
  const { token, user } = useAuth();
  const [active, setActive] = useState('projects'); const [records, setRecords] = useState([]);
  const [form, setForm] = useState(blank(sections[0].fields)); const [editing, setEditing] = useState(null);
  const [error, setError] = useState(''); const [notice, setNotice] = useState(''); const [loading, setLoading] = useState(false);
  const section = sections.find(item => item.key === active);

  async function load() {
    setLoading(true); setError('');
    try { setRecords(await apiRequest(`/api/${active}`)); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { setForm(blank(section.fields)); setEditing(null); load(); }, [active]);

  function edit(record) {
    setEditing(record._id);
    setForm(Object.fromEntries(section.fields.map(field => [field, field === 'completion' ? (record[field] || '').slice(0, 10) : record[field] || ''])));
    setNotice('');
  }
  async function save(event) {
    event.preventDefault(); setError(''); setNotice('');
    try {
      const path = `/api/${active}${editing ? `/${editing}` : ''}`;
      await apiRequest(path, { method: editing ? 'PUT' : 'POST', body: JSON.stringify(form) }, token);
      setNotice(editing ? 'Record updated.' : 'Record created.'); setEditing(null); setForm(blank(section.fields)); await load();
    } catch (err) { setError(err.message); }
  }
  async function remove(id) {
    if (!window.confirm('Delete this record?')) return;
    try { await apiRequest(`/api/${active}/${id}`, { method: 'DELETE' }, token); setNotice('Record deleted.'); await load(); }
    catch (err) { setError(err.message); }
  }

  if (user?.role !== 'admin') return <main><h1>Administrator access required</h1><p>This page is only available to the Admin role.</p></main>;
  return <main className="admin-page"><h1>Admin Dashboard</h1><p>Signed in as {user.name} · Administrator</p>
    <div className="admin-tabs">{sections.map(item => <button className={active === item.key ? 'active' : ''} key={item.key} onClick={() => setActive(item.key)}>{item.label}</button>)}</div>
    <section className="form-card admin-form"><h2>{editing ? 'Update' : 'Add'} {section.label}</h2>
      {error && <p className="error-message">{error}</p>}{notice && <p className="success-message">{notice}</p>}
      <form onSubmit={save} className="record-form">{section.fields.map(field => <label key={field}>{field[0].toUpperCase() + field.slice(1)}
        {field === 'description' || field === 'message' ? <textarea rows="4" value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} required /> :
          <input type={field === 'email' ? 'email' : field === 'completion' ? 'date' : 'text'} value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} required />}
      </label>)}<div className="form-actions"><button type="submit">{editing ? 'Save Changes' : 'Create Record'}</button>{editing && <button type="button" className="secondary-button" onClick={() => { setEditing(null); setForm(blank(section.fields)); }}>Cancel</button>}</div></form>
    </section>
    <section className="records-section"><h2>Existing {section.label}</h2>{loading ? <p>Loading...</p> : records.length === 0 ? <p>No records have been added yet.</p> :
      <div className="record-list">{records.map(record => <article className="record-item" key={record._id}><div><strong>{record.title || `${record.firstname} ${record.lastname}`}</strong><p>{record.email}{record.description ? ` · ${record.description}` : ''}</p></div><div className="record-actions"><button onClick={() => edit(record)}>Edit</button><button className="danger-button" onClick={() => remove(record._id)}>Delete</button></div></article>)}</div>}</section>
  </main>;
}
