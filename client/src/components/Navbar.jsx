import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, signout, loading } = useAuth();
  return <nav><h2><Link className="brand-link" to="/">AK</Link></h2>
    <div className="nav-links"><Link to="/">Home</Link><Link to="/about">About Me</Link><Link to="/projects">Projects</Link><Link to="/education">Education</Link><Link to="/services">Services</Link><Link to="/contact">Contact Me</Link>
      {!loading && !user && <><Link to="/signin">Sign In</Link><Link to="/signup">Sign Up</Link></>}
      {!loading && user?.role === 'admin' && <Link to="/admin">Admin</Link>}
      {!loading && user && <button className="nav-button" onClick={signout}>Sign Out</button>}
    </div>
  </nav>;
}
