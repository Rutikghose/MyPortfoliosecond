import { useState } from 'react';
import { personalInfo } from '../data/resumeData';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNavClick = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main navigation">
        {/* Brand / name, clickable to scroll back to hero section */}
        <button
          type="button"
          className="navbar-brand"
          onClick={() => handleNavClick('hero')}
        >
          <span className="navbar-avatar">
            {personalInfo.name[0]}
          </span>
          <span className="navbar-brand-text">
            {personalInfo.name.split(' ')[0]}{' '}
            <span>Portfolio</span>
          </span>
          <span className="sr-only">{personalInfo.name} portfolio home</span>
        </button>

        <div>
          {/* Desktop navigation */}
          <ul className="navbar-links">
            {navItems.map((item, idx) => (
              <li key={item.id} className="fade-in animate-on-scroll" style={{ animationDelay: `${0.08 * idx + 0.1}s` }}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="navbar-link-button"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="navbar-menu-toggle"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="sr-only">Toggle navigation</span>
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="navbar-mobile">
          <ul className="navbar-mobile-list">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="navbar-mobile-item"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

