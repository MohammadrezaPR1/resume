import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const ExperienceFa = ({ experiences = [] }) => {
  return (
    <div>
      <div>
        <div className="mb-12">
          <p className="text-xs font-mono-label uppercase tracking-widest text-accent mb-2" dir="ltr">
            02 / Career
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            سوابق شغلی
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id || idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="matte-card p-6 md:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-subtle">
                <div>
                  <h3 className="text-xl font-semibold text-text-primary">{exp.role_fa}</h3>
                  <p className="text-sm text-accent font-medium mt-1">
                    {exp.company_fa}
                  </p>
                </div>
                {exp.period && (
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-canvas border border-border-subtle text-xs font-mono-label text-text-secondary self-start sm:self-auto"
                    dir="ltr"
                  >
                    <Briefcase size={14} className="text-text-muted" />
                    <span>{exp.period}</span>
                  </div>
                )}
              </div>

              {Array.isArray(exp.bullets_fa) && exp.bullets_fa.length > 0 && (
                <ul className="mt-6 space-y-3.5 text-sm sm:text-base text-text-secondary leading-relaxed">
                  {exp.bullets_fa.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>
                        {b.label && (
                          <strong className="text-text-primary font-medium">
                            {b.label}:{' '}
                          </strong>
                        )}
                        {b.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceFa;
