import React, { useState, useEffect } from 'react';
import { Plus, CheckCircle, Clock, Link as LinkIcon, AlertCircle, Trash2 } from 'lucide-react';
import { ResourceRequest } from '../types';

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'submit' | 'history'>('submit');
  // Initialize with some default data if localStorage is empty
  const [requests, setRequests] = useState<ResourceRequest[]>(() => {
    const saved = localStorage.getItem('careerBuddy_requests');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { id: '1', title: 'React JS Full Course', url: 'https://youtube.com/example', status: 'approved' },
      { id: '2', title: 'Advanced Data Science PDF', url: 'https://university.edu/doc.pdf', status: 'pending' },
    ];
  });
  
  const [formData, setFormData] = useState({ title: '', url: '', type: 'video' });
  const [showSuccess, setShowSuccess] = useState(false);

  // Persist to localStorage whenever requests change
  useEffect(() => {
    localStorage.setItem('careerBuddy_requests', JSON.stringify(requests));
  }, [requests]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRequest: ResourceRequest = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        url: formData.url,
        status: 'pending'
    };
    setRequests([newRequest, ...requests]);
    setFormData({ title: '', url: '', type: 'video' });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const deleteRequest = (id: string) => {
    setRequests(requests.filter(req => req.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Contributor Hub</h2>
        <p className="text-gray-600 mt-2">
          Help us improve the library. Submit high-quality resources to be reviewed by admins.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Menu/Stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-4 mb-6">
               <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                 <span className="text-2xl font-bold text-gray-500">JS</span>
               </div>
               <div>
                 <h3 className="font-bold text-gray-900">John Smith</h3>
                 <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-1 rounded-full">Top Contributor</span>
               </div>
            </div>
            
            <div className="space-y-2">
                <button 
                  onClick={() => setActiveTab('submit')}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${activeTab === 'submit' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                    Submit Resource
                </button>
                <button 
                  onClick={() => setActiveTab('history')}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${activeTab === 'history' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                    Submission History
                </button>
            </div>
          </div>
          
           <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">Pro Tip</h3>
              <p className="text-indigo-100 text-sm">
                  We prioritize resources from accredited universities and official documentation. Avoid generic blog posts.
              </p>
           </div>
        </div>

        {/* Right: Content */}
        <div className="lg:col-span-2">
           {activeTab === 'submit' ? (
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
               <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                 <Plus className="w-5 h-5 mr-2" /> Add New Resource
               </h3>
               
               {showSuccess && (
                 <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center animate-fade-in">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Resource submitted successfully! Pending review.
                 </div>
               )}

               <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Resource Title</label>
                   <input 
                     required
                     type="text" 
                     value={formData.title}
                     onChange={e => setFormData({...formData, title: e.target.value})}
                     className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                     placeholder="e.g. Introduction to Psychology - Yale"
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Link URL</label>
                   <div className="relative">
                     <LinkIcon className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                     <input 
                        required
                        type="url" 
                        value={formData.url}
                        onChange={e => setFormData({...formData, url: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                        placeholder="https://..."
                     />
                   </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                        <select 
                            value={formData.type}
                            onChange={e => setFormData({...formData, type: e.target.value})}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                            <option value="video">Video/Playlist</option>
                            <option value="course">Full Course</option>
                            <option value="article">Article/Guide</option>
                        </select>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                         <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none">
                            <option>Science</option>
                            <option>Arts</option>
                            <option>Commerce</option>
                            <option>Vocational</option>
                        </select>
                    </div>
                 </div>

                 <div className="pt-4">
                   <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition shadow-md transform active:scale-95">
                     Submit for Review
                   </button>
                 </div>
               </form>
             </div>
           ) : (
             <div className="space-y-4">
                {requests.length === 0 ? (
                  <div className="text-center py-10 bg-white rounded-xl border border-gray-100">
                    <p className="text-gray-500">No submissions yet.</p>
                  </div>
                ) : (
                  requests.map(req => (
                      <div key={req.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                          <div className="flex-1 min-w-0 mr-4">
                              <h4 className="font-bold text-gray-900 truncate">{req.title}</h4>
                              <p className="text-sm text-gray-500 truncate">{req.url}</p>
                          </div>
                          <div className="flex items-center space-x-3">
                              {req.status === 'approved' && (
                                  <span className="flex items-center text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full whitespace-nowrap">
                                      <CheckCircle className="w-4 h-4 mr-1" /> Approved
                                  </span>
                              )}
                              {req.status === 'pending' && (
                                  <span className="flex items-center text-sm font-medium text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full whitespace-nowrap">
                                      <Clock className="w-4 h-4 mr-1" /> Pending
                                  </span>
                              )}
                              {req.status === 'rejected' && (
                                  <span className="flex items-center text-sm font-medium text-red-600 bg-red-50 px-3 py-1 rounded-full whitespace-nowrap">
                                      <AlertCircle className="w-4 h-4 mr-1" /> Rejected
                                  </span>
                              )}
                              <button 
                                onClick={() => deleteRequest(req.id)}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                          </div>
                      </div>
                  ))
                )}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;