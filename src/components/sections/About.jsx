import { FiBookOpen, FiBriefcase, FiAward, FiHeart } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import profile from '../../data/profile.json';

export default function About() {
  const { language, t } = useLanguage();
  const bio = language === 'en' ? profile.bioEn : profile.bio;

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">{t('about.title')}</h1>
          <p className="section-subtitle">{t('about.subtitle')}</p>
        </div>

        <div className="about-bio card">
          <h3>{t('about.bioTitle')}</h3>
          <p>{bio}</p>
        </div>

        <div className="about-grid">
          <div className="card">
            <h3 className="card-heading">
              <FiBookOpen className="heading-icon" />
              {t('about.educationTitle')}
            </h3>
            {profile.education.map((edu, index) => (
              <div key={index} className="timeline-item">
                <span className="timeline-year">{edu.years}</span>
                <h4>{language === 'en' ? edu.schoolEn : edu.school}</h4>
                <p className="timeline-role">
                  {language === 'en' ? edu.departmentEn : edu.department}
                </p>
                <p className="timeline-desc">
                  {language === 'en' ? edu.descriptionEn : edu.description}
                </p>
              </div>
            ))}
          </div>

          <div className="card">
            <h3 className="card-heading">
              <FiBriefcase className="heading-icon" />
              {t('about.experienceTitle')}
            </h3>
            {profile.experience.map((exp, index) => (
              <div key={index} className="timeline-item">
                <span className="timeline-year">
                  {language === 'en' ? exp.yearsEn : exp.years}
                </span>
                <h4>{language === 'en' ? exp.roleEn : exp.role}</h4>
                <p className="timeline-role">{exp.company}</p>
                <p className="timeline-desc">
                  {language === 'en' ? exp.descriptionEn : exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-grid">
          <div className="card">
            <h3 className="card-heading">
              <FiAward className="heading-icon" />
              {t('about.certificatesTitle')}
            </h3>
            <ul className="cert-list">
              {profile.certificates.map((cert, index) => (
                <li key={index}>{language === 'en' ? cert.en : cert.tr}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 className="card-heading">
              <FiHeart className="heading-icon" />
              {t('about.interestsTitle')}
            </h3>
            <div className="interest-tags">
              {profile.interests.map((item, index) => (
                <span key={index} className="interest-tag">
                  {language === 'en' ? item.en : item.tr}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
