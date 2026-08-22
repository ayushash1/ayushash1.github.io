export default function ComingSoon() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-950 text-gray-100 p-4 overflow-hidden relative">
      {/* Background Grid - creates the 'Data & Nodes' spatial feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="z-10 text-center space-y-6">
        
        {/* Pulsing Status Node */}
        <div className="flex items-center justify-center space-x-3 mb-8">
          <span className="relative flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-400 font-mono text-sm uppercase tracking-widest">
            System Offline for Upgrades
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">
          Ayush Ashtikar
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 font-light">
          Machine Learning Developer
        </p>

        {/* Animated Terminal Element */}
        <div className="mt-12 bg-gray-900 border border-gray-800 rounded-lg p-5 font-mono text-sm text-left max-w-md mx-auto shadow-2xl opacity-90">
          <div className="flex space-x-2 mb-4">
            <div className="h-3 w-3 rounded-full bg-red-500"></div>
            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
            <div className="h-3 w-3 rounded-full bg-green-500"></div>
          </div>
          <p className="text-gray-500">~ $ run pipeline_rebuild.sh</p>
          <p className="text-emerald-400 mt-2">&gt; Parsing satellite datasets (.nc, .tif)...</p>
          <p className="text-emerald-400 mt-1">&gt; Calibrating ResUNet segmentation models...</p>
          <p className="text-emerald-400 mt-1 animate-pulse">&gt; Compiling new frontend architecture...</p>
          <p className="text-gray-500 mt-3 flex items-center">
            Status: Rendering <span className="ml-2 animate-bounce">_</span>
          </p>
        </div>

      </div>
    </main>
  );
}