'use client';
import { useTheme } from 'next-themes';
import { useState, useEffect } from 'react';

export default function Portfolio() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const projects = [
    {
      title: "AI Internship Recommendation",
      description: "Full-stack NLP system using Sentence-BERT (SBERT) and cosine similarity to rank internships based on student profiles. Deployed via microservice architecture.[cite: 1]",
      tech: ["React", "FastAPI", "Hugging Face", "SBERT"],
      link: "#"
    },
    {
      title: "Credit Card Fraud Detection",
      description: "Developed a highly effective fraud detection model to enhance transaction security. Achieved a 99.8% accuracy rate, showcasing robust anomaly detection.[cite: 1]",
      tech: ["Python", "scikit-learn", "Pandas", "ML"],
      link: "#"
    },
    {
      title: "AI PDF Highlight Extractor",
      description: "Engineered an AI-driven utility for extracting and compiling highlighted text from PDF documents, featuring a fully responsive UI built with advanced CSS media queries.",
      tech: ["AI", "CSS3", "JavaScript"],
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      

      {/* --- THEME TOGGLE BUTTON --- */}
      {mounted && (
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="fixed top-6 right-6 p-3 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-all z-50 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            // Sun Icon
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
          ) : (
            // Moon Icon
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          )}
        </button>
      )}


      {/* --- HERO SECTION --- */}
      <section className="relative flex flex-col items-center justify-center min-h-screen p-8 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <div className="z-10 max-w-3xl text-center space-y-6">
          <h2 className="text-emerald-600 dark:text-emerald-400 font-mono tracking-widest uppercase text-sm">
            Ayush Ashtikar[cite: 1]
          </h2>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">Deep Learning</span> Systems.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-light max-w-2xl mx-auto">
            Designing and deploying end-to-end Machine Learning architectures. Specializing in robust Computer Vision models and full-stack integration.
          </p>
          
          <div className="flex space-x-4 justify-center mt-8">
            <a href="#projects" className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium rounded-lg hover:opacity-90 transition">
              View Projects
            </a>
            <a 
              href="/Ayush Ashtikar Analyst Resume (1).pdf" 
              target="_blank" 
              className="px-6 py-3 border border-gray-300 dark:border-gray-700 font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transition"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>


      {/* --- EXPERIENCE SECTION --- */}
      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto z-10 relative">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 tracking-tight">
            Experience.
          </h2>
          
          <div className="relative border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-950 group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl"></div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h3 className="text-2xl font-bold">Data Scientist Intern[cite: 1]</h3>
                <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">Cropgen[cite: 1]</p>
              </div>
              <div className="text-sm font-mono text-gray-500 dark:text-gray-400 mt-3 md:mt-0 bg-gray-100 dark:bg-gray-900 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800">
                March 2026 - Present | Remote[cite: 1]
              </div>
            </div>
            
            <ul className="space-y-3 text-gray-600 dark:text-gray-300 text-base leading-relaxed">
              <li className="flex items-start">
                <span className="text-violet-500 mr-2 mt-1">▹</span>
                Built an end-to-end deep learning pipeline for satellite-based crop analysis, covering data ingestion, preprocessing, training, and deployment.[cite: 1]
              </li>
              <li className="flex items-start">
                <span className="text-violet-500 mr-2 mt-1">▹</span>
                Developed a ResUNet model on multi-spectral temporal data achieving ~87% IoU for land-use/crop segmentation.[cite: 1]
              </li>
              <li className="flex items-start">
                <span className="text-violet-500 mr-2 mt-1">▹</span>
                Created a scalable data processing pipeline for .nc and .tif satellite datasets, enabling efficient tiling, normalization, and pairing.[cite: 1]
              </li>
              <li className="flex items-start">
                <span className="text-violet-500 mr-2 mt-1">▹</span>
                Deployed trained models on a cloud/VPS environment, enabling inference on new satellite imagery.[cite: 1]
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="py-20 px-8 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-900">
        <div className="max-w-6xl mx-auto z-10 relative">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 tracking-tight">
            Selected Projects.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full hover:border-blue-500/50 dark:hover:border-blue-500/50"
              >
                <div className="flex-grow">
                  <h3 className="text-xl font-bold mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
                
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, idx) => (
                      <span 
                        key={idx} 
                        className="px-2 py-1 text-xs font-mono rounded bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 border border-gray-200 dark:border-gray-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <a 
                    href={project.link} 
                    className="inline-flex items-center text-sm font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    View Project <span className="ml-1 text-lg">↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto z-10 relative">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 tracking-tight text-gray-900 dark:text-white">
            Technical Arsenal.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* ML & DL */}
            <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white flex items-center">
                <span className="text-blue-500 mr-2">✦</span> ML & DL
              </h3>
              <div className="flex flex-wrap gap-2">
                {["PyTorch", "TensorFlow", "Keras", "scikit-learn", "NumPy", "Pandas", "NLP"].map((skill) => (
                  <span key={skill} className="px-3 py-1 text-sm rounded-md bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white flex items-center">
                <span className="text-blue-500 mr-2">✦</span> Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Python", "Java", "JavaScript", "SQL"].map((skill) => (
                  <span key={skill} className="px-3 py-1 text-sm rounded-md bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Web Integration */}
            <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white flex items-center">
                <span className="text-blue-500 mr-2">✦</span> Web & API
              </h3>
              <div className="flex flex-wrap gap-2">
                {["FastAPI", "Node.js", "Express.js", "React.js", "REST APIs", "Tailwind"].map((skill) => (
                  <span key={skill} className="px-3 py-1 text-sm rounded-md bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools & Platform */}
            <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white flex items-center">
                <span className="text-blue-500 mr-2">✦</span> Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Hugging Face", "Git", "Postman", "Vercel", "Render", "Power BI"].map((skill) => (
                  <span key={skill} className="px-3 py-1 text-sm rounded-md bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- EDUCATION & CERTIFICATIONS --- */}
      <section className="py-20 px-8 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto z-10 relative grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Education */}
          <div>
            <h2 className="text-2xl font-extrabold mb-6 tracking-tight text-gray-900 dark:text-white">
              Education.
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Master of Computer Applications (MCA)</h3>
                <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">Savitribai Phule Pune University | IICMR</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">2025 - 2027</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">BSc Mathematics</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Dr. Hari Singh Gour University</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">2020 - 2023</p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-2xl font-extrabold mb-6 tracking-tight text-gray-900 dark:text-white">
              Certifications.
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-violet-500 mr-3">✓</span>
                <div>
                  <p className="text-gray-900 dark:text-white font-medium">Oracle Cloud Infrastructure AI Foundations Associate</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">November 2025</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-violet-500 mr-3">✓</span>
                <div>
                  <p className="text-gray-900 dark:text-white font-medium">Python For Data Science - NPTEL</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">August 2025</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-violet-500 mr-3">✓</span>
                <div>
                  <p className="text-gray-900 dark:text-white font-medium">IBM Data Science Professional Certificate</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">December 2023</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </section>

    </div>
  );
}