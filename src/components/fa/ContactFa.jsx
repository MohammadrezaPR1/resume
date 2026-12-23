import { Mail, Phone, ArrowUpLeft } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const ContactFa = ({ profile }) => {
  const contacts = [
    profile.email && {
      label: 'ایمیل',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: <Mail size={18} className="text-accent" />,
      external: false,
    },
    profile.phone && {
      label: 'تلفن تماس',
      value: profile.phone,
      href: `tel:${profile.phone}`,
      icon: <Phone size={18} className="text-sage" />,
      external: false,
    },
    profile.linkedin_url && {
      label: 'لینکدین',
      value: profile.linkedin_url.replace(/^https?:\/\//, ''),
      href: profile.linkedin_url,
      icon: <FaLinkedin size={18} className="text-text-secondary" />,
      external: true,
    },
    profile.github_url && {
      label: 'گیت‌هاب',
      value: profile.github_url.replace(/^https?:\/\//, ''),
      href: profile.github_url,
      icon: <FaGithub size={18} className="text-text-secondary" />,
      external: true,
    },
  ].filter(Boolean);

  return (
    <footer>
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-16 border-b border-border-subtle">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono-label uppercase tracking-widest text-accent" dir="ltr">
              05 / Contact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
              ارتباط با من
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {profile.contact_intro_fa}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contacts.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="matte-card matte-card-hover p-5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-lg bg-canvas border border-border-subtle shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-text-muted">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-text-primary truncate mt-0.5 font-mono-label" dir="ltr">
                      {item.value}
                    </p>
                  </div>
                </div>
                <ArrowUpLeft
                  size={16}
                  className="text-text-muted group-hover:text-text-primary transition-colors shrink-0"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© {new Date().getFullYear()} {profile.full_name_fa}. تمامی حقوق محفوظ است.</p>
          <p className="font-mono-label" dir="ltr">{profile.role_en}</p>
        </div>
      </div>
    </footer>
  );
};

export default ContactFa;
