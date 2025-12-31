
import React, { useState, useRef } from 'react';
import { UserProfile } from '../types';

interface ProfileTabProps {
  profile: UserProfile;
  onSave: (p: UserProfile) => void;
  view: 'main' | 'settings' | 'support';
  setView: (v: 'main' | 'settings' | 'support') => void;
}

const LANGUAGES = ['Português', 'English', 'Español', 'Français', 'Deutsch', 'Italiano', 'Qualquer'];

const ProfileTab: React.FC<ProfileTabProps> = ({ profile, onSave, view, setView }) => {
  const [isEditing, setIsEditing] = useState(!profile.name);
  const [localProfile, setLocalProfile] = useState<UserProfile>({ ...profile });
  const [savedStatus, setSavedStatus] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    if (!localProfile.name.trim()) {
      alert("Por favor, digite seu nome para continuar.");
      return;
    }
    setSavedStatus(true);
    setTimeout(() => {
      onSave(localProfile);
      setSavedStatus(false);
      setIsEditing(false);
    }, 800);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setLocalProfile(prev => ({ ...prev, profileImageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (view === 'settings') {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => setView('main')} className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[#1D4696]">
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="text-xl font-bold text-[#1D4696]">Configurações</h2>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-8 shadow-md">
          {/* Idioma */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-language text-[#00BFEF]"></i>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Idioma da IA</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {LANGUAGES.map(lang => (
                <button
                  key={lang}
                  onClick={() => setLocalProfile({ ...localProfile, language: lang as any })}
                  className={`py-2 px-1 rounded-xl border text-sm font-bold transition-all ${
                    localProfile.language === lang 
                    ? 'border-[#1D4696] bg-[#1D4696] text-white' 
                    : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Tema */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-circle-half-stroke text-[#00BFEF]"></i>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Modo Visual</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setLocalProfile({ ...localProfile, theme: 'light' })}
                className={`py-4 rounded-xl border font-bold flex items-center justify-center gap-2 transition-all ${
                  localProfile.theme === 'light' 
                  ? 'border-[#1D4696] bg-slate-100 text-[#1D4696]' 
                  : 'border-slate-200 dark:border-slate-800 text-slate-400'
                }`}
              >
                <i className="fa-solid fa-sun"></i> Claro
              </button>
              <button
                onClick={() => setLocalProfile({ ...localProfile, theme: 'dark' })}
                className={`py-4 rounded-xl border font-bold flex items-center justify-center gap-2 transition-all ${
                  localProfile.theme === 'dark' 
                  ? 'border-[#00BFEF] bg-[#00BFEF]/10 text-white' 
                  : 'border-slate-200 dark:border-slate-800 text-slate-400'
                }`}
              >
                <i className="fa-solid fa-moon"></i> Escuro
              </button>
            </div>
          </div>

          <button 
            onClick={() => onSave(localProfile)}
            className="w-full py-4 rounded-2xl bg-[#1D4696] text-white font-black shadow-xl shadow-[#1D4696]/20 hover:scale-[1.02] active:scale-95 transition-all"
          >
            SALVAR ALTERAÇÕES
          </button>
        </div>
      </div>
    );
  }

  if (view === 'support') {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => setView('main')} className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[#1D4696]">
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="text-xl font-bold text-[#1D4696]">Suporte</h2>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-md">
          <div className="space-y-4">
            <h3 className="font-bold text-[#1D4696]">Perguntas Frequentes</h3>
            <div className="space-y-3">
              {[
                { q: "Como a IA escolhe os looks?", a: "Ela analisa o seu destino e humor para selecionar peças do seu armário que combinam entre si." },
                { q: "Minhas fotos estão seguras?", a: "Sim, suas fotos são processadas com privacidade e usadas apenas para te dar sugestões personalizadas." }
              ].map((item, idx) => (
                <details key={idx} className="group p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <summary className="font-bold cursor-pointer list-none flex justify-between items-center text-slate-700 dark:text-slate-200">
                    {item.q}
                    <i className="fa-solid fa-chevron-down text-xs transition-transform group-open:rotate-180 text-[#00BFEF]"></i>
                  </summary>
                  <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-[#1D4696]">Fale com o Matheus</h3>
            <a 
              href="mailto:matheuswaillant108@gmail.com" 
              className="w-full py-5 rounded-2xl bg-[#00BFEF] text-white font-black flex items-center justify-center gap-3 shadow-xl shadow-[#00BFEF]/20 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <i className="fa-solid fa-envelope-open-text text-xl"></i>
              ENVIAR E-MAIL
            </a>
            <p className="text-center text-[10px] font-bold text-slate-400 tracking-widest">MATHEUSWAILLANT108@GMAIL.COM</p>
          </div>
        </div>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-xl border border-slate-100 dark:border-slate-800 space-y-8">
          <div className="flex flex-col items-center space-y-4">
            <div 
              className="relative w-32 h-32 rounded-full bg-slate-100 dark:bg-slate-800 border-8 border-slate-50 dark:border-slate-800 shadow-inner overflow-hidden group cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              {localProfile.profileImageUrl ? (
                <img src={localProfile.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-300">
                  <i className="fa-solid fa-camera text-4xl"></i>
                </div>
              )}
              <div className="absolute inset-0 bg-[#1D4696]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-black uppercase tracking-widest">
                Mudar Foto
              </div>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handlePhotoUpload} />
            </div>
            <div className="text-center">
               <h2 className="text-2xl font-black text-[#1D4696] tracking-tight">Seu Perfil</h2>
               <p className="text-sm text-slate-400 font-medium">Vamos te deixar no estilo</p>
            </div>
          </div>
          
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Seu Nome</label>
              <input 
                type="text" 
                value={localProfile.name}
                onChange={e => setLocalProfile({...localProfile, name: e.target.value})}
                placeholder="Ex: Ana"
                className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 focus:outline-none focus:border-[#00BFEF] dark:text-white transition-all font-bold"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Idade</label>
                <input 
                  type="number" 
                  value={localProfile.age || ''}
                  onChange={e => setLocalProfile({...localProfile, age: parseInt(e.target.value) || 0})}
                  className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 focus:outline-none focus:border-[#00BFEF] dark:text-white transition-all font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Gênero</label>
                <select 
                  value={localProfile.gender}
                  onChange={e => setLocalProfile({...localProfile, gender: e.target.value})}
                  className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 dark:text-white font-bold appearance-none"
                >
                  <option value="">Livre</option>
                  <option value="Feminino">Feminino</option>
                  <option value="Masculino">Masculino</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            {profile.name && (
              <button 
                onClick={() => setIsEditing(false)}
                className="flex-1 py-4 rounded-2xl font-black text-slate-400 border-2 border-slate-100 dark:border-slate-700 hover:bg-slate-50 transition-all uppercase text-xs"
              >
                Cancelar
              </button>
            )}
            <button 
              onClick={handleSave}
              className={`flex-[2] py-4 rounded-2xl font-black text-white transition-all shadow-xl uppercase text-xs tracking-widest ${
                savedStatus ? 'bg-emerald-500' : 'bg-[#1D4696] shadow-[#1D4696]/20'
              }`}
            >
              {savedStatus ? 'Concluído!' : 'Salvar Perfil'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-slate-800 text-center space-y-6">
        <div className="relative mx-auto">
          <div className="w-32 h-32 rounded-full bg-[#A7EFFF]/20 border-4 border-white dark:border-slate-800 shadow-2xl mx-auto overflow-hidden">
            {profile.profileImageUrl ? (
              <img src={profile.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#00BFEF]">
                <i className="fa-solid fa-user text-5xl"></i>
              </div>
            )}
          </div>
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 flex items-center justify-center text-white text-sm">
            <i className="fa-solid fa-check"></i>
          </div>
        </div>
        
        <div>
          <h2 className="text-3xl font-black text-[#1D4696] dark:text-[#A7EFFF] tracking-tighter">{profile.name}</h2>
          <p className="text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">
            {profile.age} ANOS • {profile.gender || 'ESTILO LIVRE'}
          </p>
        </div>

        <button 
          onClick={() => setIsEditing(true)}
          className="px-8 py-3 rounded-full border-2 border-[#1D4696] text-[#1D4696] text-[10px] font-black tracking-widest hover:bg-[#1D4696] hover:text-white transition-all uppercase"
        >
          Editar meu Perfil
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <button 
          onClick={() => setView('settings')}
          className="flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 group shadow-md hover:shadow-lg transition-all"
        >
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-[#A7EFFF]/20 dark:bg-slate-800 flex items-center justify-center text-[#1D4696]">
              <i className="fa-solid fa-sliders text-xl"></i>
            </div>
            <div className="text-left">
              <span className="font-black text-slate-800 dark:text-white block">Ajustes</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Idioma e Tema</span>
            </div>
          </div>
          <i className="fa-solid fa-chevron-right text-slate-300 group-hover:translate-x-1 transition-transform"></i>
        </button>

        <button 
          onClick={() => setView('support')}
          className="flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 group shadow-md hover:shadow-lg transition-all"
        >
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-[#A7EFFF]/20 dark:bg-slate-800 flex items-center justify-center text-[#1D4696]">
              <i className="fa-solid fa-headset text-xl"></i>
            </div>
            <div className="text-left">
              <span className="font-black text-slate-800 dark:text-white block">Ajuda</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Suporte e FAQ</span>
            </div>
          </div>
          <i className="fa-solid fa-chevron-right text-slate-300 group-hover:translate-x-1 transition-transform"></i>
        </button>
      </div>

      <div className="bg-[#1D4696] p-8 rounded-[2rem] text-white shadow-2xl shadow-[#1D4696]/20 relative overflow-hidden">
        <i className="fa-solid fa-sparkles absolute -right-4 -top-4 text-white/10 text-9xl"></i>
        <h3 className="font-black mb-3 flex items-center gap-2 text-lg italic">
          Vesti App
        </h3>
        <p className="text-blue-100 text-sm font-medium leading-relaxed relative z-10">
          Você está pronto para brilhar. Escolha suas roupas no armário e deixe que eu cuido das combinações por você.
        </p>
      </div>
    </div>
  );
};

export default ProfileTab;
