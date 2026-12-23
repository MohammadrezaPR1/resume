import { motion } from 'framer-motion';
import { Brain, Database, Server, Layout } from 'lucide-react';

const iconMap = {
  brain: <Brain size={18} className="text-accent" />,
  database: <Database size={18} className="text-sage" />,
  server: <Server size={18} className="text-sand" />,
  layout: <Layout size={18} className="text-text-secondary" />,
};

const SkillsFa = ({ skillGroups = [] }) => {
  return (
    <div>
      <div>
        <div className="mb-12">
          <p className="text-xs font-mono-label uppercase tracking-widest text-accent mb-2" dir="ltr">
            04 / Capabilities
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            مهارت‌ها و ابزارهای فنی
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.id || idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="matte-card p-6 md:p-7"
            >
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-border-subtle">
                <div className="p-2 rounded-lg bg-canvas border border-border-subtle">
                  {iconMap[group.icon_key] || iconMap.brain}
                </div>
                <h3 className="text-base font-semibold text-text-primary">
                  {group.title_fa}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2" dir="ltr">
                {(group.skills || []).map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-md bg-canvas border border-border-subtle text-xs font-mono-label text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsFa;
