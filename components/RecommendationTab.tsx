
import React, { useState } from 'react';
import { ClothingItem, UserProfile, Recommendation, Feedback } from '../types';
import { generateOutfitRecommendation } from '../services/geminiService';

interface RecommendationTabProps {
  profile: UserProfile;
  closet: ClothingItem[];
  feedbacks: Feedback[];
  onRate: (recId: string, rating: number) => void;
  onNavigateToCloset: () => void;
}

const RecommendationTab: React.FC<RecommendationTabProps> = ({ profile, closet, feedbacks, onRate, onNavigateToCloset }) => {
  const [step, setStep] = useState<'intro' | 'destination' | 'mood' | 'loading' | 'result'>('intro');
  const [context, setContext] = useState({ destination: '', mood: '' });
  const [rec, setRec] = useState<Recommendation | null>(null);
  const [currentRecId, setCurrentRecId] = useState('');
  const [activeLook, setActiveLook] = useState<'main' | 'alt'>('main');

  const startRecommendation = () => {
    if (closet.length < 2) {
      alert("Para um look completo, adicione pelo menos algumas roupas no armário!");
      onNavigateToCloset();
      return;
    }
    setStep('destination');
  };

  const selectDestination = (dest: string) => {
    setContext(prev => ({ ...prev, destination: dest }));
    setStep('mood');
  };

  const selectMood = async (mood: string) => {
    const fullContext = { ...context, mood };
    setContext(fullContext);
    setStep('loading');

    try {
      const result = await generateOutfitRecommendation(profile, closet as any, fullContext, feedbacks);
      setRec(result);
      setCurrentRecId(Math.random().toString(36).substr(2, 9));
      setStep('result');
    } catch (err) {
      console.error(err);
      setStep('intro');
    }
  };

  const getItem = (id?: string) => closet.find(i => i.id === id);

  const handleRating = (stars: number) => {
    onRate(currentRecId, stars);
    if (stars <= 2) {
      alert("Entendi. Vou aprender com isso!");
    } else {
      alert("Show! Guardado nas minhas referências.");
    }
    setStep('intro');
  };

  if (step === 'intro') {
    return (
      <div className="space-y-8 text-center animate-fadeIn py-10 px-4">
        <div className="relative mx-auto w-32 h-32">
           {profile.profileImageUrl ? (
             <img src={profile.profileImageUrl} alt="User" className="w-full h-full rounded-full object-cover border-8 border-white dark:border-slate-800 shadow-2xl" />
           ) : (
             <div className="w-full h-full rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#00BFEF] border-8 border-white dark:border-slate-800 shadow-2xl">
                <i className="fa-solid fa-wand-magic-sparkles text-5xl"></i>
             </div>
           )}
           <div className="absolute -bottom-2 -right-2 bg-[#1D4696] w-12 h-12 rounded-full border-4 border-white dark:border-slate-800 flex items-center justify-center text-white text-xl">
              <i className="fa-solid fa-shirt"></i>
           </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-black tracking-tighter">
            <span className="text-[#1D4696] dark:text-[#A7EFFF]">E aí, </span>
            <span className="text-[#00BFEF]">{profile.name || 'amigo'}?</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto leading-relaxed font-bold">
            {closet.length === 0 
              ? "Pronto para organizar seu estilo? Adicione suas roupas primeiro."
              : "A dúvida acabou. Me diga para onde vai e eu escolho o look."}
          </p>
        </div>
        <button 
          onClick={startRecommendation}
          className="bg-[#1D4696] text-white px-12 py-5 rounded-[2rem] font-black shadow-2xl shadow-[#1D4696]/30 hover:scale-[1.05] active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          {closet.length === 0 ? "Abrir Armário" : "Escolher meu Look"}
        </button>
      </div>
    );
  }

  if (step === 'destination' || step === 'mood') {
    const options = step === 'destination' 
      ? ['🏠 Ficar em Casa', '🏫 Estudar / Escola', '💼 Trabalho', '🚶 Passeio / Sair']
      : ['🛋️ Confortável', '👕 Prático e Simples', '✨ Bonito e Elegante'];
    
    return (
      <div className="space-y-8 animate-fadeIn">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-[#1D4696] dark:text-[#A7EFFF] tracking-tight">
            {step === 'destination' ? "Onde é o compromisso?" : "Qual a vibe de hoje?"}
          </h2>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Passo {step === 'destination' ? '1' : '2'} de 2</p>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {options.map(opt => (
            <button 
              key={opt}
              onClick={() => step === 'destination' ? selectDestination(opt) : selectMood(opt)}
              className="p-6 rounded-[1.5rem] border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-left hover:border-[#00BFEF] hover:bg-slate-50 dark:hover:bg-[#A7EFFF]/5 transition-all font-black flex items-center justify-between group shadow-lg dark:text-slate-100 text-lg"
            >
              <span>{opt}</span>
              <i className="fa-solid fa-arrow-right-long text-[#A7EFFF] group-hover:text-[#00BFEF] group-hover:translate-x-2 transition-all"></i>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === 'loading') {
    return (
      <div className="py-24 text-center animate-pulse space-y-6">
        <div className="w-24 h-24 bg-[#A7EFFF]/20 rounded-full mx-auto flex items-center justify-center border-4 border-[#A7EFFF]/10">
          <i className="fa-solid fa-wand-sparkles text-5xl text-[#00BFEF]"></i>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-[#1D4696] dark:text-[#A7EFFF]">Pensando no look...</h2>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Analisando seu armário inteligente</p>
        </div>
      </div>
    );
  }

  if (step === 'result' && rec) {
    const look = activeLook === 'main' ? rec.mainLook : rec.altLook;
    const items = [getItem(look.topId), getItem(look.bottomId), getItem(look.shoesId), getItem(look.outerwearId)].filter(Boolean);

    return (
      <div className="space-y-6 animate-fadeIn pb-10">
        <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-2 rounded-[1.5rem] shadow-md border border-slate-100 dark:border-slate-800">
          <button 
            onClick={() => setActiveLook('main')}
            className={`flex-1 py-3 text-xs font-black rounded-xl transition-all uppercase tracking-widest ${activeLook === 'main' ? 'bg-[#1D4696] text-white shadow-lg shadow-[#1D4696]/20' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Sugerido
          </button>
          <button 
            onClick={() => setActiveLook('alt')}
            className={`flex-1 py-3 text-xs font-black rounded-xl transition-all uppercase tracking-widest ${activeLook === 'alt' ? 'bg-[#1D4696] text-white shadow-lg shadow-[#1D4696]/20' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Outra Opção
          </button>
        </div>

        <div className="bg-[#A7EFFF]/10 dark:bg-[#A7EFFF]/5 p-8 rounded-[2rem] border-2 border-[#A7EFFF]/30 dark:border-[#00BFEF]/20 italic text-[#1D4696] dark:text-slate-200 text-lg font-medium leading-relaxed shadow-inner text-center">
          "{look.explanation}"
        </div>

        <div className="grid grid-cols-2 gap-5">
          {items.map((item, idx) => item && (
            <div key={item.id} className="bg-white dark:bg-slate-900 p-3 rounded-[2rem] border-2 border-slate-50 dark:border-slate-800 shadow-xl animate-fadeIn" style={{animationDelay: `${idx * 100}ms`}}>
              <img src={item.imageUrl} alt={item.name} className="w-full aspect-square object-cover rounded-[1.5rem] mb-4" />
              <div className="px-2 pb-2">
                <p className="text-[9px] text-[#00BFEF] uppercase font-black tracking-widest mb-1">{item.category}</p>
                <p className="text-sm font-black text-[#1D4696] dark:text-slate-100 truncate">{item.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border-2 border-slate-100 dark:border-slate-800 text-center space-y-6 shadow-xl">
          <p className="text-sm font-black text-slate-500 uppercase tracking-widest">Gostou desse look?</p>
          <div className="flex justify-center gap-5">
            {[1, 2, 3, 4, 5].map(star => (
              <button 
                key={star} 
                onClick={() => handleRating(star)}
                className="text-4xl text-slate-100 dark:text-slate-800 hover:text-amber-400 hover:scale-125 transition-all drop-shadow-sm"
              >
                <i className="fa-solid fa-star"></i>
              </button>
            ))}
          </div>
        </div>
        
        <button 
          onClick={() => setStep('intro')}
          className="w-full py-5 text-slate-400 font-black text-xs uppercase tracking-[0.3em] hover:text-[#1D4696] transition-all"
        >
          Gerar Novo Look
        </button>
      </div>
    );
  }

  return null;
};

export default RecommendationTab;
