import React, { useState } from 'react';
import { Language, User, Farmer } from '../types';
import { TRANSLATIONS, StorageService } from '../data';
import { Shield, Sparkles, Smartphone, CheckSquare, Save } from 'lucide-react';

interface RegistrationFormProps {
  language: Language;
  onSuccess: (user: User) => void;
  isOnline: boolean;
  onToggleTab: (tab: string) => void;
  onPreFillUser: (phone: string) => void;
}

export default function RegistrationForm({
  language,
  onSuccess,
  isOnline,
  onToggleTab,
  onPreFillUser
}: RegistrationFormProps) {
  const t = TRANSLATIONS[language];
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [district, setDistrict] = useState('');
  const [country, setCountry] = useState<'Uganda' | 'Kenya' | 'Rwanda'>('Uganda');
  const [farmSize, setFarmSize] = useState('2.5');
  const [primaryCrop, setPrimaryCrop] = useState('Beans');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  const cropsList = [
    { value: 'Maize', label: 'Maize (Mindi)' },
    { value: 'Beans', label: 'Beans (Bijanjaalo)' },
    { value: 'Coffee', label: 'Coffee (Kaawa)' },
    { value: 'Bananas', label: 'Bananas (Matooke)' },
    { value: 'Cassava', label: 'Cassava (Muogo)' }
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !name || !nationalId) {
      setFeedback('Please fill out all required fields');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // 1. Create user
      const newUserId = 'usr-' + Math.random().toString(36).substr(2, 9);
      const newUser: User = {
        id: newUserId,
        phoneNumber: phone,
        name: name,
        role: phone.includes('077099') ? 'admin' : 'farmer',
        language: language,
        createdAt: new Date().toISOString()
      };

      // 2. Create associated farmer record
      const newFarmer: Farmer = {
        id: newUserId,
        userId: newUserId,
        farmSizeAcres: parseFloat(farmSize) || 1.0,
        primaryCrop: primaryCrop,
        district: district || 'Jinja',
        country: country,
        harvestHistoryAvgUgx: (parseFloat(farmSize) || 1.0) * 350000, // Average yield estimation
        nationalId: nationalId,
        creditScore: Math.floor(Math.random() * (780 - 620) + 620) // Simulated credit score
      };

      // Get existing lists
      const users = StorageService.get<User[]>('kuganda_users');
      const farmers = StorageService.get<Farmer[]>('kuganda_farmers');

      // Append
      users.push(newUser);
      farmers.push(newFarmer);

      // Save
      StorageService.set('kuganda_users', users);
      StorageService.set('kuganda_farmers', farmers);
      
      // Mark as current active user
      localStorage.setItem('kuganda_curr_user_id', newUserId);

      setLoading(false);
      setFeedback(isOnline ? 'Account created successfully!' : t.registerSuccess);
      
      setTimeout(() => {
        onSuccess(newUser);
      }, 1500);

    }, 1200);
  };

  const handleOfflineSave = () => {
    if (!phone || !name || !nationalId) {
      setFeedback('Please fill out Name, Phone, and National ID to save offline');
      return;
    }
    
    // Simulate caching draft to device storage
    const drafts = JSON.parse(localStorage.getItem('kuganda_offline_drafts') || '[]');
    drafts.push({
      phone,
      name,
      nationalId,
      district,
      country,
      farmSize,
      primaryCrop,
      savedAt: new Date().toISOString()
    });
    localStorage.setItem('kuganda_offline_drafts', JSON.stringify(drafts));
    
    setFeedback('🟢 Application saved locally to Drafts on this device! It will auto-sync when network returns.');
    setTimeout(() => {
      setFeedback('');
    }, 4000);
  };

  return (
    <div className="grainy-bg min-h-screen py-12 px-4 sm:px-8 flex justify-center items-center">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl border border-border-earth p-6 md:p-8 relative overflow-hidden">
        
        {/* Banner */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-primary" />

        <div className="text-center mb-8">
          <h2 className="font-extrabold text-2xl md:text-3xl text-dark mb-2 tracking-tight">
            {t.register} &amp; Easy Login
          </h2>
          <p className="text-xs md:text-sm text-muted-earth font-semibold">
            Join Kuganda Tech in Uganda, Kenya, and Rwanda
          </p>
        </div>

        {feedback && (
          <div className="mb-6 p-4 bg-primary/10 border border-primary text-primary text-xs md:text-sm rounded-xl font-semibold text-center transition-all animate-pulse">
            {feedback}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-6">
          
          {/* Quick Demo Assist */}
          <div className="p-4 bg-amber-500/10 border border-amber-500 rounded-2xl flex flex-col gap-2">
            <span className="text-xs font-bold text-amber-800">🧑‍🌾 Rapid Demo Selector (Quick Fill)</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setPhone('0772123456');
                  setName('Farmer Kamau');
                  setNationalId('KE-9921827-X');
                  setDistrict('Nakuru');
                  setCountry('Kenya');
                  setFarmSize('5.5');
                  setPrimaryCrop('Maize');
                }}
                className="px-2.5 py-1 bg-white text-dark border border-border-earth rounded-lg text-xs font-semibold hover:bg-cream transition-all cursor-pointer"
              >
                Preset: Farmer Kamau (Kenya)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPhone('0770999999');
                  setName('Director Nakato (Admin)');
                  setNationalId('UG-AD-884-Z');
                  setDistrict('Kampala');
                  setCountry('Uganda');
                }}
                className="px-2.5 py-1 bg-white text-dark border border-border-earth rounded-lg text-xs font-semibold hover:bg-cream transition-all cursor-pointer"
              >
                Preset: Director Nakato (Admin)
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs md:text-sm font-bold text-dark flex items-center gap-1">
              <Smartphone size={16} className="text-primary" />
              <span>{t.phoneNum} <span className="text-red-600">*</span></span>
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 0772123456"
              className="w-full h-12 px-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-sm font-semibold transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-dark">{t.fullName} <span className="text-red-600">*</span></label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Samuel Mukasa"
                className="w-full h-12 px-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-sm font-semibold transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-dark">{t.nationalId} <span className="text-red-600">*</span></label>
              <input
                type="text"
                value={nationalId}
                onChange={(e) => setNationalId(e.target.value)}
                placeholder="e.g. NIN, ID cards"
                className="w-full h-12 px-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-sm font-semibold transition-all"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-dark">{t.districtRegion}</label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g. Jinja, Masaka"
                className="w-full h-12 px-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-sm font-semibold transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-dark">{t.chooseCounty}</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value as any)}
                className="w-full h-12 px-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-sm font-semibold transition-all appearance-none cursor-pointer"
              >
                <option value="Uganda">🇺🇬 Uganda (UGX)</option>
                <option value="Kenya">🇰🇪 Kenya (KES)</option>
                <option value="Rwanda">🇷🇼 Rwanda (RWF)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-border-earth grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-dark">{t.farmSizeBtn}</label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  min="0.5"
                  value={farmSize}
                  onChange={(e) => setFarmSize(e.target.value)}
                  placeholder="e.g. 3.5"
                  className="w-full h-12 pl-4 pr-16 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-sm font-semibold transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-earth uppercase tracking-widest">Acres</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-dark">{t.primaryCropSelect}</label>
              <select
                value={primaryCrop}
                onChange={(e) => setPrimaryCrop(e.target.value)}
                className="w-full h-12 px-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-sm font-semibold transition-all appearance-none cursor-pointer"
              >
                {cropsList.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl">
            <p className="text-xs text-muted-earth italic leading-relaxed">
              "Kuganda utilizes your farm size and crop yield projections to customize micro-interest cycles. Forms can be recorded even with 0% cellular bars."
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={handleOfflineSave}
              className="flex-1 h-12 bg-white border-2 border-border-earth hover:bg-cream rounded-xl text-dark text-xs md:text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save size={18} className="text-muted-earth" />
              <span>{t.saveOffline}</span>
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex-1 h-12 bg-primary hover:bg-primary-dark rounded-xl text-white text-xs md:text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:bg-primary/50"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <span>{t.register}</span>
              )}
            </button>
          </div>

        </form>

        <div className="mt-8 pt-6 border-t border-border-earth text-center">
          <button
            onClick={() => onToggleTab('login')}
            className="text-xs font-bold text-primary hover:underline cursor-pointer"
          >
            Already have an account? Log In instead
          </button>
        </div>

      </div>
    </div>
  );
}
