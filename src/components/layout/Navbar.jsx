import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import ThemeToggle from '../ui/ThemeToggle';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import profile from '../../data/profile.json';

// Üst gezinme çubuğu: logo, sayfa linkleri, dil/tema butonları ve mobil hamburger menü
export default function Navbar() {
  const { t } = useLanguage();
  // Mobil menünün açık/kapalı durumunu tutar
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: t('nav.home'), end: true },
    { path: '/hakkimda', label: t('nav.about') },
    { path: '/yetenekler', label: t('nav.skills') },
    { path: '/projeler', label: t('nav.projects') },
    { path: '/iletisim', label: t('nav.contact') },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-dot" />
          <span>{profile.name}</span>
        </Link>

        {/* NavLink aktif rotayı otomatik olarak algılayıp 'active' sınıfı ekler */}
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Ana menü">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-controls">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn hamburger-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Menüyü aç/kapat"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
