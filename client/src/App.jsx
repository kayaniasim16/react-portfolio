import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/home';
import About from './pages/about';
import Projects from './pages/projects';
import Education from './pages/education';
import Services from './pages/services';
import Contact from './pages/contact';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Admin from './pages/Admin';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';

function AppRoutes() {
  const { loading } = useAuth();
  if (loading) return <main><p>Loading your account...</p></main>;
  return <><Navbar /><Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} />
    <Route path="/projects" element={<Projects />} /><Route path="/education" element={<Education />} />
    <Route path="/services" element={<Services />} /><Route path="/contact" element={<Contact />} />
    <Route path="/signin" element={<SignIn />} /><Route path="/signup" element={<SignUp />} />
    <Route path="/admin" element={<Admin />} /><Route path="*" element={<main><h1>Page not found</h1></main>} />
  </Routes></>;
}

export default function App() {
  return <AuthProvider><BrowserRouter><AppRoutes /></BrowserRouter></AuthProvider>;
}
