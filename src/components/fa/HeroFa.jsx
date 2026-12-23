import { motion } from 'framer-motion';
import { ArrowLeft, Mail } from 'lucide-react';

const HeroFa = ({ profile }) => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 px-6 border-b border-border-subtle">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-6"
        >
          {profile.availability_fa && (
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface border border-border-subtle text-xs font-medium text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-sage" />
              {profile.availability_fa}
            </div>
          )}

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.2]">
              {profile.full_name_fa}
            </h1>
            <p className="text-xl sm:text-2xl font-normal text-accent">
              {profile.role_fa}
            </p>
          </div>

          <p className="text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
            {profile.hero_bio_fa}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-text-primary text-canvas text-sm font-medium hover:bg-text-primary/90 transition-colors"
            >
              مشاهده پروژه‌ها
              <ArrowLeft size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface border border-border-subtle text-text-primary text-sm font-medium hover:border-border-strong hover:bg-surface-elevated transition-colors"
            >
              <Mail size={16} className="text-text-secondary" />
              تماس با من
            </a>
          </div>
        </motion.div>

        {/* Road Entry Cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-16 inline-flex items-center gap-3 text-xs text-text-muted hover:text-text-primary transition-colors group"
        >
          <span className="w-6 h-10 rounded-full border border-border-strong flex items-start justify-center p-1.5 group-hover:border-accent transition-colors">
            <motion.span
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-accent"
            />
          </span>
          <span>برای ادامه مسیر به پایین اسکرول کنید</span>
        </motion.a>
      </div>
    </section>
  );
};

export default HeroFa;
