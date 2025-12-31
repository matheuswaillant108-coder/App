
import React from 'react';
import { ClothingItem, ClothingCategory } from '../types';

interface ClosetTabProps {
  closet: ClothingItem[];
  onUpload: (files: FileList) => void;
  onDelete: (id: string) => void;
  onFinish?: () => void;
  theme?: 'light' | 'dark';
}

const CATEGORIES: ClothingCategory[] = ['Parte de Cima', 'Parte de Baixo', 'Calçado', 'Agasalho', 'Acessório'];

const ClosetTab: React.FC<ClosetTabProps> = ({ closet, onUpload, onDelete, onFinish, theme }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-xl border border-slate-200 dark:border-slate-800">
        <h2 className="text-2xl font-black text-[#1D4696] dark:text-[#A7EFFF] mb-2 tracking-tight">Seu Armário</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-8">
          {closet.length === 0 
            ? "Vamos começar? Adicione as fotos das suas peças favoritas."
            : `Você já cadastrou ${closet.length} itens.`}
        </p>
        
        <label className="block w-full cursor-pointer">
          <input 
            type="file" 
            multiple 
            accept="image/*" 
            className="hidden" 
            onChange={(e) => e.target.files && onUpload(e.target.files)}
          />
          <div className="border-4 border-dashed border-[#A7EFFF] dark:border-slate-700 rounded-3xl p-10 text-center hover:border-[#00BFEF] hover:bg-slate-50 dark:hover:bg-[#A7EFFF]/5 transition-all group">
            <div className="w-20 h-20 bg-[#A7EFFF]/20 rounded-full flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-camera-retro text-3xl text-[#00BFEF]"></i>
            </div>
            <span className="text-[#1D4696] dark:text-slate-200 text-lg font-black block">ADICIONAR ROUPAS</span>
            <p className="text-slate-400 text-xs mt-3 font-bold uppercase tracking-widest">Clique ou arraste fotos aqui</p>
          </div>
        </label>
      </div>

      {closet.length > 0 && onFinish && (
        <div className="sticky top-20 z-10 animate-slideDown">
          <button 
            onClick={onFinish}
            className="w-full bg-[#00BFEF] text-white py-5 rounded-2xl font-black shadow-2xl shadow-[#00BFEF]/30 flex items-center justify-center gap-3 hover:scale-[1.02] transition-all active:scale-95 border-b-8 border-[#0091b8] text-sm tracking-widest"
          >
            <i className="fa-solid fa-wand-magic-sparkles text-lg"></i>
            GERAR LOOKS AGORA
          </button>
        </div>
      )}

      {CATEGORIES.map(cat => {
        const items = closet.filter(i => i.category === cat);
        if (items.length === 0) return null;

        return (
          <section key={cat} className="space-y-4">
            <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.2em] pl-4">{cat}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
              {items.map(item => (
                <div key={item.id} className="relative group aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 shadow-lg animate-fadeIn">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[#1D4696]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <button 
                      onClick={() => onDelete(item.id)}
                      className="bg-white text-red-500 w-12 h-12 rounded-2xl hover:bg-red-50 transition-all flex items-center justify-center shadow-xl hover:rotate-12"
                    >
                      <i className="fa-solid fa-trash-can text-lg"></i>
                    </button>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                    <p className="text-white text-xs font-black truncate tracking-wide">{item.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {closet.length === 0 && (
        <div className="text-center py-20 bg-white/60 dark:bg-slate-900/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-800 shadow-inner">
          <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-8">
            <i className="fa-solid fa-shirt text-slate-300 dark:text-slate-700 text-4xl"></i>
          </div>
          <p className="text-[#1D4696] dark:text-[#A7EFFF] text-xl font-black">Nada por aqui ainda...</p>
          <p className="text-slate-400 text-sm px-12 mt-3 font-medium">As melhores combinações começam com as fotos das suas roupas.</p>
        </div>
      )}
    </div>
  );
};

export default ClosetTab;
