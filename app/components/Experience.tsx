export default function Experience() {
  return (
    <section className="py-20 px-8 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-3xl mx-auto z-10 relative">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-10 tracking-tight">
          Experience.
        </h2>
        
        {/* Cropgen Card */}
        <div className="relative border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 bg-gray-50 dark:bg-gray-950 group">
          
          {/* Subtle hover accent line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl"></div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Data Scientist Intern</h3>
              <p className="text-blue-600 dark:text-blue-400 font-semibold mt-1">Cropgen[cite: 1]</p>
            </div>
            <div className="text-sm font-mono text-gray-500 dark:text-gray-400 mt-3 md:mt-0 bg-gray-200 dark:bg-gray-800 px-3 py-1 rounded-full">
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
  );
}