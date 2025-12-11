import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ViewState } from '../types';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-8 animate-fade-in-up">
          <Sparkles className="w-4 h-4 mr-2" />
          AI-Powered Career Guidance
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-8 leading-tight animate-fade-in-up delay-100">
          Design Your Future <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            With Confidence
          </span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 mb-10 animate-fade-in-up delay-200">
          Career Buddy helps you discover the perfect career path based on your education. Get personalized roadmaps, resources, and expert insights instantly.
        </p>

        <div className="flex justify-center gap-4 animate-fade-in-up delay-300">
          <button 
            onClick={onStart}
            className="px-8 py-4 bg-indigo-600 text-white rounded-full font-bold text-lg shadow-lg hover:bg-indigo-700 hover:shadow-xl transition-all flex items-center"
          >
            Find My Path <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>

        {/* Features Grid Mockup */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left animate-fade-in-up delay-500">
           <div className="p-6 bg-white/60 backdrop-blur-lg rounded-2xl border border-white/50 shadow-sm">
             <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600 font-bold">1</div>
             <h3 className="font-bold text-lg mb-2">Select Level</h3>
             <p className="text-gray-600 text-sm">Choose your current education status to see what doors are open for you.</p>
           </div>
           <div className="p-6 bg-white/60 backdrop-blur-lg rounded-2xl border border-white/50 shadow-sm">
             <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4 text-purple-600 font-bold">2</div>
             <h3 className="font-bold text-lg mb-2">AI Analysis</h3>
             <p className="text-gray-600 text-sm">Our AI scans the latest market trends to suggest the best paths for you.</p>
           </div>
           <div className="p-6 bg-white/60 backdrop-blur-lg rounded-2xl border border-white/50 shadow-sm">
             <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center mb-4 text-pink-600 font-bold">3</div>
             <h3 className="font-bold text-lg mb-2">Get Resources</h3>
             <p className="text-gray-600 text-sm">Access curated YouTube playlists, courses, and articles to start learning.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
