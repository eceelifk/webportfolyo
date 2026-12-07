import { useLanguage } from '../../context/LanguageContext';
import SkillBar from '../ui/SkillBar';
import skillsData from '../../data/skills.json';

export default function Skills() {
  const { language, t } = useLanguage();

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">{t('skills.title')}</h1>
          <p className="section-subtitle">{t('skills.subtitle')}</p>
        </div>

        <div className="skills-grid">
          {skillsData.map((group) => (
            <div key={group.category} className="card skill-category-card">
              <h3 className="skill-category-title">
                {language === 'en' ? group.categoryEn : group.category}
              </h3>
              <div className="skill-list">
                {group.items.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    icon={skill.icon}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
