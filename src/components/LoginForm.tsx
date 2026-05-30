import React, { useState } from 'react';
import { Language, User } from '../types';
import { TRANSLATIONS, StorageService } from '../data';
import { Smartphone, LogIn, Lock, HelpCircle } from 'lucide-react';

interface LoginFormProps {
  language: Language;
  onSuccess: (user: User) => void;
  onToggleTab: (tab: string) => void;
}

export default function LoginForm({ language, onSuccess, onToggleTab }: LoginFormProps) {
  const t = TRANSLATIONS[language];
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('1234'); // Simulated pin code
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) {
      setFeedback('Please enter your registered phone number');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const users = StorageService.get<User[]>('kuganda_users');
      // Look up matching phone
      const matched = users.find(u => u.phoneNumber === phoneNumber || u.phoneNumber.replace(/\s+/g, '') === phoneNumber.replace(/\s+/g, ''));
      
      setLoading(false);

      if (matched) {
        localStorage.setItem('kuganda_curr_user_id', matched.id);
        setFeedback('Logged in successfully!');
        setTimeout(() => {
          onSuccess(matched);
        }, 1000);
      } else {
        setFeedback('⚠️ Phone number not registered. Please sign up first.');
      }
    }, 1000);
  };

  return (
    <div className="grainy-bg min-h-screen py-10 px-4 flex justify-center items-center">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl border border-border-earth p-6 relative overflow-hidden">
        
        {/* Banner decorative */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-primary" />

        <div className="text-center mb-6">
          <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-4">
            <LogIn size={24} />
          </div>
          <h2 className="font-extrabold text-xl text-dark mb-1 tracking-tight">
            {t.loginTitle}
          </h2>
          <p className="text-xs text-muted-earth">{t.enterRegisteredPhone}</p>
        </div>

        {feedback && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 text-xs rounded-xl font-bold text-center">
            {feedback}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          
          <div className="space-y-1">
            <label className="text-xs font-bold text-dark flex items-center gap-1">
              <Smartphone size={14} className="text-primary" />
              <span>{t.phoneNum}</span>
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="e.g. 0772123456"
              className="w-full h-11 px-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-xs md:text-sm font-semibold transition-all"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-dark flex items-center gap-1">
              <Lock size={14} className="text-primary" />
              <span>Simulated Pass-PIN (Default: 1234)</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="PIN"
              className="w-full h-11 px-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-xs md:text-sm font-semibold transition-all"
              required
            />
          </div>

          {/* Preset buttons */}
          <div className="py-2 flex flex-col gap-1 border-t border-border-earth">
            <p className="text-[10px] font-bold text-muted-earth">Preset accounts check:</p>
            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setPhoneNumber('0772123456')}
                className="px-2 py-1 bg-cream hover:bg-cream-dark text-[10px] rounded-lg font-bold text-dark cursor-pointer"
              >
                🌾 Kamau (0772123456)
              </button>
              <button
                type="button"
                onClick={() => setPhoneNumber('0770999999')}
                className="px-2 py-1 bg-cream hover:bg-cream-dark text-[10px] rounded-lg font-bold text-dark cursor-pointer"
              >
                👑 Admin (0770999999)
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-primary hover:bg-primary-dark rounded-xl text-white text-xs font-extrabold flex items-center justify-center gap-1 active:scale-95 shadow-md transition-all disabled:bg-primary/50 cursor-pointer"
          >
            {loading ? (
              <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <span>{t.login}</span>
            )}
          </button>

        </form>

        <div className="mt-8 pt-6 border-t border-border-earth text-center">
          <button
            onClick={() => onToggleTab('register')}
            className="text-xs font-bold text-primary hover:underline cursor-pointer"
          >
            Don't have an account? Sign Up instead
          </button>
        </div>

      </div>
    </div>
  );
}
