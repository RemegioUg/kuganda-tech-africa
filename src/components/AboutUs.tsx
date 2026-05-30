import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import { CheckCircle2, Award, Users, HeartHandshake, Shield, Sparkles, Sprout } from 'lucide-react';

interface AboutUsProps {
  language: Language;
}

export default function AboutUs({ language }: AboutUsProps) {
  const t = TRANSLATIONS[language];

  return (
    <div className="grainy-bg min-h-screen py-10 px-4 sm:px-8 max-w-7xl mx-auto space-y-12 animate-fade-in">
      
      {/* Hero Header block */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-primary/10 text-primary text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest font-mono">
          🌾 {t.appName} Mission
        </span>
        <h1 className="font-extrabold text-3xl md:text-5xl text-dark tracking-tight leading-tight">
          Sowing Capital, <span className="text-primary">Harvesting Prosperity</span>
        </h1>
        <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
          At Kuganda Tech, we build agricultural inclusion pipelines that respect the unique realities of smallholder farmers across East Africa.
        </p>
      </section>

      {/* Main Mission Section */}
      <section className="bg-white border-2 border-border-earth rounded-[40px] p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 text-primary rounded-xl">
              <Sprout size={24} />
            </div>
            <h2 className="font-extrabold text-2xl md:text-3xl text-dark tracking-tight leading-none">
              {t.aboutKuganda}
            </h2>
          </div>
          
          <p className="text-zinc-700 text-xs md:text-sm leading-relaxed whitespace-pre-line">
            {t.aboutDesc}
          </p>

          <p className="text-zinc-700 text-xs md:text-sm leading-relaxed">
            By analyzing local district micro-climates, soil compositions, and crop histories, our risk assessment models qualify farmers for micro-loans without high collateral demands, ensuring smallholder producers have funds when inputs are needed most.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 size={18} className="text-primary mt-0.5" />
              <div>
                <span className="text-xs font-bold text-dark block">Harvest-backed repayment cycles</span>
                <span className="text-[10px] text-muted-earth">Pay only after you sell your crops.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 size={18} className="text-primary mt-0.5" />
              <div>
                <span className="text-xs font-bold text-dark block">Zero physical paperwork required</span>
                <span className="text-[10px] text-muted-earth">Fully digital or offline-cached.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 size={18} className="text-primary mt-0.5" />
              <div>
                <span className="text-xs font-bold text-dark block">Accessible retro SMS simulator</span>
                <span className="text-[10px] text-muted-earth">Farming advisories via basic cell service.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 size={18} className="text-primary mt-0.5" />
              <div>
                <span className="text-xs font-bold text-dark block">Offline cache registration saving</span>
                <span className="text-[10px] text-muted-earth">Apply deep in fields without edge network.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-cream rounded-3xl p-6 border border-border-earth space-y-6">
          <h3 className="font-extrabold text-lg text-dark flex items-center gap-2">
            <Sparkles size={18} className="text-primary" />
            <span>Community Metrics</span>
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <Users size={20} />
              </div>
              <div>
                <span className="text-[10px] text-muted-earth uppercase font-mono font-bold block">Smallholder Farmers Served</span>
                <span className="text-sm font-extrabold text-dark block">50,000+ Active Members</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <Award size={20} />
              </div>
              <div>
                <span className="text-[10px] text-muted-earth uppercase font-mono font-bold block">Field Trust Rating</span>
                <span className="text-sm font-extrabold text-dark block">98.4% Customer Retention</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <HeartHandshake size={20} />
              </div>
              <div>
                <span className="text-[10px] text-muted-earth uppercase font-mono font-bold block">Corporate Partners</span>
                <span className="text-sm font-extrabold text-dark block">MTN, Airtel, &amp; Regional Co-Ops</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* East African Footprint Map/Layout Section */}
      <section className="bg-white border border-border-earth rounded-[30px] p-6 md:p-10 shadow-sm space-y-6">
        <div className="max-w-xl">
          <h3 className="font-extrabold text-xl text-dark">Our Operational Areas</h3>
          <p className="text-xs text-muted-earth mt-1">Driving regional growth through localized risk assessment frameworks.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 border border-border-earth rounded-2xl bg-cream/10 space-y-3">
            <span className="text-xs font-mono font-extrabold text-primary bg-primary/10 px-2.5 py-1 rounded-full uppercase">🇺🇬 Central &amp; East Uganda</span>
            <p className="text-xs text-zinc-600">Headquartered in Jinja. Serving districts like Iganga, Mbale, and Kamuli with harvest-backed coffee and maize programs.</p>
            <div className="flex justify-between items-center text-[10px] text-muted-earth font-bold">
              <span>Active Coffee Cooperatives: 34</span>
              <span>Rate: 99.2%</span>
            </div>
          </div>

          <div className="p-5 border border-border-earth rounded-2xl bg-cream/10 space-y-3">
            <span className="text-xs font-mono font-extrabold text-amber-600 bg-amber-600/10 px-2.5 py-1 rounded-full uppercase">🇰🇪 Rift Valley, Kenya</span>
            <p className="text-xs text-zinc-600">Empowering tea and cereal smallholders around Eldoret and Nakuru using automated M-Pesa dispersal and verification channels.</p>
            <div className="flex justify-between items-center text-[10px] text-muted-earth font-bold">
              <span>Tea Union Members: 12,400</span>
              <span>Rate: 97.8%</span>
            </div>
          </div>

          <div className="p-5 border border-border-earth rounded-2xl bg-cream/10 space-y-3">
            <span className="text-xs font-mono font-extrabold text-zinc-500 bg-zinc-500/10 px-2.5 py-1 rounded-full uppercase">🇷🇼 Southern Province, Rwanda</span>
            <p className="text-xs text-zinc-600">Providing small fertilizer and potato crop cycles. Built on absolute offline-first caching supporting distant mountain slopes.</p>
            <div className="flex justify-between items-center text-[10px] text-muted-earth font-bold">
              <span>Potato Co-Ops: 12</span>
              <span>Rate: 98.1%</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
