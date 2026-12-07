import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import ContactForm from '../ui/ContactForm';
import SocialLinks from '../ui/SocialLinks';
import profile from '../../data/profile.json';

export default function Contact() {
  const { language, t } = useLanguage();
  const location = language === 'en' ? profile.locationEn : profile.location;

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">{t('contact.title')}</h1>
          <p className="section-subtitle">{t('contact.subtitle')}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info card">
            <h3>{t('contact.infoTitle')}</h3>

            <div className="contact-detail-list">
              <div className="contact-detail-item">
                <span className="contact-icon-box">
                  <FiMail size={18} />
                </span>
                <div>
                  <span className="contact-detail-label">{t('contact.emailLabel')}</span>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-detail-value"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <span className="contact-icon-box">
                  <FiPhone size={18} />
                </span>
                <div>
                  <span className="contact-detail-label">{t('contact.phoneLabel')}</span>
                  <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="contact-detail-value">
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <span className="contact-icon-box">
                  <FiMapPin size={18} />
                </span>
                <div>
                  <span className="contact-detail-label">{t('contact.locationLabel')}</span>
                  <span className="contact-detail-value">{location}</span>
                </div>
              </div>
            </div>

            <div className="contact-social-box">
              <h4>{t('contact.socialTitle')}</h4>
              <SocialLinks size={20} />
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
