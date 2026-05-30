import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import { CheckCircle2, Award, Zap, Wallet, CalendarRange, ArrowRight, ShieldCheck, Star } from 'lucide-react';

interface LandingPageProps {
  language: Language;
  onApplyClick: () => void;
  onHowItWorksClick: () => void;
}

export default function LandingPage({ language, onApplyClick, onHowItWorksClick }: LandingPageProps) {
  const t = TRANSLATIONS[language];

  return (
    <div className="grainy-bg min-h-screen">
      {/* Hero Section Container */}
      <section className="relative px-4 sm:px-8 py-12 md:py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            <span className="bg-accent/20 text-accent-dark font-extrabold text-[11px] md:text-xs px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider font-mono">
              🌾 Farmer-First Financial Access
            </span>
            <h1 className="font-extrabold text-3xl md:text-5xl lg:text-6xl text-dark tracking-tight leading-none mb-6">
              {t.heroTitle}
            </h1>
            <p className="text-sm md:text-lg text-dark-light opacity-90 leading-relaxed mb-8 max-w-xl">
              {t.heroSub}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={onApplyClick}
                className="bg-primary text-white font-extrabold text-xs md:text-sm px-8 py-4 rounded-xl hover:bg-primary-dark active:scale-[0.98] transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.applyNow}</span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={onHowItWorksClick}
                className="border-2 border-primary text-primary font-extrabold text-xs md:text-sm px-8 py-4 rounded-xl hover:bg-primary/5 active:scale-[0.98] transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>{t.howItWorks}</span>
              </button>
            </div>
            
            {/* Quick trust metrics */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-border-earth w-full">
              <div>
                <span className="block font-extrabold text-2xl text-primary leading-none">99.2%</span>
                <span className="block text-xs text-muted-earth mt-1 font-semibold">Repayment Rate</span>
              </div>
              <div className="h-10 w-px bg-border-earth self-center hidden sm:block" />
              <div>
                <span className="block font-extrabold text-2xl text-primary leading-none">UGX 4.5B+</span>
                <span className="block text-xs text-muted-earth mt-1 font-semibold">Total Loans Disbursed</span>
              </div>
              <div className="h-10 w-px bg-border-earth self-center hidden sm:block" />
              <div>
                <span className="block font-extrabold text-2xl text-primary leading-none">&lt; 15 Mins</span>
                <span className="block text-xs text-muted-earth mt-1 font-semibold">Avg Approval Speed</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative aspect-square w-full max-w-[420px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-cream">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-JZ0RC4M2DFVLDfkBjEGzpYfJllzepNZvrQgYX3POLnrlU6O_PJrqrypK0ciE1KcsJ7yQPlsUPReFTf262NQ_sVKwI1BGw5jlBDsbVaZyqsVz0e0mn1nl-It5aaTs6dUbAfnSUaa2V46GTU98bqk4FbIqKmHPrd2DGc18--aDb0K2qqIdvWGacB45kH44fSiCA_jMGqAo4QioWhyQ6Bz6Nj_ulu7QpfuQ13m21pq2_1XEB92YTWPQNccwkTv6ptlyepDO5f_mVhiZ"
                alt="Smiling East African woman farmer in maize field during golden harvest harvest hours"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur p-4 rounded-2xl shadow-lg border border-border-earth flex items-center gap-3">
                <div className="bg-primary/10 p-2.5 text-primary rounded-xl">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="font-extrabold text-xs text-muted-earth uppercase font-mono tracking-wider">{t.verifiedFarmer}</p>
                  <p className="font-extrabold text-base text-dark leading-tight">{t.loanApproved}</p>
                </div>
              </div>
            </div>
            
            {/* Visual background green elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/5 rounded-full blur-xl -z-10" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/5 rounded-full blur-xl -z-10" />
          </div>

        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white/80 border-y border-border-earth py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-around items-center gap-8 text-center text-muted-earth font-bold text-sm">
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-primary" />
            <span>💳 {t.securePay}</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-primary" />
            <span>🌾 {t.agriCoop}</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-primary" />
            <span>🏛️ {t.regionalBank}</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-primary" />
            <span>🍃 {t.sustainable}</span>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-extrabold text-2xl md:text-4xl text-dark mb-4 tracking-tight">
            {t.minutesTitle}
          </h2>
          <p className="text-sm md:text-base text-muted-earth font-semibold">
            {t.minutesSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-8 rounded-3xl border border-border-earth hover:shadow-xl hover:border-primary/30 transition-all group flex flex-col justify-between">
            <div>
              <div className="bg-primary/10 text-primary w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                1
              </div>
              <h3 className="font-extrabold text-lg text-dark mb-3">
                {t.step1Title}
              </h3>
              <p className="text-xs md:text-sm text-dark-light opacity-80 leading-relaxed">
                {t.step1Desc}
              </p>
            </div>
            <span className="text-[10px] text-primary font-mono font-bold uppercase tracking-wider mt-6 block">No hidden paperwork</span>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-border-earth hover:shadow-xl hover:border-primary/30 transition-all group flex flex-col justify-between">
            <div>
              <div className="bg-primary/10 text-primary w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                2
              </div>
              <h3 className="font-extrabold text-lg text-dark mb-3">
                {t.step2Title}
              </h3>
              <p className="text-xs md:text-sm text-dark-light opacity-80 leading-relaxed">
                {t.step2Desc}
              </p>
            </div>
            <span className="text-[10px] text-primary font-mono font-bold uppercase tracking-wider mt-6 block">Real-time agricultural score</span>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-border-earth hover:shadow-xl hover:border-primary/30 transition-all group flex flex-col justify-between">
            <div>
              <div className="bg-primary/10 text-primary w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                3
              </div>
              <h3 className="font-extrabold text-lg text-dark mb-3">
                {t.step3Title}
              </h3>
              <p className="text-xs md:text-sm text-dark-light opacity-80 leading-relaxed">
                {t.step3Desc}
              </p>
            </div>
            <span className="text-[10px] text-primary font-mono font-bold uppercase tracking-wider mt-6 block">MTN, Airtel, &amp; M-Pesa supported</span>
          </div>

        </div>
      </section>

      {/* Harvest-Based Repayment Explanation (with chart bar visualization) */}
      <section className="bg-white py-20 px-4 sm:px-8 border-y border-border-earth">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          <div className="flex-1">
            <h2 className="font-extrabold text-2xl md:text-4xl text-primary tracking-tight mb-6">
              {t.repaymentTitle}
            </h2>
            <p className="text-sm md:text-lg text-dark-light opacity-90 leading-relaxed mb-8">
              {t.repaymentDesc}
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="p-1 bg-primary/10 text-primary rounded-full mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-xs md:text-sm text-dark font-semibold">{t.repaymentCheck1}</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-1 bg-primary/10 text-primary rounded-full mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-xs md:text-sm text-dark font-semibold">{t.repaymentCheck2}</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-1 bg-primary/10 text-primary rounded-full mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-xs md:text-sm text-dark font-semibold">{t.repaymentCheck3}</span>
              </li>
            </ul>
          </div>

          {/* Graphical representation of relative payments in different phases */}
          <div className="flex-1 w-full bg-cream border border-border-earth p-6 md:p-8 rounded-3xl shadow-sm">
            <div className="flex justify-between items-end h-48 gap-4 mb-4">
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-border-earth/40 rounded-t-xl transition-all duration-1000" style={{ height: '10%' }} />
                <span className="text-[10px] md:text-xs font-bold text-muted-earth mt-3 uppercase tracking-tight">{t.chartPlanting}</span>
                <span className="text-[9px] font-bold text-muted-earth">0% Paid</span>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-border-earth/40 rounded-t-xl transition-all duration-1000" style={{ height: '15%' }} />
                <span className="text-[10px] md:text-xs font-bold text-muted-earth mt-3 uppercase tracking-tight">{t.chartGrowing}</span>
                <span className="text-[9px] font-bold text-muted-earth">0% Paid</span>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-primary rounded-t-xl shadow-lg transition-all duration-1000" style={{ height: '100%' }} />
                <span className="text-[10px] md:text-xs font-bold text-primary mt-3 uppercase tracking-tight font-extrabold">{t.chartHarvest}</span>
                <span className="text-[9px] font-bold text-primary">Repay Due</span>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-border-earth/40 rounded-t-xl transition-all duration-1000" style={{ height: '20%' }} />
                <span className="text-[10px] md:text-xs font-bold text-muted-earth mt-3 uppercase tracking-tight">{t.chartMarket}</span>
                <span className="text-[9px] font-bold text-muted-earth">Extensions ok</span>
              </div>
            </div>
            <div className="pt-6 border-t border-border-earth text-center">
              <span className="bg-primary/10 text-primary text-[10px] md:text-xs font-extrabold px-4 py-1.5 rounded-full inline-block">
                📢 {t.chartNote}
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Testimonials (Voices from the field) */}
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-extrabold text-2xl md:text-4xl text-dark mb-4 tracking-tight">
            {t.voicesField}
          </h2>
          <p className="text-sm text-muted-earth font-semibold">Supporting livelihoods, enabling dynamic farming expansion.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Testimonial 1 */}
          <div className="bg-white p-8 rounded-3xl border border-border-earth relative shadow-sm hover:shadow-md transition-all">
            <span className="text-5xl text-accent opacity-30 absolute top-4 left-4 font-serif">“</span>
            <p className="text-dark-light text-xs md:text-sm italic mb-8 relative z-10 pl-4">
              "Kuganda saved my crop. I needed fertilizer urgently and the bank wanted weeks of paperwork. With Kuganda, I had the money in my phone before sunset."
            </p>
            <div className="flex items-center gap-4 border-t border-border-earth pt-4">
              <div className="h-12 w-12 rounded-full overflow-hidden bg-cream border border-border-earth">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAskXkP5niLBGFso-resfuSMSpTGKAW9E6JigzwqRqZNqQ6PRcvrecCxa2SQ1CeNUZnAuyYhPK5I7hnafiQIlyDTah9_5EifBXvXyEbwyHifpJ7TE5Au2vQM3XWFkG8myuAddViJvcZ4DBKMDbWFBVsDexlIHjH3bc2iO170yej9XMmxrprpJABtRf30ppAFrPFKUGCa9UEvXbfCEI_-oGYqBROOWtmTPetVFs42WwHgr2gd-WzYgJKXIKouFt5GPUkn4zf2zWcC7tQ" 
                  alt="Samuel O." 
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="text-left">
                <h4 className="font-extrabold text-sm text-dark">Samuel O.</h4>
                <p className="text-[11px] text-muted-earth font-bold">Maize Farmer, Nakuru</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white p-8 rounded-3xl border border-border-earth relative shadow-sm hover:shadow-md transition-all">
            <span className="text-5xl text-accent opacity-30 absolute top-4 left-4 font-serif">“</span>
            <p className="text-dark-light text-xs md:text-sm italic mb-8 relative z-10 pl-4">
              "The best part is the repayment. I didn't have to worry about monthly payments when my beans were still growing. I paid back only after my big sale."
            </p>
            <div className="flex items-center gap-4 border-t border-border-earth pt-4">
              <div className="h-12 w-12 rounded-full overflow-hidden bg-cream border border-border-earth">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8DR9JN4ORZVTLOVZMBvkwN1eLHFdHZl8lHP1BLG9mCCYIRSxEePKh16zX3EEnK1J28Dn1nAiRrHHU6QmPEB94S72d2d5nY6AqaRXkg44Nq6ZGCuhr6dt3O0emnbiu7rsO0FHpq7F3DeDN5y4QCTTt7hSFqsPk_ekYEUPZOA0R3pCpoLlEEwSVLNFsX4ncNaXx1nnQmEmQHeNno3kq1ESju1UKMQBds4gAs3pqAP4C-qjhf0dwQpOmwD9fTTfosQ4kicgjeieabktp" 
                  alt="Grace M." 
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="text-left">
                <h4 className="font-extrabold text-sm text-dark">Grace M.</h4>
                <p className="text-[11px] text-muted-earth font-bold">Bean Producer, Embu</p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white p-8 rounded-3xl border border-border-earth relative shadow-sm hover:shadow-md transition-all">
            <span className="text-5xl text-accent opacity-30 absolute top-4 left-4 font-serif">“</span>
            <p className="text-dark-light text-xs md:text-sm italic mb-8 relative z-10 pl-4">
              "Trustworthy and simple. The transparency in their fees made me feel safe. There were no surprises, just honest support for my livelihood."
            </p>
            <div className="flex items-center gap-4 border-t border-border-earth pt-4">
              <div className="h-12 w-12 rounded-full overflow-hidden bg-cream border border-border-earth">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJaIxqOL4sCs9dLGmqMqJcFgu5BYqBp6a88tQbiFHRTB8RPQObIievUj-YjD75n9gOKO4U--fStgSnyfBrE_OB-biAm4l-vZquBcUzRI3XFs9WUJpYOtlts6nCLdwHDzXz81RR8VsOxVGEVKhjthKwFxbhTnWrF1tqxs33eABM89MBv6v2NzvrY33hC9HIj7Ge3-8WaJ-iaLlyPG30Fwp2jRs-s4zLmVjFlOaJhz2G-PzhXCQxtRDmSCDB1suurUdHnyO49ejl9D_V" 
                  alt="David K." 
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="text-left">
                <h4 className="font-extrabold text-sm text-dark">David K.</h4>
                <p className="text-[11px] text-muted-earth font-bold">Coffee Grower, Nyeri</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Call to action panel */}
      <section className="py-12 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="bg-primary hover:bg-primary-dark transition-all rounded-[40px] px-8 py-16 md:py-24 text-center text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-extrabold text-2xl md:text-5xl mb-6 leading-tight">
              {t.readyExpand}
            </h2>
            <p className="text-sm md:text-lg mb-10 opacity-90 max-w-xl mx-auto">
              {t.joinThousands}
            </p>
            <button
              onClick={onApplyClick}
              className="bg-accent text-dark font-extrabold text-xs md:text-sm px-10 py-4 rounded-full hover:bg-accent-dark transition-all active:scale-[0.98] shadow-lg cursor-pointer"
            >
              {t.applyForCredit}
            </button>
          </div>
          {/* Ambient Design Details */}
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        </div>
      </section>
    </div>
  );
}
