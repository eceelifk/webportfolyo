import { useLanguage } from '../../context/LanguageContext';
import SocialLinks from '../ui/SocialLinks';
import profile from '../../data/profile.json';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {year} {profile.name}. {t('footer.rights')}
        </p>
        <SocialLinks size={18} />
      </div>
    </footer>
  );
}
