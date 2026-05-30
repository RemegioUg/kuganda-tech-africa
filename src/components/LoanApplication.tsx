import React, { useState } from 'react';
import { Language, User, Farmer, Loan } from '../types';
import { TRANSLATIONS, StorageService } from '../data';
import { Sprout, ShieldCheck, HelpCircle, ChevronRight, ChevronLeft, CreditCard, Droplets, Leaf } from 'lucide-react';

interface LoanApplicationProps {
  language: Language;
  currUser: User | null;
  currFarmer: Farmer | null;
  isOnline: boolean;
  onSuccess: () => void;
  onRedirectToRegister: () => void;
}

export default function LoanApplication({
  language,
  currUser,
  currFarmer,
  isOnline,
  onSuccess,
  onRedirectToRegister
}: LoanApplicationProps) {
  const t = TRANSLATIONS[language];
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(250000); // UGX (between 50,000 and 2,000,000)
  const [purpose, setPurpose] = useState<'Seeds' | 'Fertilizer' | 'Labor' | 'Livestock' | 'Equipment'>('Seeds');
  const [farmSize, setFarmSize] = useState(currFarmer ? currFarmer.farmSizeAcres.toString() : '2.5');
  const [cropType, setCropType] = useState(currFarmer ? currFarmer.primaryCrop : 'Maize');
  const [harvestPeriodMonths, setHarvestPeriodMonths] = useState(6); // default 6 Months
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Auto calculate repayment
  const monthlyRate = 0.025; // 2.5% monthly flat interest
  const totalRepayment = Math.round(amount + (amount * monthlyRate * harvestPeriodMonths));

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currUser) {
      setFeedback('⚠️ You must be registered and logged in to apply for a loan. Redirecting to signup...');
      setTimeout(() => {
        onRedirectToRegister();
      }, 2500);
      return;
    }

    setLoading(true);

    const newLoan: Loan = {
      id: 'loan-' + Math.random().toString(36).substr(2, 9),
      farmerId: currUser.id,
      farmerName: currUser.name,
      phoneNumber: currUser.phoneNumber,
      amountUgx: amount,
      repaymentPeriodMonths: harvestPeriodMonths,
      purpose: purpose,
      cropType: cropType,
      farmSize: parseFloat(farmSize) || 1.0,
      repaymentAmountUgx: totalRepayment,
      status: 'Pending', // pending approval
      appliedDate: new Date().toISOString().substring(0, 10),
      dueDate: new Date(Date.now() + harvestPeriodMonths * 30 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10),
      syncedOffline: !isOnline
    };

    setTimeout(() => {
      // 1. Save locally
      const loans = StorageService.get<Loan[]>('kuganda_loans');
      loans.push(newLoan);
      StorageService.set('kuganda_loans', loans);

      // 2. If offline, save in persistent offline cache too
      if (!isOnline) {
        const offlineList = JSON.parse(localStorage.getItem('kuganda_offline_loans') || '[]');
        offlineList.push(newLoan);
        localStorage.setItem('kuganda_offline_loans', JSON.stringify(offlineList));
      }

      setLoading(false);
      setFeedback(isOnline 
        ? '✅ Micro-loan successfully submitted! Standard verification period is under 15 minutes.' 
        : '💾 Saved Offline! Kuganda Cash model has recorded your application. It will disburse automatically once internet is recovered.'
      );

      setTimeout(() => {
        onSuccess();
      }, 2500);

    }, 1500);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat().format(val) + " UGX";
  };

  return (
    <div className="grainy-bg min-h-screen py-10 px-4 flex flex-col items-center">
      
      {/* Container */}
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl border border-border-earth p-6 md:p-8 relative overflow-hidden">
        
        {/* Banner */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-primary" />

        {/* Dynamic Progress Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs md:text-sm font-extrabold text-primary uppercase font-mono tracking-wider">
              {step === 1 ? t.step1 : step === 2 ? t.step2 : t.step3}
            </span>
            <span className="text-xs font-bold text-muted-earth">
              {step === 1 ? '33%' : step === 2 ? '66%' : '100%'}
            </span>
          </div>
          <div className="w-full bg-cream-dark h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-primary h-full transition-all duration-500 rounded-full" 
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {feedback && (
          <div className="mb-6 p-4 bg-primary/15 border border-primary text-primary text-xs md:text-sm rounded-xl font-bold text-center">
            {feedback}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Step 1: Principal & Purpose */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-xl text-dark leading-tight">
                {t.howMuchNeed}
              </h3>

              {/* Slider for Loan Amount */}
              <div className="space-y-2">
                <div className="flex justify-between items-center bg-cream p-4 rounded-2xl border border-border-earth">
                  <span className="text-xs font-bold text-muted-earth uppercase">{t.loanAmount}</span>
                  <span className="text-lg md:text-xl font-extrabold text-primary">{formatCurrency(amount)}</span>
                </div>
                
                <input
                  type="range"
                  min="50000"
                  max="2000000"
                  step="50000"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-2 bg-cream-dark rounded-lg appearance-none cursor-pointer accent-primary"
                />
                
                <div className="flex justify-between text-[11px] font-bold text-muted-earth">
                  <span>UGX 50,000</span>
                  <span>UGX 2,000,000</span>
                </div>
              </div>

              {/* Purpose Selector Grid */}
              <div className="space-y-2">
                <label className="text-xs md:text-sm font-bold text-dark">{t.loanPurpose}</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { value: 'Seeds', label: t.purposeSeeds, icon: '🌱' },
                    { value: 'Fertilizer', label: t.purposeFertilizer, icon: '🧪' },
                    { value: 'Labor', label: t.purposeLabor, icon: '👥' },
                    { value: 'Livestock', label: t.purposeLivestock, icon: '🐄' },
                    { value: 'Equipment', label: t.purposeEquipment, icon: '🛠️' }
                  ].map((p) => (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => setPurpose(p.value as any)}
                      className={`p-4 rounded-2xl border-2 font-bold text-xs flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                        purpose === p.value
                          ? 'border-primary bg-primary/10 text-primary scale-[1.03]'
                          : 'border-border-earth bg-cream hover:bg-cream-dark text-dark'
                      }`}
                    >
                      <span className="text-2xl">{p.icon}</span>
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Farm Details */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-xl text-dark leading-tight">
                {t.farmDetailsTitle}
              </h3>

              <div className="space-y-2">
                <label className="text-xs md:text-sm font-bold text-dark">{t.farmSizeBtn}</label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    min="0.5"
                    value={farmSize}
                    onChange={(e) => setFarmSize(e.target.value)}
                    className="w-full h-12 pl-4 pr-16 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-sm font-semibold"
                    required
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-earth uppercase tracking-widest">{t.acresLabel}</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs md:text-sm font-bold text-dark">{t.primaryCropSelect}</label>
                <select
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  className="w-full h-12 px-4 bg-cream border-2 border-border-earth rounded-xl focus:border-primary focus:outline-none text-sm font-semibold cursor-pointer appearance-none"
                >
                  <option value="Maize">Maize (Mindi)</option>
                  <option value="Beans">Beans (Bijanjaalo)</option>
                  <option value="Coffee">Coffee (Kaawa)</option>
                  <option value="Bananas">Bananas (Matooke)</option>
                  <option value="Cassava">Cassava (Muogo)</option>
                </select>
              </div>

              <div className="p-4 bg-accent/10 border-l-4 border-accent rounded-r-2xl">
                <p className="text-xs text-accent-dark italic leading-relaxed">
                  "{t.academicTip}"
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Repayment Preview & Submit */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-xl text-dark leading-tight">
                {t.reviewRepayment}
              </h3>

              {/* Repay breakdown card */}
              <div className="bg-cream border border-border-earth rounded-3xl p-6 space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-border-earth">
                  <span className="text-xs font-bold text-muted-earth uppercase">{t.principalAmt}</span>
                  <span className="text-sm font-extrabold text-dark">{formatCurrency(amount)}</span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-border-earth">
                  <span className="text-xs font-bold text-muted-earth uppercase">{t.harvestMonth}</span>
                  <select
                    value={harvestPeriodMonths}
                    onChange={(e) => setHarvestPeriodMonths(Number(e.target.value))}
                    className="bg-transparent text-xs font-extrabold text-primary border-none text-right font-sans focus:ring-0 focus:outline-none cursor-pointer p-0"
                  >
                    <option value={4}>4 Months (Small Crop)</option>
                    <option value={6}>6 Months (Standard Season)</option>
                    <option value={9}>9 Months (Long Rotation)</option>
                    <option value={12}>12 Months (Perennial Harvest)</option>
                  </select>
                </div>

                <div className="flex justify-between items-end pt-2">
                  <span className="text-xs font-extrabold text-dark uppercase">{t.totalRepay}</span>
                  <div className="text-right">
                    <span className="text-xl font-black text-primary block">{formatCurrency(totalRepayment)}</span>
                    <span className="text-[10px] text-muted-earth font-bold block mt-1">~15% Estimated harvest season APR</span>
                  </div>
                </div>
              </div>

              {/* Safety guarantee badge */}
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl flex gap-3">
                <div className="text-primary self-start">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-primary uppercase tracking-wider mb-1">
                    {t.guaranteeTitle}
                  </h4>
                  <p className="text-[11px] text-dark-light leading-relaxed">
                    {t.guaranteeDesc}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex gap-4 pt-4 border-t border-border-earth">
            {step > 1 && (
              <button
                type="button"
                onClick={handlePrevStep}
                className="flex-shrink-0 h-12 px-6 bg-white border-2 border-border-earth rounded-xl text-dark text-xs font-extrabold flex items-center justify-center gap-1 hover:bg-cream cursor-pointer"
              >
                <ChevronLeft size={16} />
                <span>{t.back}</span>
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="flex-1 h-12 bg-primary hover:bg-primary-dark rounded-xl text-white text-xs font-extrabold flex items-center justify-center gap-1 shadow-md cursor-pointer ml-auto"
              >
                <span>{step === 1 ? t.nextFarm : t.nextReview}</span>
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="flex-1 h-12 bg-primary hover:bg-primary-dark rounded-xl text-white text-xs font-extrabold flex items-center justify-center shadow-md cursor-pointer disabled:bg-primary/50"
              >
                {loading ? (
                  <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <span>{t.submitApplication}</span>
                )}
              </button>
            )}
          </div>

        </form>

      </div>
    </div>
  );
}
