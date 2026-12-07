import { useEffect } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiX } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';

// Proje detaylarını gösteren pencere (ESC tuşu veya dış alana tıklama ile kapanır)
export default function Modal({ project, onClose }) {
  const { language, t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    // Modal açıkken arka plan kaydırmasını kilitle
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const title = language === 'en' ? project.titleEn : project.title;
  const details = language === 'en' ? project.detailsEn : project.details;
  const category = language === 'en' ? project.categoryEn : project.category;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={t('projects.close')}
        >
          <FiX size={20} />
        </button>

        <img src={project.image} alt={title} className="modal-image" />

        <div className="modal-body">
          <span className="project-category-badge inline-badge">{category}</span>
          <h2 id="modal-title" className="modal-title">{title}</h2>
          <p className="modal-desc">{details}</p>

          <div className="modal-tech-section">
            <h4>{t('projects.technologies')}</h4>
            <div className="tech-tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaGithub size={16} />
                {t('projects.github')}
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <FiExternalLink size={16} />
                {t('projects.demo')}
              </a>
            )}
            <button type="button" className="btn btn-soft" onClick={onClose}>
              {t('projects.close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
