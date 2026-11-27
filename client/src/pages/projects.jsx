import React, { useEffect, useState } from 'react';
import { apiRequest } from '../api';

export default function Projects() {
  const [projects, setProjects] = useState([]); const [error, setError] = useState('');
  useEffect(() => { apiRequest('/api/projects').then(setProjects).catch(err => setError(err.message)); }, []);
  return <main className="projects-page"><h1>My Projects</h1><p className="projects-intro">Here are some of the projects I have worked on while developing my software engineering skills.</p>
    {error && <p className="error-message">Could not load projects: {error}</p>}
    <section className="project-grid">{projects.length === 0 && !error ? <p>No projects have been added yet.</p> : projects.map(project => <article className="project-card" key={project._id}><h2>{project.title}</h2><p>{project.description}</p><p><strong>Completed:</strong> {new Date(project.completion).toLocaleDateString()}</p></article>)}</section>
  </main>;
}
