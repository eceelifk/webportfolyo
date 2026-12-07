import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';

export default function ProjectCard({ project, onSelect }) {
  const { language, t } = useLanguage();

  const title = language === 'en' ? project.titleEn : project.title;
  const description = language === 'en' ? project.descriptionEn : project.description;
  const category = language === 'en' ? project.categoryEn : project.category;

  return (
    <article
      className="project-card"
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
    >
      <div className="project-image-wrap">
        <img src={project.image} alt={title} className="project-image" loading="lazy" />
        <span className="project-category-badge">{category}</span>
      </div>

      <div className="project-body">
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{description}</p>

        <div className="tech-tags">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions" onClick={(e) => e.stopPropagation()}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <FaGithub size={15} />
              {t('projects.github')}
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <FiExternalLink size={15} />
              {t('projects.demo')}
            </a>
          )}
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={() => onSelect(project)}
          >
            {t('projects.details')}
          </button>
        </div>
      </div>
    </article>
  );
}
