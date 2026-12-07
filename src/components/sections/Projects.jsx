import { useMemo, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import ProjectCard from '../ui/ProjectCard';
import Modal from '../ui/Modal';
import projectsData from '../../data/projects.json';

// Hızlı teknoloji filtre butonları
const FEATURED_TECHS = ['React', 'Python', 'Node.js', 'SQL', 'Cisco Packet Tracer'];

export default function Projects() {
  const { language, t } = useLanguage();
  // Seçili kategori, teknoloji ve modalda gösterilecek aktif proje state'leri
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedTech, setSelectedTech] = useState('ALL');
  const [activeProject, setActiveProject] = useState(null);

  // JSON verisindeki benzersiz kategorileri tek seferde hesapla
  const categories = useMemo(() => {
    const map = new Map();
    projectsData.forEach((p) => {
      if (!map.has(p.category)) {
        map.set(p.category, p.categoryEn);
      }
    });
    return Array.from(map.entries()).map(([tr, en]) => ({ tr, en }));
  }, []);

  // Seçili kategori ve teknolojiye göre projeleri filtrele
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === 'ALL' || project.category === selectedCategory;
      const matchesTech =
        selectedTech === 'ALL' ||
        project.technologies.some(
          (tech) => tech.toLowerCase() === selectedTech.toLowerCase()
        );
      return matchesCategory && matchesTech;
    });
  }, [selectedCategory, selectedTech]);

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">{t('projects.title')}</h1>
          <p className="section-subtitle">{t('projects.subtitle')}</p>
        </div>

        {/* Kategori ve teknoloji filtre çubuğu */}
        <div className="filter-bar">
          <div className="filter-group">
            <span className="filter-label">{t('projects.categoryLabel')}:</span>
            <div className="filter-buttons">
              <button
                type="button"
                className={`filter-btn ${selectedCategory === 'ALL' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('ALL')}
              >
                {t('projects.all')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.tr}
                  type="button"
                  className={`filter-btn ${selectedCategory === cat.tr ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.tr)}
                >
                  {language === 'en' ? cat.en : cat.tr}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-label">{t('projects.techLabel')}:</span>
            <div className="filter-buttons">
              <button
                type="button"
                className={`filter-btn ${selectedTech === 'ALL' ? 'active' : ''}`}
                onClick={() => setSelectedTech('ALL')}
              >
                {t('projects.all')}
              </button>
              {FEATURED_TECHS.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  className={`filter-btn ${selectedTech === tech ? 'active' : ''}`}
                  onClick={() => setSelectedTech(tech)}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state card">
            <p>{t('projects.empty')}</p>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setActiveProject}
              />
            ))}
          </div>
        )}
      </div>

      {/* Proje kartına tıklandığında açılan detay modalı */}
      <Modal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
