-- ============================================================
-- Initial Seed Data (EN + FA)
-- Run this script AFTER schema.sql in Supabase SQL Editor
-- ============================================================

-- 1. Site Profile
insert into public.site_profile (
  id,
  full_name_en, full_name_fa,
  role_en, role_fa,
  availability_en, availability_fa,
  hero_bio_en, hero_bio_fa,
  about_p1_en, about_p1_fa,
  about_p2_en, about_p2_fa,
  contact_intro_en, contact_intro_fa,
  email, phone, linkedin_url, github_url
) values (
  1,
  'Mohammadreza Bagheri', 'محمدرضا باقری',
  'AI Engineer & Full-Stack Developer', 'مهندس هوش مصنوعی و توسعه‌دهنده فول‌استک',
  'Available for new opportunities', 'آماده همکاری در پروژه‌ها و فرصت‌های شغلی جدید',
  'Specializing in Large Language Models (LLMs), Computer Vision, and scalable backend/frontend systems. I design and ship production-ready AI applications that deliver measurable real-world impact.',
  'متخصص در مدل‌های زبانی بزرگ (LLMs)، بینایی ماشین و سیستم‌های مقیاس‌پذیر بک‌اند و فرانت‌اند. من سیستم‌های هوشمند و آماده برای محیط عملیاتی را طراحی و پیاده‌سازی می‌کنم.',
  'I am an AI Engineer driven by the challenge of transforming innovative research into powerful, end-to-end intelligent systems. My expertise lies at the intersection of Natural Language Processing (NLP), Computer Vision, and Predictive Modeling, focused on delivering measurable impact for real-world problems.',
  'من یک مهندس هوش مصنوعی هستم که با چالش تبدیل تحقیقات نوآورانه به سیستم‌های هوشمند، قدرتمند و یکپارچه انگیزه می‌گیرم. تخصص من در نقطه تلاقی پردازش زبان طبیعی (NLP)، بینایی ماشین و مدل‌سازی پیش‌گویانه است و هدفم ارائه راه‌حل‌های اثرگذار برای مسائل دنیای واقعی است.',
  'Beyond AI, I bring a solid background in full-stack development—integrating ML components into both backend logic and frontend delivery. I take ownership of complex AI features to ensure they are scalable, reliable, and production-ready.',
  'فراتر از هوش مصنوعی، پیشینه قدرتمندی در توسعه فول‌استک دارم و اپلیکیشن‌های جامعی را با ادغام کامپوننت‌های یادگیری ماشین در منطق سمت سرور (Backend) و رابط کاربری (Frontend) پیاده‌سازی کرده‌ام.',
  'Open to AI Engineering and Full-Stack opportunities, technical collaborations, and consulting. Feel free to reach out directly.',
  'آماده همکاری در فرصت‌های شغلی مهندسی هوش مصنوعی، توسعه فول‌استک و پروژه‌های مشاوره فنی هستم. برای گفتگو می‌توانید مستقیم در ارتباط باشید.',
  'bagheri.mb81@gmail.com', '09912511138',
  'https://linkedin.com/in/mohammadreza-bagheri10',
  'https://github.com/MohammadrezaPR1'
) on conflict (id) do nothing;

-- 2. About Pillars
insert into public.about_pillars (title_en, title_fa, desc_en, desc_fa, icon_key, sort_order) values
(
  'Generative AI & LLMs',
  'هوش مصنوعی مولد و LLMs',
  'Designing Large Language Model solutions, intelligent chatbots, intent-based routing, and vector search.',
  'طراحی راهکارهای مبتنی بر مدل‌های زبانی بزرگ، چت‌بات‌های هوشمند، مسیریابی بر اساس قصد کاربر و جستجوی معنایی.',
  'brain', 1
),
(
  'Computer Vision & ML',
  'بینایی ماشین و یادگیری ماشین',
  'Developing robust AI systems for autonomous driving and data-driven predictive models for strategic decision-making.',
  'توسعه سیستم‌های پردازش تصویر برای خودروهای خودران و مدل‌های داده‌محور برای تصمیم‌گیری‌های استراتژیک.',
  'code', 2
),
(
  'Full-Stack Integration',
  'توسعه یکپارچه فول‌استک',
  'Building end-to-end applications by integrating ML components into scalable Node.js / FastAPI backends and React UIs.',
  'ساخت اپلیکیشن‌های End-to-End با ادغام مدل‌های یادگیری ماشین در بک‌اند Node.js / FastAPI و فرانت‌اند React.',
  'database', 3
);

-- 3. Education
insert into public.education (period, degree_en, degree_fa, institution_en, institution_fa, details_en, details_fa, sort_order) values
(
  '2021 — 2025',
  'B.Sc. in Computer Engineering',
  'کارشناسی مهندسی کامپیوتر',
  'Islamic Azad University, Science and Research Branch',
  'دانشگاه آزاد اسلامی، واحد علوم و تحقیقات',
  'Key Coursework: Computer Vision, Machine Learning, Web Development',
  'دروس اصلی: بینایی ماشین، یادگیری ماشین، توسعه وب',
  1
),
(
  '',
  'High School Diploma in Mathematics',
  'دیپلم ریاضی و فیزیک',
  'Salam High School',
  'دبیرستان سلام',
  '',
  '',
  2
);

-- 4. Experiences
insert into public.experiences (role_en, role_fa, company_en, company_fa, period, bullets_en, bullets_fa, sort_order) values
(
  'AI Engineer',
  'مهندس هوش مصنوعی',
  'Samim Engineering Group',
  'گروه مهندسی صمیم',
  'Oct 2025 – Present',
  '[
    {"label": "Design & Development", "text": "Building and optimizing Large Language Models (LLMs) and conversational AI systems."},
    {"label": "Chatbot Implementation", "text": "Developing intelligent chatbots focused on natural language understanding (NLU) and seamless user interaction."},
    {"label": "Solution Architecting", "text": "Creating end-to-end AI pipelines for real-world applications and automated workflows."}
  ]'::jsonb,
  '[
    {"label": "طراحی و توسعه", "text": "ساخت و بهینه‌سازی مدل‌های زبانی بزرگ (LLMs) و سیستم‌های هوش مصنوعی مکالمه‌محور."},
    {"label": "پیاده‌سازی چت‌بات", "text": "توسعه چت‌بات‌های هوشمند با تمرکز بر درک زبان طبیعی (NLU) و تعامل روان با کاربر."},
    {"label": "معماری سیستم", "text": "ایجاد پایپ‌لاین‌های (Pipelines) جامع هوش مصنوعی برای کاربردهای عملیاتی و خودکارسازی فرآیندها."}
  ]'::jsonb,
  1
);

-- 5. Projects
insert into public.projects (
  slug, title_en, title_fa, category, category_label_en, category_label_fa,
  desc_en, desc_fa, tech, images, is_featured, sort_order
) values
(
  'llm-chatbot',
  'LLM & Intent Detection Chatbot',
  'چت‌بات هوشمند مبتنی بر LLM',
  'ai', 'AI & NLP', 'هوش مصنوعی و NLP',
  'Context-aware conversational system powered by Large Language Models (LLMs), semantic vector search, and intent-based routing, served via a FastAPI & Redis backend.',
  'سیستم مکالمه‌محور و آگاه به متن، قدرت گرفته از مدل‌های زبانی بزرگ (LLMs)، جستجوی برداری معنایی و مسیریابی مبتنی بر قصد کاربر همراه با سرویس FastAPI و Redis.',
  array['Python', 'FastAPI', 'LLMs', 'LangChain', 'PyTorch', 'Redis'],
  array[
    '/چت بات/attatchment.g68UIY.png.jpeg',
    '/چت بات/attatchment.A0qQgT.png.jpeg',
    '/چت بات/attatchment.wjKbYc.png.jpeg',
    '/چت بات/attatchment.hNseiC.png.jpeg',
    '/چت بات/attatchment.N8f4FE.png.jpeg',
    '/چت بات/attatchment.QDQwIn.png (1).jpeg',
    '/چت بات/attatchment.QDQwIn.png.jpeg',
    '/چت بات/attatchment.ckdmHM.png.jpeg',
    '/چت بات/attatchment.fhkQf2.png.jpeg',
    '/چت بات/attatchment.flwnz8.png.jpeg',
    '/چت بات/attatchment.Ws6TAf.png.jpeg',
    '/چت بات/afd923ba-e43b-43fb-a019-b7e8a6ffcea9.jpg'
  ],
  true, 1
),
(
  'autonomous-vision',
  'Autonomous Driving Vision',
  'بینایی ماشین خودروی خودران',
  'ai', 'Computer Vision', 'بینایی ماشین',
  'Real-time image processing pipeline for autonomous vehicles using Convolutional Neural Networks (CNNs) to detect lanes, objects, and navigate environments.',
  'پایپ‌لاین پردازش تصویر در لحظه برای خودروی خودران با استفاده از شبکه‌های عصبی کانولوشنی (CNNs) جهت تشخیص خطوط جاده، اشیاء و مسیریابی محیطی.',
  array['Python', 'OpenCV', 'TensorFlow', 'CNNs', 'Keras'],
  array[
    '/خودروی خودران/2026-07-23_160448.png',
    '/خودروی خودران/2026-07-23_160533.png',
    '/خودروی خودران/2026-07-23_160549.png'
  ],
  true, 2
),
(
  'kalastore',
  'KalaStore E-Commerce Platform',
  'پلتفرم فروشگاهی کالااستور',
  'web', 'Full-Stack Web', 'فول‌استک وب',
  'End-to-end e-commerce platform featuring dynamic product catalogs, cart state, JWT authentication, relational MySQL modeling, and media uploads.',
  'فروشگاه آنلاین یکپارچه شامل رندرینگ داینامیک محصولات، مدیریت سبد خرید، احراز هویت JWT، مدل‌سازی پایگاه‌داده رابطه‌ای MySQL و مدیریت آپلود فایل.',
  array['React', 'Tailwind CSS', 'Node.js', 'Express', 'Sequelize', 'MySQL'],
  array[
    '/پروؤه فروشگاه/2026-07-23_153639.png',
    '/پروؤه فروشگاه/2026-07-23_153718.png',
    '/پروؤه فروشگاه/2026-07-23_153737.png',
    '/پروؤه فروشگاه/2026-07-23_153753.png',
    '/پروؤه فروشگاه/2026-07-23_153823.png',
    '/پروؤه فروشگاه/2026-07-23_153842.png',
    '/پروؤه فروشگاه/2026-07-23_153902.png',
    '/پروؤه فروشگاه/2026-07-23_153926.png',
    '/پروؤه فروشگاه/2026-07-23_153547.png',
    '/پروؤه فروشگاه/2026-07-26_095727.png',
    '/پروؤه فروشگاه/2026-07-26_100131.png',
    '/پروؤه فروشگاه/2026-07-26_100231.png',
    '/پروؤه فروشگاه/2026-07-26_100931.png'
  ],
  true, 3
),
(
  'movie-stream',
  'Movie Streaming Platform',
  'پلتفرم استریم فیلم و سریال',
  'web', 'Full-Stack Web', 'فول‌استک وب',
  'Interactive media streaming application with smooth UI transitions, secure authentication, video asset management, and relational database integration.',
  'اپلیکیشن تعاملی پخش آنلاین ویدیو با انیمیشن‌های روان، احراز هویت امن، مدیریت فایل‌ها و ویدیوها و یکپارچه‌سازی با پایگاه‌داده.',
  array['React', 'Vite', 'Framer Motion', 'Node.js', 'Express', 'MySQL'],
  array[
    '/وب سایت  فیلم و  سریال/2026-07-23_123237.png',
    '/وب سایت  فیلم و  سریال/2026-07-23_123328.png',
    '/وب سایت  فیلم و  سریال/2026-07-23_123359.png',
    '/وب سایت  فیلم و  سریال/2026-07-23_123507.png',
    '/وب سایت  فیلم و  سریال/2026-07-23_123526.png',
    '/وب سایت  فیلم و  سریال/2026-07-23_123601.png'
  ],
  true, 4
),
(
  'news-portal',
  'Multi-DB News Portal',
  'پورتال خبری چنددیتابیسی',
  'web', 'Full-Stack Web', 'فول‌استک وب',
  'Dynamic editorial news portal with rich-text publishing, skeleton loading states, multi-database backend support (MySQL, Postgres, SQLite), and automated email workflows.',
  'پورتال خبری داینامیک با ویرایشگر متن غنی (Rich Text)، اسکلت بارگذاری، پشتیبانی از چندین دیتابیس (MySQL، Postgres، SQLite) و سرویس ایمیل خودکار.',
  array['React', 'React Quill', 'Node.js', 'Express', 'Multi-DB', 'Nodemailer'],
  array[
    '/پروژه  وب سایت خبری/2026-07-23_114920.png',
    '/پروژه  وب سایت خبری/2026-07-23_114957.png',
    '/پروژه  وب سایت خبری/2026-07-23_115019.png',
    '/پروژه  وب سایت خبری/2026-07-23_115053.png',
    '/پروژه  وب سایت خبری/2026-07-23_115156.png',
    '/پروژه  وب سایت خبری/2026-07-23_115219.png',
    '/پروژه  وب سایت خبری/2026-07-23_115246.png',
    '/پروژه  وب سایت خبری/2026-07-23_115330.png',
    '/پروژه  وب سایت خبری/2026-07-23_115514.png',
    '/پروژه  وب سایت خبری/2026-07-23_115536.png',
    '/پروژه  وب سایت خبری/2026-07-23_115556.png',
    '/پروژه  وب سایت خبری/2026-07-26_101449.png',
    '/پروژه  وب سایت خبری/2026-07-26_101532.png',
    '/پروژه  وب سایت خبری/2026-07-26_101600.png',
    '/پروژه  وب سایت خبری/2026-07-26_101622.png',
    '/پروژه  وب سایت خبری/2026-07-26_101731.png',
    '/پروژه  وب سایت خبری/2026-07-26_101801.png',
    '/پروژه  وب سایت خبری/2026-07-26_101821.png',
    '/پروژه  وب سایت خبری/2026-07-26_101905.png'
  ],
  true, 5
),
(
  'persian-pwa-planner',
  'Persian PWA Planner',
  'برنامه‌ریز PWA فارسی',
  'web', 'Full-Stack PWA', 'وب اپلیکیشن پیش‌رونده',
  'Offline-capable Progressive Web App for task management and daily planning.',
  'وب اپلیکیشن جامع با قابلیت کار آفلاین برای مدیریت وظایف و برنامه‌ریزی روزانه.',
  array['React', 'Node.js', 'PWA', 'Tailwind CSS'],
  '{}', false, 6
),
(
  'customer-churn',
  'Customer Churn Analysis',
  'تحلیل ریزش مشتریان',
  'ai', 'Predictive ML', 'یادگیری ماشین پیش‌گویانه',
  'Machine learning model predicting customer attrition to guide retention strategies.',
  'مدل یادگیری ماشین برای تحلیل و پیش‌بینی ریزش مشتریان جهت بهبود استراتژی‌های حفظ مشتری.',
  array['Python', 'Scikit-Learn', 'Pandas', 'Matplotlib'],
  '{}', false, 7
),
(
  'house-price-prediction',
  'House Price Prediction',
  'پیش‌بینی قیمت مسکن',
  'ai', 'Regression ML', 'مدل‌سازی رگرسیون',
  'Regression modeling pipeline estimating property valuations from market features.',
  'پروژه رگرسیون برای تخمین دقیق قیمت املاک بر اساس ویژگی‌های خانه و داده‌های بازار.',
  array['Python', 'Scikit-Learn', 'Pandas', 'Seaborn'],
  '{}', false, 8
),
(
  'insurance-analytics',
  'Insurance Risk Analytics',
  'تحلیل ریسک بیمه',
  'ai', 'Predictive ML', 'علم داده و ML',
  'Statistical modeling on insurance datasets to predict premiums and risk factors.',
  'مدل‌سازی آماری روی داده‌های بیمه جهت پیش‌بینی حق‌بیمه و ارزیابی عوامل ریسک.',
  array['Python', 'Scikit-Learn', 'Numpy', 'Pandas'],
  '{}', false, 9
),
(
  'covid-modeling',
  'COVID-19 Trend Modeling',
  'مدل‌سازی روند کووید-۱۹',
  'ai', 'Data Science', 'تحلیل داده',
  'Time-series data analysis and predictive modeling of transmission trends.',
  'تحلیل داده‌های سری زمانی و مدل‌سازی پیش‌گویانه روند انتقال با الگوریتم‌های آماری.',
  array['Python', 'Jupyter', 'Pandas', 'Data Viz'],
  '{}', false, 10
)
on conflict (slug) do nothing;

-- 6. Skill Groups
insert into public.skill_groups (title_en, title_fa, icon_key, skills, sort_order) values
(
  'AI & NLP', 'هوش مصنوعی و NLP', 'brain',
  array['Generative AI', 'LLMs (Llama 3)', 'LangChain', 'Hugging Face', 'BERT', 'Conversational AI', 'Vector Search', 'Persian NLP'],
  1
),
(
  'Machine Learning & CV', 'یادگیری ماشین و بینایی ماشین', 'database',
  array['PyTorch', 'TensorFlow', 'Keras', 'Scikit-Learn', 'OpenCV', 'Computer Vision (CNN)', 'Predictive Modeling', 'Pandas & Numpy'],
  2
),
(
  'Backend & Infrastructure', 'بک‌اند و زیرساخت', 'server',
  array['Python', 'FastAPI', 'Node.js', 'Express', 'RESTful APIs', 'MySQL & PostgreSQL', 'Sequelize & SQLAlchemy', 'Redis', 'Cloudflare Workers', 'JWT Auth'],
  3
),
(
  'Frontend & UI/UX', 'فرانت‌اند و UI/UX', 'layout',
  array['React.js', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML5 / CSS3', 'Framer Motion', 'Progressive Web Apps (PWA)', 'Responsive UI Design'],
  4
);
