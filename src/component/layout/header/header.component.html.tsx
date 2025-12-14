import { useState, useEffect } from 'react';
import { userData } from '../../../data/userdata';

const HeaderTemplate = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__container">
        <a href="#home" className="header__logo">
          {userData.profile.name.split(' ')[0]}.dev
        </a>
        
        <nav className="header__nav">
          {userData.navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="header__nav-link"
            >
              {item}
              <span className="header__nav-underline"></span>
            </a>
          ))}
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="header__menu-toggle"
          aria-label="Toggle menu"
        >
          <svg className="header__menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav className="header__mobile-nav">
          {userData.navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="header__mobile-link"
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default HeaderTemplate;