import { Link } from 'react-router-dom';
import { Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ color: '#fff', marginBottom: 12 }}>
              <span className="brand-mark"><Wrench size={19} /></span>
              FixIt
            </div>
            <p style={{ color: '#94a3b8', maxWidth: 280 }}>
              Book trusted, background-verified professionals for everything your
              home needs — from leaky taps to a fresh coat of paint.
            </p>
          </div>
          <div>
            <h4>Company</h4>
            <Link to="/">About</Link>
            <Link to="/">Careers</Link>
            <Link to="/">Press</Link>
          </div>
          <div>
            <h4>Services</h4>
            <Link to="/services">Plumbing</Link>
            <Link to="/services">Electrical</Link>
            <Link to="/services">Cleaning</Link>
          </div>
          <div>
            <h4>Support</h4>
            <Link to="/">Help Center</Link>
            <Link to="/">Contact us</Link>
            <Link to="/signup">Become a Pro</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FixIt Technologies. All rights reserved.</span>
          <span>Made for home services in India.</span>
        </div>
      </div>
    </footer>
  );
}
