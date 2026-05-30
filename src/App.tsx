import React, { useState, useEffect } from 'react';
import { User, Farmer, Language, Loan } from './types';
import { StorageService, TRANSLATIONS } from './data';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import RegistrationForm from './components/RegistrationForm';
import LoginForm from './components/LoginForm';
import LoanApplication from './components/LoanApplication';
import FarmerDashboard from './components/FarmerDashboard';
import Marketplace from './components/Marketplace';
import AdminPanel from './components/AdminPanel';
import AdminLogin from './components/AdminLogin';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import AiAdvisor from './components/AiAdvisor';

export default function App() {
  const [initialized, setInitialized] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [language, setLanguage] = useState<Language>('en');
  const [currUser, setCurrUser] = useState<User | null>(null);
  const [currFarmer, setCurrFarmer] = useState<Farmer | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [pendingSync, setPendingSync] = useState<number>(0);
  const [syncFeedback, setSyncFeedback] = useState<string>('');
  
  const [isAdminLogged, setIsAdminLogged] = useState<boolean>(() => {
    return localStorage.getItem('kuganda_admin_logged') === 'true';
  });

  // 1. Initialize DB Cache or Admin Routing on mount
  useEffect(() => {
    const handleLocationCheck = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/admin' || hash === '#/admin' || hash === '#admin') {
        setActiveTab('admin');
      }
    };
    handleLocationCheck();
    window.addEventListener('hashchange', handleLocationCheck);
    window.addEventListener('popstate', handleLocationCheck);
    return () => {
      window.removeEventListener('hashchange', handleLocationCheck);
      window.removeEventListener('popstate', handleLocationCheck);
    };
  }, []);

  useEffect(() => {
    StorageService.initialize();
    
    // Read user
    const user = StorageService.getCurrUser();
    const farmer = StorageService.getCurrFarmer();
    setCurrUser(user);
    setCurrFarmer(farmer);
    if (user) {
      setLanguage(user.language);
    }

    // Check pending offline cache applications
    const cachedLoans = JSON.parse(localStorage.getItem('kuganda_offline_loans') || '[]');
    setPendingSync(cachedLoans.length);

    setInitialized(true);
  }, []);

  // 2. Network Toggle Auto-Sync triggering simulation
  useEffect(() => {
    if (isOnline && initialized) {
      const cachedLoans: Loan[] = JSON.parse(localStorage.getItem('kuganda_offline_loans') || '[]');
      if (cachedLoans.length > 0) {
        setSyncFeedback(`🔄 Syncing ${cachedLoans.length} custom cached applications with Supabase database...`);
        
        setTimeout(() => {
          const masterLoans = StorageService.get<Loan[]>('kuganda_loans');
          
          // Move from cache to main database listing, marking them synced
          cachedLoans.forEach((cl) => {
            cl.syncedOffline = false; // synced now
            const exists = masterLoans.some(x => x.id === cl.id);
            if (!exists) {
              masterLoans.push(cl);
            }
          });

          StorageService.set('kuganda_loans', masterLoans);
          localStorage.setItem('kuganda_offline_loans', JSON.stringify([]));
          setPendingSync(0);
          setSyncFeedback('✅ Sync complete! Offline cached applications registered on database.');
          
          // Re-trigger visual update
          refreshData();

          setTimeout(() => setSyncFeedback(''), 4000);
        }, 1500);
      }
    }
  }, [isOnline, initialized]);

  const refreshData = () => {
    const user = StorageService.getCurrUser();
    const farmer = StorageService.getCurrFarmer();
    setCurrUser(user);
    setCurrFarmer(farmer);
    if (user) {
      setLanguage(user.language);
    }
    const cachedLoans = JSON.parse(localStorage.getItem('kuganda_offline_loans') || '[]');
    setPendingSync(cachedLoans.length);
  };

  const handleAuthSuccess = (user: User) => {
    setCurrUser(user);
    const farmer = StorageService.getCurrFarmer();
    setCurrFarmer(farmer);
    setLanguage(user.language);
    // Switch to dashboard
    setActiveTab(user.role === 'admin' ? 'admin' : 'dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('kuganda_curr_user_id');
    setCurrUser(null);
    setCurrFarmer(null);
  };

  const triggerManualSync = () => {
    setIsOnline(true);
  };

  if (!initialized) {
    return (
      <div className="min-h-screen bg-cream flex flex-col justify-center items-center font-sans p-4">
        <div className="h-10 w-10 border-4 border-primary border-t-accent rounded-full animate-spin mb-4" />
        <span className="text-sm font-extrabold text-primary uppercase font-mono tracking-widest">Kuganda Loader</span>
      </div>
    );
  }

  const t = TRANSLATIONS[language];

  if (activeTab === 'admin') {
    if (!isAdminLogged) {
      return (
        <AdminLogin
          onLoginSuccess={() => {
            setIsAdminLogged(true);
            localStorage.setItem('kuganda_admin_logged', 'true');
          }}
        />
      );
    }
    return (
      <div className="min-h-screen bg-cream/10 flex flex-col justify-between font-sans selection:bg-accent/20">
        <main className="flex-1 overflow-hidden">
          <AdminPanel
            language={language}
            currUser={currUser}
            onRefreshData={refreshData}
            onAdminLogout={() => {
              setIsAdminLogged(false);
              localStorage.setItem('kuganda_admin_logged', 'false');
              setActiveTab('landing');
            }}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans selection:bg-accent/20">
      
      {/* Navbar section with multi language language support support */}
      <Navbar
        currUser={currUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={(l) => {
          setLanguage(l);
          if (currUser) {
            const allUsers = StorageService.get<User[]>('kuganda_users');
            const idx = allUsers.findIndex(u => u.id === currUser.id);
            if (idx !== -1) {
              allUsers[idx].language = l;
              StorageService.set('kuganda_users', allUsers);
            }
          }
        }}
        isOnline={isOnline}
        setIsOnline={setIsOnline}
        onLogout={handleLogout}
        pendingSyncCount={pendingSync}
        triggerSync={triggerManualSync}
      />

      {/* Sync auto overlay alerts */}
      {syncFeedback && (
        <div className="bg-primary text-white font-extrabold text-xs text-center py-2.5 px-4 shadow-lg animate-fade-in relative z-50">
          {syncFeedback}
        </div>
      )}

      {/* Main Body view dispatching */}
      <main className="flex-1 overflow-hidden">
        {activeTab === 'landing' && (
          <div className="animate-fade-in">
            <LandingPage
              language={language}
              onApplyClick={() => setActiveTab('apply-loan')}
              onHowItWorksClick={() => {
                const el = document.getElementById('how-it-works');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </div>
        )}

        {activeTab === 'register' && (
          <div className="animate-fade-in">
            <RegistrationForm
              language={language}
              isOnline={isOnline}
              onSuccess={handleAuthSuccess}
              onToggleTab={setActiveTab}
              onPreFillUser={(phone) => {}}
            />
          </div>
        )}

        {activeTab === 'login' && (
          <div className="animate-fade-in">
            <LoginForm
              language={language}
              onSuccess={handleAuthSuccess}
              onToggleTab={setActiveTab}
            />
          </div>
        )}

        {activeTab === 'apply-loan' && (
          <div className="animate-fade-in">
            {currUser ? (
              <LoanApplication
                language={language}
                currUser={currUser}
                currFarmer={currFarmer}
                isOnline={isOnline}
                onSuccess={() => {
                  refreshData();
                  setActiveTab('dashboard');
                }}
                onRedirectToRegister={() => setActiveTab('register')}
              />
            ) : (
              <div className="max-w-md mx-auto my-16 bg-white border-2 border-border-earth rounded-[32px] p-8 text-center space-y-6 shadow-xl animate-fade-in font-sans">
                <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto text-xl">
                  👤
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif font-black text-2xl text-dark tracking-tight">Authentication Required</h3>
                  <p className="text-sm text-muted-earth font-bold leading-relaxed">
                    You must sign in or register an account with Kuganda Tech in order to verify your farming cooperative unit and submit loan applications.
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setActiveTab('login')}
                    className="bg-primary hover:bg-[#1B6B3A]/90 text-white text-xs font-black py-3 px-4 rounded-xl flex-1 cursor-pointer transition-all active:scale-95 shadow-md"
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => setActiveTab('register')}
                    className="bg-cream hover:bg-cream-dark border border-border-earth text-dark text-xs font-black py-3 px-4 rounded-xl flex-1 cursor-pointer transition-all"
                  >
                    Register Account
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="animate-fade-in">
            <FarmerDashboard
              language={language}
              currUser={currUser}
              currFarmer={currFarmer}
              isOnline={isOnline}
              onApplyLoanClick={() => setActiveTab('apply-loan')}
            />
          </div>
        )}

        {activeTab === 'marketplace' && (
          <div className="animate-fade-in">
            <Marketplace
              language={language}
              currUser={currUser}
              isOnline={isOnline}
              onSuccessOrder={() => {
                refreshData();
                setActiveTab('dashboard');
              }}
            />
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="animate-fade-in">
            <AdminPanel
              language={language}
              currUser={currUser}
              onRefreshData={refreshData}
            />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="animate-fade-in">
            <AboutUs
              language={language}
            />
          </div>
        )}

        {activeTab === 'ai-advisor' && (
          <div className="animate-fade-in">
            <AiAdvisor
              language={language}
            />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="animate-fade-in">
            <ContactUs
              language={language}
            />
          </div>
        )}
      </main>

      {/* Footer view matching header color scheme */}
      <footer className="bg-cream text-dark border-t-2 border-border-earth py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-extrabold text-sm">K</span>
              </div>
              <span className="font-extrabold text-lg text-dark leading-none tracking-tight">Kuganda Tech</span>
            </div>
            <p className="text-muted-earth text-xs leading-relaxed max-w-sm font-semibold">
              {t.footerText}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-primary tracking-wider font-mono font-extrabold">Quick Links</h4>
            <div className="flex flex-col gap-2 text-xs text-dark/85 font-extrabold">
              <button onClick={() => setActiveTab('landing')} className="text-left hover:text-primary cursor-pointer transition-colors">{t.harvest}</button>
              <button onClick={() => setActiveTab('marketplace')} className="text-left hover:text-primary cursor-pointer transition-colors">{t.market}</button>
              <button onClick={() => setActiveTab('about')} className="text-left hover:text-primary cursor-pointer transition-colors font-bold">About Us &amp; Mission</button>
              <button onClick={() => setActiveTab('contact')} className="text-left hover:text-primary cursor-pointer transition-colors font-bold">Contact Field Agents</button>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-primary tracking-wider font-mono font-extrabold">Platform Inclusion</h4>
            <div className="flex flex-col gap-2 text-xs text-muted-earth font-semibold">
              <span>Offline Caching Active</span>
              <span>Languages: EN, Swahili, Luganda</span>
              <span>SMS Retro Simulator ready</span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-border-earth/40 flex flex-col sm:flex-row justify-between items-center text-xs text-muted-earth font-semibold gap-4">
          <span>{t.allRightsReserved}</span>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-primary transition-colors">Terms of Loans</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
