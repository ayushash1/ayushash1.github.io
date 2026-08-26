'use client';
import NetworkBackground from './components/NetworkBackground';
import Navbar from './components/Navbar';

const featuredProjects = [
  {
    number: '01',
    title:  'AI Internship Recommendation',
    description:
      'Full-stack NLP system using Sentence-BERT (SBERT) and cosine similarity to rank internships based on student profiles. Deployed via microservice architecture.',
    tech: ['React', 'FastAPI', 'Hugging Face', 'SBERT'],
    link: '#',
  },
  {
    number: '02',
    title:  'Credit Card Fraud Detection',
    description:
      'Highly effective fraud detection model achieving a 99.8% accuracy rate. Showcases robust anomaly detection using ensemble methods and feature engineering.',
    tech: ['Python', 'scikit-learn', 'Pandas', 'ML'],
    link: '#',
  },
  {
    number: '03',
    title:  'AI PDF Highlight Extractor',
    description:
      'AI-driven utility for extracting and compiling highlighted text from PDF documents, featuring a fully responsive UI built with advanced CSS media queries.',
    tech: ['Python', 'CSS3', 'JavaScript', 'AI'],
    link: '#',
  },
];

const moreProjects = [
  {
    title: 'Satellite Crop Segmentation Pipeline',
    description: 'ResUNet model on multi-spectral temporal data achieving ~87% IoU for land-use and crop segmentation across agricultural zones.',
    tech: ['PyTorch', 'GeoPandas', 'ResUNet'],
    link: '#',
  },
  {
    title: 'Customer Churn Predictor',
    description: 'End-to-end classification pipeline predicting telecom customer churn with feature importance analysis and a Streamlit dashboard.',
    tech: ['Python', 'XGBoost', 'Streamlit'],
    link: '#',
  },
  {
    title: 'NLP Resume Parser',
    description: 'Automated resume parsing system using spaCy NER to extract structured data — skills, experience, education — from unstructured PDF resumes.',
    tech: ['spaCy', 'Python', 'FastAPI'],
    link: '#',
  },
];

const skillCategories = [
  {
    label: 'ML & Deep Learning',
    color: 'blue',
    iconPath: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
    skills: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'NumPy', 'Pandas', 'NLP'],
  },
  {
    label: 'Languages',
    color: 'violet',
    iconPath: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
    skills: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    label: 'Web & API',
    color: 'emerald',
    iconPath: 'M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z',
    skills: ['FastAPI', 'Node.js', 'Express.js', 'React.js', 'REST APIs', 'Tailwind'],
  },
  {
    label: 'Tools & Platforms',
    color: 'amber',
    iconPath: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
    skills: ['Hugging Face', 'Git', 'Postman', 'Vercel', 'Render', 'Power BI'],
  },
];

const colorMap: Record<string, { ring: string; bg: string; border: string; icon: string; hover: string }> = {
  blue:    { ring: 'hover:border-blue-500/50',    bg: 'bg-blue-50 dark:bg-blue-950/40',    border: 'border-blue-200 dark:border-blue-900',    icon: 'text-blue-500',    hover: '' },
  violet:  { ring: 'hover:border-violet-500/50',  bg: 'bg-violet-50 dark:bg-violet-950/40', border: 'border-violet-200 dark:border-violet-900', icon: 'text-violet-500',  hover: '' },
  emerald: { ring: 'hover:border-emerald-500/50', bg: 'bg-emerald-50 dark:bg-emerald-950/40', border: 'border-emerald-200 dark:border-emerald-900', icon: 'text-emerald-500', hover: '' },
  amber:   { ring: 'hover:border-amber-500/50',   bg: 'bg-amber-50 dark:bg-amber-950/40',   border: 'border-amber-200 dark:border-amber-900',   icon: 'text-amber-500',   hover: '' },
};

const certs = [
  // Completed
  { title: 'Oracle Cloud Infrastructure AI Foundations Associate', date: 'November 2025', status: 'completed' },
  { title: 'Python For Data Science – NPTEL',                      date: 'August 2025',   status: 'completed' },
  { title: 'IBM Data Science Professional Certificate',             date: 'December 2023', status: 'completed' },
  { title: 'Machine Learning with Python – IBM / Coursera',         date: 'October 2023',  status: 'completed' },
  { title: 'Data Analysis with Python – IBM / Coursera',           date: 'September 2023', status: 'completed' },
  { title: 'Data Visualization with Python – IBM / Coursera',      date: 'August 2023',   status: 'completed' },
  // In Progress
  { title: 'Deep Learning Specialization – deeplearning.ai',       date: 'In Progress',   status: 'enrolled'  },
  { title: 'AWS Cloud Practitioner Essentials',                     date: 'In Progress',   status: 'enrolled'  },
];

export default function Portfolio() {
  return (
    <div className="bg-gray-50 dark:bg-[#080b12] text-gray-900 dark:text-white transition-colors duration-300">
      <Navbar />

      {/* ─── HERO ──────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative flex flex-col items-center justify-center min-h-screen px-6 overflow-hidden"
      >
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        {/* Radial violet glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(120,80,220,0.12),transparent)]" />

        <NetworkBackground/>

        <div className="z-10 max-w-4xl w-full text-center space-y-7">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Available for opportunities
          </div>

          <p className="text-emerald-600 dark:text-emerald-400 font-mono tracking-widest uppercase text-sm">
            Ayush Ashtikar
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
            Engineering{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
              Deep Learning
            </span>{' '}
            Systems.
          </h1>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
            I build end-to-end ML systems — from raw satellite imagery to deployed inference APIs.
            Specializing in Computer Vision, NLP, and full-stack AI integration.
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <a
              href="#projects"
              className="px-7 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold rounded-xl hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200"
            >
              View Projects
            </a>
            <a
              href="/ayush-ashtikar-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 border border-gray-300 dark:border-gray-700 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 transition-all duration-200"
            >
              Download Resume ↗
            </a>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-400 text-[10px] font-mono animate-bounce">
          <span>scroll</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>


      {/* ─── EXPERIENCE ────────────────────────────────────────────────────── */}
      <section
        id="experience"
        className="relative min-h-screen flex items-center py-32 px-6 md:px-8 border-t border-gray-200 dark:border-gray-800/60"
      >
        <span className="hidden md:block absolute right-4 md:right-10 top-1/2 -translate-y-1/2 text-[22vw] font-black text-black/[0.04] dark:text-white/[0.03] select-none pointer-events-none leading-none">
          01
        </span>

        <div className="max-w-3xl mx-auto w-full z-10">
          <div className="mb-14">
            <p className="text-xs font-mono text-blue-500 tracking-widest uppercase mb-3">// where I&apos;ve worked</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Experience.</h2>
          </div>

          <div className="relative rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 backdrop-blur-sm p-8 md:p-10 group overflow-hidden hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500">
            {/* Permanent top gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-violet-600" />
            {/* Hover glow layer */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-violet-600/0 group-hover:from-blue-600/5 group-hover:to-violet-600/5 transition-all duration-500 pointer-events-none rounded-2xl" />

            {/* Header row */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold">Data Scientist Intern</h3>
                <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1 text-lg">Cropgen</p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-4 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                March 2026 – Present · Remote
              </div>
            </div>

            <ul className="space-y-4 text-gray-600 dark:text-gray-300 text-base leading-relaxed">
              {[
                <>Built an end-to-end deep learning pipeline for satellite-based crop analysis, covering data ingestion, preprocessing, training, and deployment.</>,
                <>Developed a <strong className="text-gray-900 dark:text-white font-semibold">ResUNet model</strong> on multi-spectral temporal data achieving <strong className="text-gray-900 dark:text-white font-semibold">~87% IoU</strong> for land-use/crop segmentation.</>,
                <>Created a scalable data processing pipeline for <code className="text-xs bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-blue-600 dark:text-blue-400">.nc</code> and <code className="text-xs bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-blue-600 dark:text-blue-400">.tif</code> satellite datasets, enabling efficient tiling, normalization, and pairing.</>,
                <>Deployed trained models on a cloud/VPS environment, enabling real-time inference on new satellite imagery.</>,
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-violet-500 mt-1.5 shrink-0 text-xs">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Tech strip */}
            <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-gray-100 dark:border-gray-800">
              {['PyTorch', 'Computer Vision', 'ResUNet', 'GeoPandas', 'FastAPI', 'Cloud/VPS'].map(t => (
                <span key={t} className="px-3 py-1 text-xs font-mono rounded-md bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ─── PROJECTS ──────────────────────────────────────────────────────── */}
      <section
        id="projects"
        className="relative min-h-screen flex items-center py-16 md:py-32 px-6 md:px-8 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800/60"
      >
        <span className="hidden md:block absolute right-4 md:right-10 top-1/2 -translate-y-1/2 text-[22vw] font-black text-black/[0.04] dark:text-white/[0.03] select-none pointer-events-none leading-none">
          02
        </span>

        <div className="max-w-6xl mx-auto w-full z-10">
          <div className="mb-14">
            <p className="text-xs font-mono text-blue-500 tracking-widest uppercase mb-3">// what I&apos;ve built</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Selected Projects.</h2>
          </div>

          {/* Featured 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((p, i) => (
              <div
                key={i}
                className="relative flex flex-col bg-gray-50 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-2xl p-7 group hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden"
              >
                {/* Top accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-start justify-between mb-5">
                  <span className="text-5xl font-black text-gray-100 dark:text-gray-800 font-mono select-none leading-none">
                    {p.number}
                  </span>
                  <a
                    href={p.link}
                    className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400/50 transition-all"
                    aria-label="View project"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>

                <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed flex-grow mb-6">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border border-gray-200 dark:border-gray-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* More Projects — compact row */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {moreProjects.map((p, i) => (
              <div
                key={i}
                className="flex flex-col bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-blue-500/40 transition-all duration-200 group"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-snug flex-1 pr-2">{p.title}</h3>
                  <a href={p.link} className="text-gray-400 hover:text-blue-500 transition-colors shrink-0" aria-label="View project">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed mb-4 flex-grow">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-gray-800 text-blue-500 dark:text-blue-400 border border-gray-200 dark:border-gray-700">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* GitHub CTA */}
          <div className="mt-10 flex justify-center">
            <a
              href="https://github.com/ayushash1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:border-gray-500 dark:hover:border-gray-500 hover:text-gray-900 dark:hover:text-white transition-all duration-200 group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              View all on GitHub
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-0.5 transition-transform">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>


      {/* ─── SKILLS ────────────────────────────────────────────────────────── */}
      <section
        id="skills"
        className="relative min-h-screen flex items-center py-16 md:py-32 px-6 md:px-8 border-t border-gray-200 dark:border-gray-800/60"
      >
        <span className="hidden md:block absolute right-4 md:right-10 top-1/2 -translate-y-1/2 text-[22vw] font-black text-black/[0.04] dark:text-white/[0.03] select-none pointer-events-none leading-none">
          03
        </span>

        <div className="max-w-6xl mx-auto w-full z-10">
          <div className="mb-14">
            <p className="text-xs font-mono text-blue-500 tracking-widest uppercase mb-3">// what I work with</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Technical Arsenal.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((cat) => {
              const c = colorMap[cat.color];
              return (
                <div
                  key={cat.label}
                  className={`bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 transition-all duration-300 group ${c.ring}`}
                >
                  <div className={`w-10 h-10 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={c.icon}>
                      <path d={cat.iconPath} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  <h3 className="text-sm font-bold mb-4 text-gray-900 dark:text-white">{cat.label}</h3>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map(s => (
                      <span key={s} className="px-2.5 py-1 text-xs rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ─── EDUCATION & CERTS ─────────────────────────────────────────────── */}
      <section
        id="education"
        className="relative min-h-screen flex items-center py-16 md:py-32 px-6 md:px-8 bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800/60"
      >
        <span className="hidden md:block absolute right-4 md:right-10 top-1/2 -translate-y-1/2 text-[22vw] font-black text-black/[0.04] dark:text-white/[0.03] select-none pointer-events-none leading-none">
          04
        </span>

        <div className="max-w-6xl mx-auto w-full z-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-24">

          {/* Education */}
          <div>
            <div className="mb-10">
              <p className="text-xs font-mono text-blue-500 tracking-widest uppercase mb-3">// where I studied</p>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Education.</h2>
            </div>

            <div className="relative pl-7 space-y-10">
              {/* Vertical timeline line */}
              <div className="absolute top-2 left-0 bottom-2 w-px bg-gradient-to-b from-blue-500 via-violet-500 to-violet-500/10" />

              <div className="relative">
                <div className="absolute -left-7 top-1.5 w-3.5 h-3.5 rounded-full bg-blue-600 border-2 border-white dark:border-gray-950 shadow-md shadow-blue-500/30" />
                <span className="text-xs font-mono text-gray-400 mb-1 block">2025 – 2027</span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Master of Computer Applications (MCA)</h3>
                <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mt-1">Savitribai Phule Pune University · IICMR</p>
              </div>

              <div className="relative">
                <div className="absolute -left-7 top-1.5 w-3.5 h-3.5 rounded-full bg-violet-600 border-2 border-white dark:border-gray-950 shadow-md shadow-violet-500/30" />
                <span className="text-xs font-mono text-gray-400 mb-1 block">2020 – 2023</span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">BSc Mathematics</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mt-1">Dr. Hari Singh Gour University</p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="mb-10">
              <p className="text-xs font-mono text-violet-500 tracking-widest uppercase mb-3">// credentials</p>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Certifications.</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certs.map((cert, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 p-4 rounded-xl border transition-all duration-200 ${
                    cert.status === 'enrolled'
                      ? 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60 hover:border-amber-400/60'
                      : 'bg-white dark:bg-gray-900/50 border-gray-200 dark:border-gray-800 hover:border-violet-500/30'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    cert.status === 'enrolled'
                      ? 'bg-amber-100 dark:bg-amber-900/40 border border-amber-300 dark:border-amber-700'
                      : 'bg-violet-50 dark:bg-violet-950/50 border border-violet-200 dark:border-violet-900'
                  }`}>
                    {cert.status === 'enrolled'
                      ? <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                      : <span className="text-violet-500 text-[10px] font-bold">✓</span>
                    }
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-900 dark:text-white font-medium text-xs leading-snug">{cert.title}</p>
                    <p className={`text-[10px] mt-1 font-mono ${
                      cert.status === 'enrolled' ? 'text-amber-600 dark:text-amber-400' : 'text-gray-400'
                    }`}>{cert.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ─── CONTACT ───────────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="relative min-h-screen flex flex-col items-center justify-center py-16 md:py-32 px-6 bg-white dark:bg-[#080b12] border-t border-gray-200 dark:border-gray-800/60 text-center"
      >
        {/* Radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgba(100,80,220,0.08),transparent)] pointer-events-none" />

        <div className="z-10 max-w-2xl w-full">
          <p className="text-xs font-mono text-blue-500 tracking-widest uppercase mb-5">// get in touch</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Let&apos;s{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
              Connect.
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-md mx-auto mb-10 leading-relaxed">
            Currently open for new opportunities. Whether you have a question or just want to say hi, I&apos;ll get back to you!
          </p>

          <a
            href="mailto:ayushashtikar95@gmail.com"
            className="inline-flex items-center gap-2 sm:gap-3 px-5 sm:px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold rounded-xl hover:opacity-90 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 text-sm sm:text-base"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span className="hidden sm:inline">ayushashtikar95@gmail.com</span>
            <span className="sm:hidden">Say Hello</span>
          </a>

          <p className="text-gray-400 dark:text-gray-600 text-sm mt-6 mb-8">or find me on</p>

          <div className="flex justify-center gap-4">
            <a
              href="https://github.com/ayushash1"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-400 dark:hover:border-gray-600 transition-all text-sm font-medium"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/ayush-ashtikar"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400/30 transition-all text-sm font-medium"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-16 font-mono">
            © {new Date().getFullYear()} Ayush Ashtikar · Designed &amp; Built with Next.js
          </p>
        </div>
      </section>
    </div>
  );
}