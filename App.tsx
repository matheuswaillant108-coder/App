
import React, { useState, useEffect } from 'react';
import { ClothingItem, UserProfile, Recommendation, Feedback } from './types';
import { analyzeClothingImage, generateOutfitRecommendation } from './services/geminiService';

// Components
import ClosetTab from './components/ClosetTab';
import RecommendationTab from './components/RecommendationTab';
import ProfileTab from './components/ProfileTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'closet' | 'daily'>('profile');
  const [view, setView] = useState<'main' | 'settings' | 'support'>('main');
  
  const [closet, setCloset] = useState<ClothingItem[]>([]);
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('profile');
    return saved ? JSON.parse(saved) : { name: '', age: 25, gender: '', profileImageUrl: '', theme: 'light', language: 'Português' };
  });
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const savedCloset = localStorage.getItem('closet');
    if (savedCloset) setCloset(JSON.parse(savedCloset));
    
    const savedFeedbacks = localStorage.getItem('feedbacks');
    if (savedFeedbacks) setFeedbacks(JSON.parse(savedFeedbacks));
    
    // Initial tab logic
    if (profile.name && savedCloset && JSON.parse(savedCloset).length > 0) {
      setActiveTab('daily');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('closet', JSON.stringify(closet));
  }, [closet]);

  useEffect(() => {
    localStorage.setItem('profile', JSON.stringify(profile));
    if (profile.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  const handleUploadImages = async (files: FileList) => {
    setIsProcessing(true);
    const newItems: ClothingItem[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      
      const filePromise = new Promise<string>((resolve) => {
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });

      const dataUrl = await filePromise;
      const base64 = dataUrl.split(',')[1];
      
      try {
        const analysis = await analyzeClothingImage(base64);
        newItems.push({
          id: Math.random().toString(36).substr(2, 9),
          imageUrl: dataUrl,
          category: analysis.category,
          name: analysis.name
        });
      } catch (err) {
        console.error("Erro ao processar imagem", err);
      }
    }
    
    setCloset(prev => [...prev, ...newItems]);
    setIsProcessing(false);
  };

  const handleRating = (recommendationId: string, rating: number) => {
    setFeedbacks(prev => [...prev, { recommendationId, rating, timestamp: Date.now() }]);
  };

  const handleProfileSave = (newProfile: UserProfile) => {
    setProfile(newProfile);
    if (closet.length === 0) {
      setActiveTab('closet');
    } else {
      setActiveTab('daily');
    }
    setView('main');
  };

  return (
    <div className={`flex flex-col min-h-screen transition-colors duration-300 ${profile.theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Header */}
      <header className={`px-6 py-4 shadow-sm flex items-center justify-between sticky top-0 z-50 ${profile.theme === 'dark' ? 'bg-slate-900 border-b border-slate-800' : 'bg-white'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center">
            {/* Improved SVG to match the provided image exactly */}
            <svg viewBox="0 0 512 512" className="w-full h-full">
              <rect x="128" y="224" width="256" height="224" fill="#00BFEF" />
              <path d="M128 224L64 256v128l64-32V224z" fill="#A7EFFF" />
              <path d="M384 224l64 32v128l-64-32V224z" fill="#A7EFFF" />
              <path d="M256 128V152l-148 56c-11 4.2-18 14.8-18 26.6V448c0 17.7 14.3 32 32 32h256c17.7 0 32-14.3 32-32V234.6c0-11.8-7-22.4-18-26.6l-148-56V128c13.9-3.5 24-15.9 24-30.7 0-35.3-28.7-64-64-64s-64 28.7-64 64c0 14.8 10.1 27.2 24 30.7V128zM256 64c17.7 0 32 14.3 32 32s-14.3 32-32 32-32-14.3-32-32 14.3-32 32-32z" fill="#1D4696" />
              <circle cx="256" cy="224" r="48" fill="white" className="dark:fill-slate-900" style={{ opacity: 0.1 }} />
              <path d="M256 208c-35.3 0-64 28.7-64 64h128c0-35.3-28.7-64-64-64z" fill="#1D4696" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-[#1D4696] tracking-tight">Vesti</h1>
        </div>
        {isProcessing && (
          <div className="flex items-center gap-2 text-sm text-[#00BFEF] animate-pulse">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <span>Lendo armário...</span>
          </div>
        )}
      </header>

      {/* Content Area */}
      <main className="flex-1 pb-24 overflow-y-auto">
        <div className="max-w-2xl mx-auto p-4 md:p-6">
          {activeTab === 'profile' && (
            <ProfileTab 
              profile={profile} 
              onSave={handleProfileSave}
              view={view}
              setView={setView}
            />
          )}
          {activeTab === 'closet' && (
            <ClosetTab 
              closet={closet} 
              onUpload={handleUploadImages} 
              onDelete={(id) => setCloset(prev => prev.filter(i => i.id !== id))}
              onFinish={() => setActiveTab('daily')}
              theme={profile.theme}
            />
          )}
          {activeTab === 'daily' && (
            <RecommendationTab 
              profile={profile} 
              closet={closet} 
              feedbacks={feedbacks}
              onRate={handleRating}
              onNavigateToCloset={() => setActiveTab('closet')}
            />
          )}
        </div>
      </main>

      {/* Navigation Bar - 1-Perfil, 2-Armário, 3-Sugestão */}
      <nav className={`fixed bottom-0 left-0 right-0 border-t px-6 py-3 flex justify-around items-center z-50 ${profile.theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <button 
          onClick={() => { setActiveTab('profile'); setView('main'); }}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'profile' ? 'text-[#1D4696] scale-110' : 'text-slate-400 opacity-60'}`}
        >
          <i className="fa-solid fa-user text-xl"></i>
          <span className="text-[10px] font-bold">Perfil</span>
        </button>
        <button 
          onClick={() => setActiveTab('closet')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'closet' ? 'text-[#1D4696] scale-110' : 'text-slate-400 opacity-60'}`}
        >
          <i className="fa-solid fa-boxes-stacked text-xl"></i>
          <span className="text-[10px] font-bold">Armário</span>
        </button>
        <button 
          onClick={() => setActiveTab('daily')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'daily' ? 'text-[#1D4696] scale-110' : 'text-slate-400 opacity-60'}`}
        >
          <i className="fa-solid fa-wand-magic-sparkles text-xl"></i>
          <span className="text-[10px] font-bold">Sugestão</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
