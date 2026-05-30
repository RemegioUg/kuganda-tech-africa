import React, { useState } from 'react';
import { Language, User, Farmer, Loan, Repayment } from '../types';
import { TRANSLATIONS, StorageService, DEFAULT_WEATHER_ALERTS } from '../data';
import { 
  TrendingUp, Calendar, AlertTriangle, CloudSun, CheckCircle2, 
  Smartphone, BookOpen, Send, CreditCard, Clock, RefreshCw, Layers, Sprout
} from 'lucide-react';

interface FarmerDashboardProps {
  language: Language;
  currUser: User | null;
  currFarmer: Farmer | null;
  onApplyLoanClick: () => void;
  isOnline: boolean;
}

export default function FarmerDashboard({
  language,
  currUser,
  currFarmer,
  onApplyLoanClick,
  isOnline
}: FarmerDashboardProps) {
  const t = TRANSLATIONS[language];
  const [showSmsSim, setShowSmsSim] = useState(false);
  const [smsType, setSmsType] = useState<'reminder' | 'weather' | 'disbursement'>('reminder');
  const [payAmountStr, setPayAmountStr] = useState('150000');
  const [payMethod, setPayMethod] = useState<'Mobile Money' | 'M-Pesa'>('Mobile Money');
  const [feedback, setFeedback] = useState('');
  const [isPaying, setIsPaying] = useState(false);

  // Read data instantly
  const loans = StorageService.get<Loan[]>('kuganda_loans').filter(l => l.farmerId === (currUser ? currUser.id : ''));
  const repayments = StorageService.get<Repayment[]>('kuganda_repayments').filter(r => r.farmerId === (currUser ? currUser.id : ''));

  // Aggregated Loan Balance calculations
  const activeLoan = loans.find(l => l.status === 'Approved' || l.status === 'Overdue');
  const totalBalance = activeLoan ? activeLoan.repaymentAmountUgx : 0;
  
  // WeatherAlert mapping
  const activeAlert = DEFAULT_WEATHER_ALERTS[0]; // defaults to Eastern Uganda for Jinja

  const handlePayBalance = (e: React.FormEvent) => {
    e.preventDefault();
    const payAmt = parseFloat(payAmountStr) || 0;
    if (payAmt <= 0 || !activeLoan) {
      setFeedback('⚠️ Invalid payment amount or no active loan balance to settle.');
      return;
    }

    setIsPaying(true);

    setTimeout(() => {
      // Create repayment
      const newRepayment: Repayment = {
        id: 'rep-' + Math.random().toString(36).substr(2, 9),
        loanId: activeLoan.id,
        farmerId: currUser!.id,
        amountPaidUgx: payAmt,
        paymentMethod: payMethod === 'M-Pesa' ? 'M-Pesa' : 'Mobile Money (MTN)',
        paymentDate: new Date().toISOString().substring(0, 10),
        transactionReference: 'TXN-MM-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
        statusString: isOnline ? 'Verified' : 'Pending Verification'
      };

      // Subtract active loan projection or update
      const allLoans = StorageService.get<Loan[]>('kuganda_loans');
      const idx = allLoans.findIndex(l => l.id === activeLoan.id);
      if (idx !== -1) {
        const remaining = allLoans[idx].repaymentAmountUgx - payAmt;
        if (remaining <= 0) {
          allLoans[idx].repaymentAmountUgx = 0;
          allLoans[idx].status = 'Paid';
        } else {
          allLoans[idx].repaymentAmountUgx = remaining;
        }
        StorageService.set('kuganda_loans', allLoans);
      }

      // Add repayment
      const allRepayments = StorageService.get<Repayment[]>('kuganda_repayments');
      allRepayments.push(newRepayment);
      StorageService.set('kuganda_repayments', allRepayments);

      // Notify
      const allNotifs = StorageService.get<any[]>('kuganda_notifications');
      allNotifs.push({
        id: 'notif-' + Math.random().toString(36).substr(2, 9),
        userId: currUser!.id,
        title: 'Repayment Registered',
        message: `Your payment of UGX ${new Intl.NumberFormat().format(payAmt)} has been received and verified successfully.`,
        read: false,
        type: 'loan',
        createdAt: new Date().toISOString()
      });
      StorageService.set('kuganda_notifications', allNotifs);

      setIsPaying(false);
      setFeedback(`🌟 Payment of UGX ${new Intl.NumberFormat().format(payAmt)} recorded successfully!`);
      setPayAmountStr('');
      setTimeout(() => {
        setFeedback('');
      }, 3000);
    }, 1200);
  };

  const getSmsContent = () => {
    if (smsType === 'reminder') {
      if (language === 'lg') {
        return `KUGANDA REMINDER: Baaba/Maama ${currUser?.name || 'Farmer'}, loona yo eya UGX ${new Intl.NumberFormat().format(totalBalance)} enasukuuka amakungula gamaze okutuuka. Sasula okukuuma obwesigwa bwo. Ziba ku 0772123456.`;
      } else if (language === 'sw') {
        return `KUGANDA REMINDER: Ndg. ${currUser?.name || 'Mkulima'}, salio lako la mkopo la UGX ${new Intl.NumberFormat().format(totalBalance)} linapaswa kulipwa muda mfupi baada ya mavuno. Lipia sasa ili uweze kuongeza kikomo msimu ujao.`;
      }
      return `KUGANDA REMINDER: Dear ${currUser?.name || 'Farmer'}, your Kuganda Tech loan of UGX ${new Intl.NumberFormat().format(totalBalance)} is due soon. repay after harvest to increase your dynamic limit. Call 0772123456.`;
    }
    
    if (smsType === 'weather') {
      if (language === 'lg') {
        return `KUGANDA WEATHER ALERT: Enkuba ya maanyi egenda tonnya mu Jinja ku 2:00 PM. Olubiri l'wemmere lusinge okuguma.`;
      } else if (language === 'sw') {
        return `KUGANDA TAARIFA YA HEWA: Mvua kubwa inatarajiwa kuanzia saa 2:00 mchana Nakuru. Hifadhi vizuri mbolea na mbegu zako.`;
      }
      return `KUGANDA WEATHER ALERT: Heavy rainfall expected this afternoon in your region. Please clear open drainage to protect recently planted seedlings.`;
    }

    if (language === 'lg') {
      return `KUGANDA DISBURSEMENT: Sente UGX ${new Intl.NumberFormat().format(activeLoan ? activeLoan.amountUgx : 250000)} eziweereddwa ku ssimu yo bulungi. Weereza ennimiro yo amagezi!`;
    } else if (language === 'sw') {
      return `KUGANDA DISBURSEMENT: Mkopo wako wa UGX ${new Intl.NumberFormat().format(activeLoan ? activeLoan.amountUgx : 250000)} umetumwa kwenye MM Wallet yako. Kazi njema shambani!`;
    }
    return `KUGANDA DISBURSEMENT: Your micro-loan of UGX ${new Intl.NumberFormat().format(activeLoan ? activeLoan.amountUgx : 250000)} has been sent to your Mobile Money wallet. Good luck with planting!`;
  };

  return (
    <div className="grainy-bg min-h-screen py-10 px-4 sm:px-8 max-w-7xl mx-auto space-y-8 relative">
      
      {/* Welcome & Highlights */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 p-6 bg-white border border-border-earth rounded-3xl">
        <div>
          <h1 className="font-extrabold text-2xl md:text-3xl text-dark">
            {t.welcomeFarmer}, {currUser?.name || 'Friend'}
          </h1>
          <p className="text-xs md:text-sm text-dark-light opacity-80 mt-1 leading-relaxed">
            {t.performanceOverview} (Primary Crop: <strong className="text-primary">{currFarmer?.primaryCrop || 'Maize'}</strong>)
          </p>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto">
          {/* SMS Simulator Control */}
          <button
            onClick={() => setShowSmsSim(true)}
            className="flex-1 bg-accent hover:bg-accent-dark text-dark font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all shadow-sm"
          >
            <Smartphone size={16} />
            <span>Simulate SMS Alert</span>
          </button>

          {!activeLoan && (
            <button
              onClick={onApplyLoanClick}
              className="flex-1 bg-primary hover:bg-primary-dark text-white font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all shadow-sm"
            >
              <TrendingUp size={16} />
              <span>{t.applyNow}</span>
            </button>
          )}
        </div>
      </section>

      {feedback && (
        <div className="p-4 bg-primary/15 border border-primary text-primary text-xs md:text-sm rounded-xl font-bold text-center transition-all animate-bounce">
          {feedback}
        </div>
      )}

      {/* Bento Grid Stats Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Core balance box (Premium Gradient) */}
        <div className="lg:col-span-8 bg-gradient-to-br from-primary to-primary-dark rounded-[32px] p-6 md:p-8 text-white relative overflow-hidden shadow-xl border border-primary-dark flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:shadow-primary/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white/70 uppercase font-mono tracking-widest">{t.currentBalance}</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-white/20 text-accent uppercase font-mono animate-pulse">Active Cycle</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black mt-3 leading-none tracking-tight">
              {new Intl.NumberFormat().format(totalBalance)} <span className="text-xl font-normal text-white/80">UGX</span>
            </h2>
          </div>

          {activeLoan ? (
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-xl text-accent">
                  <Calendar size={18} />
                </div>
                <div>
                  <span className="text-[9px] text-white/60 block uppercase font-mono font-bold tracking-wider">{t.nextRepayDate}</span>
                  <span className="text-xs font-extrabold text-white block">{activeLoan.dueDate}</span>
                </div>
              </div>

              {/* Repay inline form */}
              <form onSubmit={handlePayBalance} className="flex gap-2 w-full sm:w-auto items-center">
                <div className="relative flex-1 sm:w-36">
                  <input
                    type="number"
                    value={payAmountStr}
                    onChange={(e) => setPayAmountStr(e.target.value)}
                    placeholder="Installment"
                    className="w-full h-11 px-3 pr-10 bg-white/10 border border-white/20 rounded-xl focus:bg-white focus:text-dark focus:outline-none text-xs font-bold text-white transition-all focus:ring-2 focus:ring-accent"
                    required
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[8px] font-extrabold text-white/50 uppercase font-mono">UGX</span>
                </div>
                <button
                  type="submit"
                  disabled={isPaying}
                  className="bg-accent hover:bg-accent-dark text-dark font-black text-xs px-6 h-11 rounded-xl transition-all shadow-md flex items-center justify-center cursor-pointer active:scale-95 whitespace-nowrap"
                >
                  {isPaying ? 'Processing...' : t.payNow}
                </button>
              </form>
            </div>
          ) : (
            <div className="mt-8 pt-6 border-t border-white/15">
              <span className="bg-white/15 text-white text-xs font-bold px-4 py-2 rounded-xl inline-block border border-white/10">
                🎉 No Overdue Balance! You are approved to apply for a loan up to UGX 2,000,000.
              </span>
            </div>
          )}

          {/* Ambient Design Lines */}
          <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-white/5 rounded-full blur-xl" />
        </div>

        {/* Days to Harvest Card (Sleek Circular SVG Dial) */}
        <div className="lg:col-span-4 bg-white border border-border-earth rounded-[32px] p-6 text-center flex flex-col justify-between items-center shadow-sm premium-card">
          <div className="w-full flex justify-between items-center border-b border-border-earth/40 pb-2">
            <span className="text-[10px] font-extrabold text-muted-earth uppercase font-mono tracking-wider">{t.daysToHarvest}</span>
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          </div>

          {/* High-fidelity interactive dynamic circle gauge */}
          <div className="relative h-28 w-28 my-4 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle cx="56" cy="56" r="46" className="stroke-cream-dark fill-none" strokeWidth="6" />
              <circle 
                cx="56" 
                cy="56" 
                r="46" 
                className="stroke-primary fill-none transition-all duration-1000" 
                strokeWidth="6" 
                strokeDasharray="289" 
                strokeDashoffset="46" 
                strokeLinecap="round" 
              />
            </svg>
            <div className="text-center z-10 flex flex-col items-center">
              <Sprout size={20} className="text-primary mb-1" />
              <span className="text-2xl font-black text-dark block leading-none">18</span>
              <span className="text-[8px] text-muted-earth uppercase font-mono tracking-wider font-bold block mt-1">Days Left</span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-bold text-dark">Crop Stage: Milking to Hard Dough</p>
            <p className="text-[10px] text-muted-earth font-medium">Progressing perfectly toward full harvest yield.</p>
          </div>
        </div>

      </div>

      {/* Advisory & Heavy Weather Alerts Block (Simulators integrated) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Weather Alert */}
        <div className="lg:col-span-5 bg-white border border-border-earth rounded-3xl overflow-hidden flex flex-col justify-between shadow-sm">
          <div className="p-6 bg-primary/10 border-b border-border-earth flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary">
              <CloudSun size={24} />
              <h3 className="font-extrabold text-base leading-none">{t.weatherAlert}</h3>
            </div>
            <span className="text-[10px] uppercase font-mono tracking-widest bg-red-600 text-white font-bold px-3 py-1 rounded-full">
              {activeAlert.severity} Alert
            </span>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <span className="text-[10px] font-bold text-muted-earth uppercase font-mono block">Current Forecast in {currFarmer?.district || 'Nakuru'}</span>
              <p className="font-extrabold text-2xl text-dark mt-1">24°C / Rainy Conditions</p>
              <p className="text-xs text-dark-light opacity-90 leading-relaxed mt-2">{activeAlert.message}</p>
            </div>

            <div className="p-4 bg-cream rounded-2xl border border-border-earth space-y-1">
              <span className="text-xs font-bold text-primary flex items-center gap-1">
                <BookOpen size={14} />
                <span>{t.farmingTipTitle}</span>
              </span>
              <p className="text-[11px] font-semibold text-muted-earth leading-relaxed">{activeAlert.farmingTip}</p>
            </div>
          </div>
        </div>

        {/* Recent Transactions & Caches */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-extrabold text-lg text-dark pl-1">
            {t.recentActivity}
          </h3>

          <div className="bg-white border border-border-earth rounded-3xl overflow-hidden divide-y divide-border-earth shadow-sm">
            {repayments.length > 0 ? (
              repayments.map((rep) => (
                <div key={rep.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-primary/10 text-primary rounded-xl">
                      <CreditCard size={18} />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm font-extrabold text-dark">{t.repaymentSuccess}</p>
                      <p className="text-[10px] text-muted-earth font-semibold mt-1">
                        {rep.paymentDate} • MTN Mobile Wallet • Ref: {rep.transactionReference}
                      </p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase px-3 py-1 rounded-full ${
                    rep.statusString === 'Verified' ? 'bg-primary/15 text-primary' : 'bg-amber-600/15 text-amber-700'
                  }`}>
                    {rep.statusString}
                  </span>
                </div>
              ))
            ) : null}

            {loans.map((loan) => (
              <div key={loan.id} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-primary/10 text-primary rounded-xl">
                    <TrendingUp size={18} />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm font-extrabold text-dark">
                      {loan.purpose} Micro-Loan Application
                    </p>
                    <p className="text-[10px] text-muted-earth font-semibold mt-1">
                      {loan.appliedDate} • Total Repayment: {new Intl.NumberFormat().format(loan.repaymentAmountUgx)} UGX
                    </p>
                  </div>
                </div>
                <span className={`text-[10px] font-extrabold uppercase px-3 py-1 rounded-full ${
                  loan.status === 'Approved' ? 'bg-primary/20 text-primary' : 
                  loan.status === 'Overdue' ? 'bg-red-600 text-white' : 'bg-amber-600/10 text-amber-700'
                }`}>
                  {loan.status}
                </span>
              </div>
            ))}

            {repayments.length === 0 && loans.length === 0 && (
              <div className="p-8 text-center text-muted-earth font-semibold text-xs">
                No recent loan activity found. Use "Apply for a Loan" to start your first micro-credit cycle.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Advisory Monthly Tips Section (With actual high resolution responsive photos) */}
      <section className="space-y-4">
        <h3 className="font-extrabold text-lg text-dark pl-1">
          {t.cropAdvisoryTitle}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Advisory 1 */}
          <div className="bg-white border border-border-earth rounded-3xl overflow-hidden group hover:shadow-md transition-all">
            <div className="h-44 overflow-hidden relative bg-cream border-b border-border-earth">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiOvKT3uy0Qx-Gr3R7V84GS8NwaGQujRuj3U6LY0XGhGVASqr-TcWKJ405RWaLQ18t5AlijyszArcK-o0n15V8tAhy4N8uP5dT2Fm6Vw_ZslY8uC6K8zAopgJWJGPmOnnDPoPYcGEZGj6S9Yzi-pPOpgj8GckiMtKGXfj4ke5jL4FT59VRN-fP1DlFwhYxMF6SMg9NWIg31t1n2k2s3qG1ImcnZlfBkfBbkl-bYh5yi_TtxWGaWkV1El4o4O8e5SXKuMSGWCBPB5MO" 
                alt="Maize application" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-white/95 backdrop-blur text-[10px] font-extrabold text-primary uppercase font-mono px-3 py-1 rounded-full border border-border-earth">
                Maize expert
              </span>
            </div>
            <div className="p-5">
              <h4 className="font-extrabold text-sm md:text-base text-dark mb-2">Nitrogen Top Dressing</h4>
              <p className="text-xs text-dark-light opacity-85 leading-relaxed">
                Apply CAN fertilizer on maize plants once they grow knee-high. Do this on wet soil to ensure immediate mineral dissolution and capture.
              </p>
            </div>
          </div>

          {/* Advisory 2 */}
          <div className="bg-white border border-border-earth rounded-3xl overflow-hidden group hover:shadow-md transition-all">
            <div className="h-44 overflow-hidden relative bg-cream border-b border-border-earth">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1gz-wRol3cbkVHF3tNba4D4NDm2FLDWhffvDTBqhOgZZfN9feDPuynJ-xg3KucKSp1eBOFbN1B3zOEebBsqdslQXNkRoRTdu4kIQYlexm6b5omBEBjhNISczTMq_u5jJkb2-avw_pI1i7DyWvE-p3yg0-hYhtRqXhu9E1M6wBuxSHNfPmCYnDHWYbgLWq05RjmPDfNKwFGbMwCJkrBxNx7RP-HGaYLsdtyWY-LazRaRdV0RFITGpwKuCiq-kEr0U0uSqFEseqspxD" 
                alt="Pest management" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-white/95 backdrop-blur text-[10px] font-extrabold text-primary uppercase font-mono px-3 py-1 rounded-full border border-border-earth">
                Pest control
              </span>
            </div>
            <div className="p-5">
              <h4 className="font-extrabold text-sm md:text-base text-dark mb-2">Armyworm Vigilance</h4>
              <p className="text-xs text-dark-light opacity-85 leading-relaxed">
                Check seedling hearts specifically in early mornings for holes and caterpillar traces. Spray locally immediately if pinholes are visible in rows.
              </p>
            </div>
          </div>

          {/* Advisory 3 */}
          <div className="bg-white border border-border-earth rounded-3xl overflow-hidden group hover:shadow-md transition-all">
            <div className="h-44 overflow-hidden relative bg-cream border-b border-border-earth">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGSZ_1a9puaKcVD6YAsBKys_QJ6mzX5ehXYV_fgZwz7CC8gGNX5AcFBdcGQ4kOT-107kUFz5QQB8iKPYBYnOH7ZNs_BNtN3rq0iWtIDFNtw9INFIBxYwF2g6ARgeAfSe7216vZs8piom8gDA9a3oiu7_BCu8dT9-xvkgNbGHJ_jvOHZBCLBWuY8U-dBDdjoT5x3tmhr3vCI84m9RdpKKPs4HFf5kdy3yxNcuGD_GDa_hg2RbH2WSFBn0hP7FoiMHfRNVUh0r6rNmed" 
                alt="Soil nutrition" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-white/95 backdrop-blur text-[10px] font-extrabold text-primary uppercase font-mono px-3 py-1 rounded-full border border-border-earth">
                Soil Health
              </span>
            </div>
            <div className="p-5">
              <h4 className="font-extrabold text-sm md:text-base text-dark mb-2">Crop Rotation Prep</h4>
              <p className="text-xs text-dark-light opacity-85 leading-relaxed">
                Prepare to plant nitrogen-fixing legumes (beans, pigeon peas) in parts of the fields next season to regenerate the organic mineral balance naturally.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Feature Phone Basic Overlaid SMS Simulator */}
      {showSmsSim && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className="w-[300px] h-[580px] bg-[#121212] rounded-[40px] border-4 border-[#333333] relative overflow-hidden flex flex-col items-center justify-between p-6 shadow-2xl">
            {/* Retro screen frame */}
            <div className="w-full h-[320px] bg-[#9bb58f] border-4 border-[#5a6n4c] rounded-xl p-3 flex flex-col justify-between font-mono text-[#1a2d1a] relative shadow-inner">
              
              {/* Header screen indicators */}
              <div className="flex justify-between items-center border-b border-[#5a644c] pb-1 text-[9px] font-extrabold">
                <span>📶 MTN WALLET</span>
                <span>[10:14 AM]</span>
              </div>
              
              {/* Main Retros message container */}
              <div className="flex-1 py-4 text-xs leading-relaxed overflow-y-auto pr-1 select-none custom-scrollbar">
                <span className="font-black block mb-1 underline">M-LOAN ADVISORY</span>
                <p className="text-[11px] leading-tight font-semibold">{getSmsContent()}</p>
              </div>

              {/* Bottom Retro keys */}
              <div className="border-t border-[#5a644c] pt-1 flex justify-between text-[9px] font-bold">
                <span>[REPLY]</span>
                <span>[CLOSE]</span>
              </div>

            </div>

            {/* Simulated selector keys of the feature phone */}
            <div className="w-full space-y-2 mt-4 flex-1 flex flex-col justify-end">
              <div className="flex justify-between gap-1">
                <button 
                  onClick={() => setSmsType('reminder')}
                  className={`flex-1 py-1 text-[10px] font-bold rounded ${smsType === 'reminder' ? 'bg-primary text-white' : 'bg-[#222] text-[#aaa]'}`}
                >
                  Loan Sms
                </button>
                <button 
                  onClick={() => setSmsType('weather')}
                  className={`flex-1 py-1 text-[10px] font-bold rounded ${smsType === 'weather' ? 'bg-primary text-white' : 'bg-[#222] text-[#aaa]'}`}
                >
                  Weather Sms
                </button>
                <button 
                  onClick={() => setSmsType('disbursement')}
                  className={`flex-1 py-1 text-[10px] font-bold rounded ${smsType === 'disbursement' ? 'bg-primary text-white' : 'bg-[#222] text-[#aaa]'}`}
                >
                  Cash Sms
                </button>
              </div>

              {/* Exit Simulator Button */}
              <button
                onClick={() => setShowSmsSim(false)}
                className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer shadow"
              >
                Close SMS Simulator
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
