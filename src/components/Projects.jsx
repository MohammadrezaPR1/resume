import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectImageSlider from './ProjectImageSlider';

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & Machine Learning' },
  { id: 'web', label: 'Full-Stack Web' },
];

const Projects = ({ projects = [] }) => {
  const [activeFilter, setActiveFilter] = useState('all');

  const featured = projects.filter((p) => p.is_featured);
  const additional = projects.filter((p) => !p.is_featured);

  const filteredFeatured =
    activeFilter === 'all'
      ? featured
      : featured.filter((p) => p.category === activeFilter);

  const filteredAdditional =
    activeFilter === 'all'
      ? additional
      : additional.filter((p) => p.category === activeFilter);

  return (
    <div>
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono-label uppercase tracking-widest text-accent mb-2">
              03 / Portfolio
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight">
              Selected Projects
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-surface border border-border-subtle self-start md:self-auto">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeFilter === f.id
                    ? 'bg-surface-elevated text-text-primary border border-border-strong'
                    : 'text-text-secondary hover:text-text-primary border border-transparent'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Visual Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {filteredFeatured.map((project, idx) => (
            <motion.article
              key={project.id || project.slug || idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="matte-card matte-card-hover flex flex-col overflow-hidden"
            >
              {Array.isArray(project.images) && project.images.length > 0 && (
                <ProjectImageSlider
                  images={project.images}
                  altPrefix={project.title_en}
                  viewLabel="Inspect"
                />
              )}
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-[11px] font-mono-label uppercase tracking-wider text-accent mb-2">
                  {project.category_label_en}
                </span>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {project.title_en}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-5 flex-grow">
                  {project.desc_en}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border-subtle">
                  {(project.tech || []).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[11px] font-mono-label bg-canvas border border-border-subtle rounded-md text-text-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Engineering & ML Projects */}
        {filteredAdditional.length > 0 && (
          <div className="pt-6">
            <h3 className="text-sm font-mono-label uppercase tracking-wider text-text-muted mb-5">
              Additional Engineering &amp; ML Work
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAdditional.map((project, idx) => (
                <div
                  key={project.id || project.slug || idx}
                  className="matte-card matte-card-hover p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-mono-label uppercase tracking-wider text-text-muted">
                      {project.category_label_en}
                    </span>
                    <h4 className="text-base font-semibold text-text-primary mt-1 mb-2">
                      {project.title_en}
                    </h4>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4">
                      {project.desc_en}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border-subtle">
                    {(project.tech || []).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[11px] font-mono-label bg-canvas border border-border-subtle rounded text-text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
