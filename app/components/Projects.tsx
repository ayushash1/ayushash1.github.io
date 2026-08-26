export default function Projects() {
  const projects = [
    {
      title: "AI Internship Recommendation",
      description: "Full-stack NLP system using Sentence-BERT (SBERT) and cosine similarity to rank internships based on student profiles. Deployed via microservice architecture.",
      tech: ["React", "FastAPI", "Hugging Face", "SBERT"],
      link: "#"
    },
    {
      title: "Credit Card Fraud Detection",
      description: "Developed a highly effective fraud detection model to enhance transaction security. Achieved a 99.8% accuracy rate, showcasing robust anomaly detection.",
      tech: ["Python", "scikit-learn", "Pandas", "ML"],
      link: "#"
    },
    {
      title: "AI PDF Highlight Extractor",
      description: "Engineered an AI-driven utility for extracting and compiling highlighted text from PDF documents, featuring a fully responsive UI built with advanced CSS media queries.",
      tech: ["AI Integration", "CSS3", "JavaScript"],
      link: "#"
    }
  ];

  return (
    <section className="py-20 px-8 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto z-10 relative">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-10 tracking-tight">
          Selected Projects.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full shadow-sm hover:shadow-lg"
            >
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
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
                      className="px-2 py-1 text-xs font-mono rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a 
                  href={project.link} 
                  className="inline-flex items-center text-sm font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  View Project <span className="ml-1 text-lg">↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}