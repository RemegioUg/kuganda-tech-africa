import React, { useState } from 'react';
import { User, Language } from '../types';
import { TRANSLATIONS } from '../data';
import { Globe, Bell, User as UserIcon, LogOut, CheckCircle, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  currUser: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;
  onLogout: () => void;
  pendingSyncCount: number;
  triggerSync: () => void;
}

export default function Navbar({
  currUser,
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  isOnline,
  setIsOnline,
  onLogout,
  pendingSyncCount,
  triggerSync
}: NavbarProps) {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const t = TRANSLATIONS[language];

  // Mock Notifications count
  const notifsCount = currUser ? 2 : 0;

  return (
    <header className="bg-cream sticky top-0 z-50 border-b-2 border-border-earth">
      {/* Offline Status Bar / Sync Banner */}
      <div className={`text-xs py-1.5 px-4 font-semibold text-center transition-colors flex items-center justify-center gap-2 ${
        isOnline 
          ? 'bg-primary/10 text-primary' 
          : 'bg-amber-600/10 text-amber-700'
      }`}>
        <span className={`h-2 w-2 rounded-full ${isOnline ? 'bg-primary animate-pulse' : 'bg-amber-600'}`} />
        {isOnline ? (
          <span className="flex items-center gap-1">
            Connected to Supabase Network (Online-First)
            {pendingSyncCount > 0 && (
              <button 
                onClick={triggerSync}
                className="ml-2 px-2 py-0.5 bg-primary text-white rounded text-[10px] hover:bg-primary-dark transition-all animate-bounce"
              >
                Sync Custom Form Cache ({pendingSyncCount})
              </button>
            )}
          </span>
        ) : (
          <span>Kuganda Offline Mode - Applications will save safely on device.</span>
        )}
        <button 
          onClick={() => setIsOnline(!isOnline)}
          className="ml-4 underline text-[10px] hover:opacity-80 font-bold uppercase tracking-wider cursor-pointer"
        >
          [Simulate {isOnline ? 'Offline' : 'Online'}]
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex justify-between items-center">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('landing')} 
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="h-9 w-9 bg-primary rounded-xl flex items-center justify-center shadow-md">
            <span className="text-white font-extrabold text-lg">K</span>
          </div>
          <div>
            <span className="font-extrabold text-lg md:text-xl text-primary tracking-tight block">
              {t.appName}
            </span>
            <span className="text-[10px] text-muted-earth font-medium uppercase font-mono block -mt-1 hidden sm:block">
              East Africa Inclusion
            </span>
          </div>
        </div>

        {/* Navigation Tabs (Desktop) */}
        <nav className="hidden md:flex gap-1 h-full items-center">
          <button
            onClick={() => setActiveTab('landing')}
            className={`px-4 h-full flex items-center text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'landing' 
                ? 'text-[#F5A623] border-b-2 border-[#F5A623] bg-primary/5 font-extrabold' 
                : 'text-dark hover:bg-cream-dark border-transparent'
            }`}
          >
            {t.harvest} (Home)
          </button>
          
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`px-4 h-full flex items-center text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'marketplace' 
                ? 'text-[#F5A623] border-b-2 border-[#F5A623] bg-primary/5 font-extrabold' 
                : 'text-dark hover:bg-cream-dark border-transparent'
            }`}
          >
            {t.market}
          </button>

          {currUser ? (
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 h-full flex items-center text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'text-[#F5A623] border-b-2 border-[#F5A623] bg-primary/5 font-extrabold' 
                  : 'text-dark hover:bg-cream-dark border-transparent'
              }`}
            >
              {t.loans}
            </button>
          ) : (
            <>
              <button
                onClick={() => setActiveTab('login')}
                className={`px-4 h-full flex items-center text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                  activeTab === 'login' 
                    ? 'text-[#F5A623] border-b-2 border-[#F5A623] bg-primary/5 font-extrabold' 
                    : 'text-dark hover:bg-cream-dark border-transparent'
                }`}
              >
                {t.login}
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`px-4 h-full flex items-center text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                  activeTab === 'register' 
                    ? 'text-[#F5A623] border-b-2 border-[#F5A623] bg-primary/5 font-extrabold' 
                    : 'text-dark hover:bg-cream-dark border-transparent'
                }`}
              >
                {t.register}
              </button>
            </>
          )}

          <button
            onClick={() => setActiveTab('ai-advisor')}
            className={`px-4 h-full flex items-center text-[13px] md:text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'ai-advisor' 
                ? 'text-[#F5A623] border-b-2 border-[#F5A623] bg-primary/5 font-extrabold' 
                : 'text-dark hover:bg-cream-dark border-transparent'
            }`}
          >
            🧠 {language === 'sw' ? 'Mshauri wa AI' : language === 'lg' ? 'Magezi ga AI' : 'AI Advisor'}
          </button>

          <button
            onClick={() => setActiveTab('about')}
            className={`px-4 h-full flex items-center text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'about' 
                ? 'text-[#F5A623] border-b-2 border-[#F5A623] bg-primary/5 font-extrabold' 
                : 'text-dark hover:bg-cream-dark border-transparent'
            }`}
          >
            About Us
          </button>

          <button
            onClick={() => setActiveTab('contact')}
            className={`px-4 h-full flex items-center text-sm font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'contact' 
                ? 'text-[#F5A623] border-b-2 border-[#F5A623] bg-primary/5 font-extrabold' 
                : 'text-dark hover:bg-cream-dark border-transparent'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Toolbar Accessories */}
        <div className="flex items-center gap-2 md:gap-4 relative">
          
          {/* Language Switcher */}
          <div className="relative">
            <button
              id="lang-toggle"
              onClick={() => { setShowLangMenu(!showLangMenu); setShowNotifMenu(false); }}
              className="p-2 text-primary hover:bg-cream-dark rounded-full transition-colors flex items-center gap-1 cursor-pointer"
              title="Change Language"
            >
              <Globe size={20} />
              <span className="text-xs font-bold uppercase">{language}</span>
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white border border-border-earth rounded-xl shadow-lg py-2 z-50">
                <button
                  onClick={() => { setLanguage('en'); setShowLangMenu(false); }}
                  className={`w-full px-4 py-2 text-left text-sm font-semibold hover:bg-cream ${language === 'en' ? 'text-primary' : 'text-dark'}`}
                >
                  🇺🇸 English
                </button>
                <button
                  onClick={() => { setLanguage('lg'); setShowLangMenu(false); }}
                  className={`w-full px-4 py-2 text-left text-sm font-semibold hover:bg-cream ${language === 'lg' ? 'text-primary' : 'text-dark'}`}
                >
                  🇺🇬 Luganda
                </button>
                <button
                  onClick={() => { setLanguage('sw'); setShowLangMenu(false); }}
                  className={`w-full px-4 py-2 text-left text-sm font-semibold hover:bg-cream ${language === 'sw' ? 'text-primary' : 'text-dark'}`}
                >
                  🇰🇪 Swahili
                </button>
              </div>
            )}
          </div>

          {/* Notifications Center */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifMenu(!showNotifMenu); setShowLangMenu(false); }}
              className="p-2 text-primary hover:bg-cream-dark rounded-full transition-colors relative cursor-pointer"
              title="Notifications"
            >
              <Bell size={20} />
              {notifsCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 bg-accent text-white rounded-full text-[9px] font-bold flex items-center justify-center">
                  {notifsCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-border-earth rounded-xl shadow-lg p-4 z-50">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-sm text-dark">{t.notifications}</h4>
                  <span className="text-[10px] text-muted-earth uppercase font-bold font-mono">October Alerts</span>
                </div>
                {currUser ? (
                  <div className="space-y-3">
                    <div className="p-2 bg-primary/5 rounded-lg border border-primary/10">
                      <p className="text-xs font-bold text-dark">Loan approved successfully</p>
                      <p className="text-[11px] text-muted-earth mt-1">Your micro-credit application was approved tailored precisely to your November harvest.</p>
                    </div>
                    <div className="p-2 bg-amber-500/5 rounded-lg border border-amber-500/10">
                      <p className="text-xs font-bold text-amber-800">SMS Reminder Simulated</p>
                      <p className="text-[11px] text-muted-earth mt-1">Simulated reminder: Kuganda loan balance of KSh 42,500 due shortly after next harvest.</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-muted-earth text-center py-4">Please log in to see personalized notifications.</p>
                )}
              </div>
            )}
          </div>

          {/* User Section / CTA */}
          {currUser ? (
            <div className="flex items-center gap-2">
              <div 
                onClick={() => setActiveTab(currUser.role === 'admin' ? 'admin' : 'dashboard')}
                className="hidden md:flex items-center gap-2 cursor-pointer hover:opacity-85"
              >
                <div className="h-8 w-8 bg-primary/15 rounded-full flex items-center justify-center text-primary font-bold">
                  <UserIcon size={16} />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-dark block leading-3">{currUser.name}</span>
                  <span className="text-[9px] text-muted-earth font-mono block font-bold uppercase">{currUser.role}</span>
                </div>
              </div>
              <button
                onClick={() => { onLogout(); setActiveTab('landing'); }}
                className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
                title="Log Out"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setActiveTab('login')}
              className="bg-primary text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-primary-dark transition-all shadow-sm flex items-center gap-1 cursor-pointer"
            >
              <UserIcon size={14} />
              <span>{t.login}</span>
            </button>
          )}

        </div>
      </div>
    </header>
  );
}
