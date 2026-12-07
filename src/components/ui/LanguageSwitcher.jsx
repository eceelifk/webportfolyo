import { useLanguage } from '../../context/LanguageContext';

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      className="lang-btn"
      onClick={toggleLanguage}
      aria-label="Dil değiştir / Switch language"
    >
      <span className={language === 'tr' ? 'active' : ''}>TR</span>
      <span className="lang-divider">/</span>
      <span className={language === 'en' ? 'active' : ''}>EN</span>
    </button>
  );
}
