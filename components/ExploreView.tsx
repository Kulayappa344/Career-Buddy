import React, { useState, useEffect } from 'react';
import { ArrowRight, BookOpen, ExternalLink, GraduationCap, PlayCircle, TrendingUp, ChevronLeft, Youtube, Globe, MapPin, Layers, School, FileText, CheckCircle2, Clock } from 'lucide-react';
import { EducationLevel, CareerOption, CareerDetail } from '../types';
import { fetchCareerOptions, fetchCareerDetails } from '../services/geminiService';

const ExploreView: React.FC = () => {
  const [level, setLevel] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState<CareerOption[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<CareerDetail | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const handleLevelSelect = async (selectedLevel: string) => {
    setLevel(selectedLevel);
    setLoading(true);
    setOptions([]);
    setSelectedCareer(null);
    try {
      const data = await fetchCareerOptions(selectedLevel);
      setOptions(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCareerSelect = async (careerTitle: string) => {
    setDetailsLoading(true);
    try {
      const details = await fetchCareerDetails(careerTitle);
      setSelectedCareer(details);
    } catch (e) {
      console.error(e);
    } finally {
      setDetailsLoading(false);
    }
  };

  const resetSelection = () => {
    setSelectedCareer(null);
  };
  
  const resetAll = () => {
    setLevel(null);
    setOptions([]);
    setSelectedCareer(null);
  }

  // View: Career Details
  if (selectedCareer) {
    return (
      <div className="animate-fade-in min-h-screen bg-gray-50 pb-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-12 px-4 sm:px-6 lg:px-8 shadow-lg">
          <div className="max-w-4xl mx-auto">
            <button 
              onClick={resetSelection}
              className="flex items-center text-indigo-100 hover:text-white mb-6 transition"
            >
              <ChevronLeft className="w-5 h-5 mr-1" /> Back to Options
            </button>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">{selectedCareer.title}</h1>
            <p className="text-indigo-100 text-lg max-w-2xl">{selectedCareer.description}</p>
            
            <div className="mt-6 flex flex-wrap gap-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium">
                <TrendingUp className="w-4 h-4 mr-2" /> {selectedCareer.futureScope}
              </span>
               <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium">
                <span className="mr-2">💰</span> {selectedCareer.salaryRange}
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Left Column: Roadmap & Subjects */}
            <div className="md:col-span-2 space-y-8">
              
              {/* How to Enter: Admission Process */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <FileText className="w-6 h-6 text-indigo-600 mr-2" />
                  How to Enter: Admission & Selection
                </h2>

                {/* Steps */}
                <div className="mb-8">
                   <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Step-by-Step Process</h3>
                   <div className="space-y-4">
                      {selectedCareer.admissionProcess?.steps && selectedCareer.admissionProcess.steps.length > 0 ? (
                        selectedCareer.admissionProcess.steps.map((step, idx) => (
                           <div key={idx} className="flex items-start">
                              <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                              <p className="text-gray-700">{step}</p>
                           </div>
                        ))
                      ) : (
                        <p className="text-gray-500 italic">Standard admission process applies.</p>
                      )}
                   </div>
                </div>

                {/* Exams */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Entrance / Job Exams</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCareer.admissionProcess?.exams && selectedCareer.admissionProcess.exams.length > 0 ? (
                          selectedCareer.admissionProcess.exams.map((exam, i) => (
                            <span key={i} className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-100 rounded-lg text-sm font-medium">
                              {exam}
                            </span>
                          ))
                      ) : (
                        <p className="text-gray-500 italic text-sm">No specific exams listed.</p>
                      )}
                    </div>
                  </div>

                  <div>
                     <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Top Institutes / Resources</h3>
                     <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                        {selectedCareer.topCollegesOrInstitutes && selectedCareer.topCollegesOrInstitutes.length > 0 ? (
                           selectedCareer.topCollegesOrInstitutes.slice(0, 4).map((college, i) => (
                             <li key={i}>{college}</li>
                           ))
                        ) : (
                           <li className="italic text-gray-500">Various universities available</li>
                        )}
                     </ul>
                  </div>
                </div>

              </div>
              
              {/* Educational Paths & Branches - RICH DETAILS */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <School className="w-5 h-5 text-indigo-600 mr-2" />
                  Eligibility, Degrees & Courses
                </h2>
                
                <div className="mb-8">
                   <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Required Degrees / Courses</h3>
                   <div className="space-y-4">
                     {selectedCareer.educationalPaths && selectedCareer.educationalPaths.length > 0 ? (
                        selectedCareer.educationalPaths.map((path, i) => (
                           <div key={i} className="p-4 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100/50 transition duration-200">
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-blue-900 text-lg">{path.name}</h4>
                                <span className="flex items-center text-xs font-semibold bg-white text-blue-600 px-2 py-1 rounded-full border border-blue-200">
                                   <Clock className="w-3 h-3 mr-1" /> {path.duration}
                                </span>
                              </div>
                              <p className="text-sm text-blue-800 leading-relaxed mb-3">{path.description}</p>
                              
                              {/* Curriculum / Key Topics */}
                              {path.curriculum && path.curriculum.length > 0 && (
                                <div className="mt-3 pt-3 border-t border-blue-200/50">
                                  <h5 className="text-[10px] font-bold text-blue-900 uppercase tracking-wider mb-2">Curriculum Focus:</h5>
                                  <div className="flex flex-wrap gap-1.5">
                                    {path.curriculum.map((topic, tIdx) => (
                                      <span key={tIdx} className="text-[10px] font-medium px-2 py-1 bg-white rounded border border-blue-200 text-blue-700">
                                        {topic}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                           </div>
                        ))
                     ) : (
                        <p className="text-gray-500">Various paths available.</p>
                     )}
                   </div>
                </div>

                <div>
                   <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Available Branches / Specializations</h3>
                   <div className="grid md:grid-cols-2 gap-4">
                       {selectedCareer.specializations && selectedCareer.specializations.length > 0 ? (
                          selectedCareer.specializations.map((spec, i) => (
                            <div key={i} className="p-4 bg-gray-50 border border-gray-100 rounded-xl hover:border-indigo-300 hover:shadow-sm transition">
                               <h4 className="font-bold text-gray-900 mb-2">{spec.name}</h4>
                               <p className="text-sm text-gray-600">{spec.description}</p>
                            </div>
                          ))
                       ) : (
                         <p className="text-gray-500 italic text-sm">General stream</p>
                       )}
                   </div>
                </div>
              </div>

              {/* Roadmap */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <MapPin className="w-6 h-6 text-indigo-600 mr-2" />
                  Career Roadmap
                </h2>
                <div className="relative border-l-2 border-indigo-100 ml-3 space-y-8">
                  {selectedCareer.roadmap.map((step, idx) => (
                    <div key={idx} className="relative pl-8">
                      <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-indigo-600 ring-4 ring-white" />
                      <h3 className="text-lg font-semibold text-gray-900">Step {idx + 1}</h3>
                      <p className="text-gray-600 mt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subjects & Skills */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                 <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <BookOpen className="w-6 h-6 text-indigo-600 mr-2" />
                  What You Will Learn
                </h2>
                
                <div className="space-y-6 mb-8">
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2">Key Subjects</h3>
                  <div className="grid gap-4">
                    {selectedCareer.subjects.map((sub, i) => (
                      <div key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-indigo-200 transition">
                         <h4 className="font-semibold text-gray-900 mb-1">{sub.name}</h4>
                         <p className="text-sm text-gray-600">{sub.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                   <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2 mb-4">Required Skills</h3>
                   <div className="flex flex-wrap gap-2">
                      {selectedCareer.skills.map((skill, i) => (
                        <span key={i} className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium">
                          {skill}
                        </span>
                      ))}
                   </div>
                </div>
              </div>
            </div>

            {/* Right Column: Resources */}
            <div className="md:col-span-1 space-y-8">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Top Resources</h2>
                <div className="space-y-4">
                  {selectedCareer.resources.map((res, i) => (
                    <a 
                      key={i} 
                      href={res.url || `https://www.google.com/search?q=${encodeURIComponent(res.title + ' ' + selectedCareer.title)}`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block group p-4 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-xs font-semibold text-indigo-600 mb-1 uppercase">{res.type} • {res.source}</p>
                          <h4 className="font-medium text-gray-900 group-hover:text-indigo-700 leading-tight">
                            {res.title}
                          </h4>
                        </div>
                        {res.type === 'video' ? (
                          <Youtube className="w-5 h-5 text-red-500 flex-shrink-0 ml-2" />
                        ) : (
                          <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 flex-shrink-0 ml-2" />
                        )}
                      </div>
                    </a>
                  ))}
                  {selectedCareer.resources.length === 0 && (
                    <p className="text-gray-500 text-sm italic">Resources are being curated. Check back later.</p>
                  )}
                </div>
                
                {/* Quick Google Search Link */}
                 <div className="mt-6 pt-6 border-t border-gray-100">
                    <a 
                      href={`https://www.google.com/search?q=how+to+become+${encodeURIComponent(selectedCareer.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition"
                    >
                      <Globe className="w-4 h-4 mr-2" /> Search More on Google
                    </a>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // View: Selecting Career Options
  if (level) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        <button 
          onClick={resetAll}
          className="mb-8 flex items-center text-gray-500 hover:text-indigo-600 transition"
        >
          <ChevronLeft className="w-5 h-5 mr-1" /> Change Education Level
        </button>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Paths after <span className="text-indigo-600">{level}</span>
          </h2>
          <p className="text-gray-600">
            Based on current market trends and your education level, here are the top recommended paths for you.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[1,2,3,4,5,6].map(i => (
               <div key={i} className="h-64 bg-gray-100 rounded-2xl animate-pulse"></div>
             ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {options.map((option) => (
              <div 
                key={option.id}
                onClick={() => handleCareerSelect(option.title)}
                className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-indigo-100 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      option.category === 'Sustainability' ? 'bg-green-100 text-green-800' : 
                      option.category === 'Government' ? 'bg-orange-100 text-orange-800' : 
                      'bg-indigo-50 text-indigo-700'
                    }`}>
                      {option.category}
                    </span>
                    <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      <TrendingUp className="w-3 h-3 mr-1" /> {option.popularity}% demand
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {option.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {option.description}
                  </p>
                  
                  {/* Display Relevant Degrees on the Card */}
                  {option.relevantDegrees && option.relevantDegrees.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {option.relevantDegrees.map((deg, i) => (
                        <span key={i} className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600">
                          {deg}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="bg-gray-50 px-8 py-4 flex items-center justify-between group-hover:bg-indigo-50/30 transition-colors">
                  <span className="text-sm font-medium text-gray-500 group-hover:text-indigo-600">View Roadmap</span>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transform group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
        )}
        
        {detailsLoading && (
           <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
             <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
             <p className="text-indigo-900 font-medium animate-pulse">Designing your future roadmap...</p>
           </div>
        )}
      </div>
    );
  }

  // View: Initial Selection (Select Level)
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
       <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
            Where do you stand currently?
          </h2>
          <p className="text-xl text-gray-600">
            Select your current education level to unlock tailored career paths, detailed roadmaps, and curated learning resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {Object.values(EducationLevel).map((lvl) => (
            <button
              key={lvl}
              onClick={() => handleLevelSelect(lvl)}
              className="relative group p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
            >
              <div className="absolute top-6 right-6 p-3 bg-indigo-50 rounded-xl group-hover:bg-indigo-600 transition-colors duration-300">
                <GraduationCap className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-2 group-hover:text-indigo-600 transition-colors">{lvl}</h3>
              <p className="text-sm text-gray-500">Explore options available after completing this milestone.</p>
            </button>
          ))}
        </div>
    </div>
  );
};

export default ExploreView;