import { motion } from 'framer-motion';
import { GraduationCap, BrainCircuit, Code2, Database } from 'lucide-react';

const iconMap = {
  brain: <BrainCircuit size={18} className="text-accent" />,
  code: <Code2 size={18} className="text-sage" />,
  database: <Database size={18} className="text-sand" />,
};

const AboutFa = ({ profile, pillars = [], education = [] }) => {
  return (
    <div>
      <div>
        <div className="mb-12">
          <p className="text-xs font-mono-label uppercase tracking-widest text-accent mb-2" dir="ltr">
            01 / Profile
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            درباره من و تحصیلات
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative & Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4 text-text-secondary text-base leading-relaxed">
              {profile.about_p1_fa && <p>{profile.about_p1_fa}</p>}
              {profile.about_p2_fa && <p>{profile.about_p2_fa}</p>}
            </div>

            <div className="grid grid-cols-1 gap-3">
              {pillars.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="matte-card matte-card-hover p-4 flex items-start gap-4"
                >
                  <div className="p-2.5 rounded-lg bg-canvas border border-border-subtle shrink-0 mt-0.5">
                    {iconMap[item.icon_key] || iconMap.brain}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary mb-1">
                      {item.title_fa}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {item.desc_fa}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="matte-card p-6 md:p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-border-subtle">
                <GraduationCap size={20} className="text-accent" />
                <h3 className="text-lg font-semibold text-text-primary">
                  سوابق تحصیلی
                </h3>
              </div>

              <div className="space-y-6">
                {education.map((edu, idx) => (
                  <div
                    key={edu.id || idx}
                    className={idx > 0 ? 'pt-5 border-t border-border-subtle' : ''}
                  >
                    {edu.period && (
                      <span className="inline-block text-xs font-mono-label text-accent mb-2" dir="ltr">
                        {edu.period}
                      </span>
                    )}
                    <h4 className="text-base font-semibold text-text-primary">
                      {edu.degree_fa}
                    </h4>
                    <p className="text-sm text-text-secondary mt-1">
                      {edu.institution_fa}
                    </p>
                    {edu.details_fa && (
                      <p className="text-xs text-text-muted mt-3 leading-relaxed">
                        {edu.details_fa}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutFa;
