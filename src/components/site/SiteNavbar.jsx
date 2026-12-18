import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';

const LOGO = 'https://sashaostrow.github.io/public/my%20logo.png';

export default function SiteNavbar({ alwaysVisible = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (alwaysVisible) return;
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setHidden(currentScrollY > lastScrollY && currentScrollY > 70);
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [alwaysVisible]);

  return (
    <header className={`navbar${!alwaysVisible && hidden ? ' is-hidden' : ''}`} id="main-navbar">
      <div className="navbar__container">
        <a href="/" className="navbar__brand">
          <img src={LOGO} alt="Site Logo" className="navbar-logo" />
        </a>
        <button
          className={`navbar__toggle${menuOpen ? ' is-active' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        <nav className={`navbar__menu${menuOpen ? ' is-active' : ''}`} id="navbarMenu">
          <ul className="navbar__list">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <a href="#projects">Work</a>
            </li>
            {user?.role === 'admin' ? (
              <li>
                <Link to="/admin/analytics">Analytics</Link>
              </li>
            ) : (
              <li>
                <Link to="/login">Log in</Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}