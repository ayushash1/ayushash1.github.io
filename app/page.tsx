'use client';
import { useTheme } from 'next-themes';
import { useState, useEffect } from 'react';

export default function Hero() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 relative flex flex-col items-center justify-center p-8">
      {/* Abstract Tensor Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      <button 
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="absolute top-6 right-6 px-4 py-2 text-sm font-mono border rounded-md border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-800 z-20 transition-all"
      >
        {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
      </button>

      <div className="z-10 max-w-3xl text-center space-y-6">
        <h2 className="text-emerald-600 dark:text-emerald-400 font-mono tracking-widest uppercase text-sm">
          Ayush Ashtikar
        </h2>
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">Deep Learning</span> Systems.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-light max-w-2xl mx-auto">
          Designing and deploying end-to-end Machine Learning architectures. Specializing in robust Computer Vision models and full-stack integration.
        </p>
        
        <div className="flex space-x-4 justify-center mt-8">
          <button className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium rounded-lg hover:opacity-90 transition">
            View Projects
          </button>
          <a 
            href="/Ayush Ashtikar Analyst Resume (1).pdf" 
            target="_blank" 
            className="px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transition"
          >
            Download Resume
          </a>
        </div>
      </div>
    </main>
  );
}