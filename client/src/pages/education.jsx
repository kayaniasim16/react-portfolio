import React, { useEffect, useState } from 'react';
import { apiRequest } from '../api';

export default function Education() {
  const [qualifications, setQualifications] = useState([]); const [error, setError] = useState('');
  useEffect(() => { apiRequest('/api/qualifications').then(setQualifications).catch(err => setError(err.message)); }, []);
  return <main className="education-page"><h1>Education</h1><p className="education-intro">My educational background and qualifications.</p>
    {error && <p className="error-message">Could not load education: {error}</p>}
    {qualifications.length === 0 && !error ? <p>No education records have been added yet.</p> : qualifications.map(item => <section className="education-card" key={item._id}><h2>{item.title}</h2><p>{item.description}</p><p><strong>Completed:</strong> {new Date(item.completion).toLocaleDateString()}</p></section>)}
  </main>;
}
