import { Link } from 'react-router-dom';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import SocialLinks from '../ui/SocialLinks';
import profile from '../../data/profile.json';

// Ana sayfa giriş (Hero) bölümü: profil fotoğrafı, tanıtım, CV indirme ve sosyal linkler
export default function Hero() {
  const { language, t } = useLanguage();

  const title = language === 'en' ? profile.titleEn : profile.title;
  const slogan = language === 'en' ? profile.sloganEn : profile.slogan;

  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-greeting">{t('hero.greeting')}</p>
          <h1 className="hero-name">{profile.name}</h1>
          <h2 className="hero-title">{title}</h2>
          <p className="hero-slogan">{slogan}</p>

          <div className="hero-actions">
            {/* download özelliği ile PDF CV dosyası doğrudan indirilir */}
            <a
              href={profile.cvFile}
              download="Elif_Kavak_CV.pdf"
              className="btn btn-primary"
            >
              <FiDownload size={17} />
              {t('hero.downloadCV')}
            </a>
            <Link to="/projeler" className="btn btn-outline">
              {t('hero.viewProjects')}
              <FiArrowRight size={17} />
            </Link>
          </div>

          <div className="hero-social">
            <SocialLinks size={20} />
          </div>
        </div>

        <div className="hero-avatar-wrap">
          <div className="avatar-ring">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="hero-avatar"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
