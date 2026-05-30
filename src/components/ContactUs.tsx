import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, StorageService } from '../data';
import { Mail, Phone, MapPin, Send, MessageSquare, Check, Users } from 'lucide-react';

interface ContactUsProps {
  language: Language;
}

export default function ContactUs({ language }: ContactUsProps) {
  const t = TRANSLATIONS[language];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');
  const [district, setDistrict] = useState('');
  const [coopName, setCoopName] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    setTimeout(() => {
      // Package the inquiry
      const newInquiry = {
        id: 'inq-' + Math.random().toString(36).substr(2, 9),
        name,
        phone,
        message: msg,
        district,
        coopName: coopName || 'Independent Farmer',
        createdAt: new Date().toISOString(),
        status: 'Pending Review'
      };

      // Read current inquiries
      const curInqs = StorageService.get<any[]>('kuganda_inquiries');
      curInqs.push(newInquiry);
      StorageService.set('kuganda_inquiries', curInqs);

      setFeedback('📬 Thank you! Your inquiry was saved safely on device. Kuganda Field Agent will call your phone soon.');
      setName('');
      setPhone('');
      setMsg('');
      setDistrict('');
      setCoopName('');
      setSubmitting(false);

      setTimeout(() => setFeedback(''), 5000);
    }, 1200);
  };

  return (
    <div className="grainy-bg min-h-screen py-10 px-4 sm:px-8 max-w-7xl mx-auto space-y-12 animate-fade-in">
      
      {/* Title block */}
      <section className="text-center max-w-3xl mx-auto space-y-3">
        <span className="bg-primary/10 text-primary text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest font-mono">
          💬 Field Communications
        </span>
        <h1 className="font-extrabold text-3xl md:text-5xl text-dark tracking-tight leading-none">
          Contact Our <span className="text-primary">Field Support Agents</span>
        </h1>
        <p className="text-xs md:text-sm text-zinc-600 max-w-xl mx-auto font-medium">
          Have an agricultural cooperative or district union that needs input financing? Drop us a prompt or reach out directly.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact info details */}
        <div className="lg:col-span-5 bg-white border-2 border-border-earth p-8 rounded-[30px] shadow-sm space-y-8">
          <div>
            <h3 className="font-extrabold text-2xl text-dark">Kuganda Headquarters</h3>
            <p className="text-xs text-muted-earth mt-1">Visit our administrative centers or make a direct smartphone inquiry call.</p>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-11 w-11 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <Phone size={22} className="text-primary" />
              </div>
              <div>
                <span className="text-[10px] text-muted-earth uppercase font-bold tracking-wide block">Phone Hotline Support</span>
                <span className="text-xs font-extrabold text-dark block leading-snug">+256 772 123456 (Uganda Center)</span>
                <span className="text-[10px] text-primary font-bold">Available Mon - Sat, 7:00 AM - 6:00 PM</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-11 w-11 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <Mail size={22} className="text-primary" />
              </div>
              <div>
                <span className="text-[10px] text-muted-earth uppercase font-bold tracking-wide block">Corporate &amp; NGO Support</span>
                <span className="text-xs font-extrabold text-dark block leading-snug">support@kugandatech.com</span>
                <span className="text-[10px] text-muted-earth block font-medium">Expected response within 2 working hours</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-11 w-11 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <MapPin size={22} className="text-primary" />
              </div>
              <div>
                <span className="text-[10px] text-muted-earth uppercase font-bold tracking-wide block">Main Regional Offices</span>
                <span className="text-xs font-extrabold text-dark block leading-snug">Plot 14 Nile Crescent Road, Jinja, Uganda</span>
                <span className="text-[10px] text-muted-earth block font-medium">Near the Source of the River Nile</span>
              </div>
            </div>
          </div>

          <div className="border-t border-border-earth pt-6">
            <h4 className="font-bold text-xs text-dark mb-2">District Representation</h4>
            <div className="space-y-2 text-[11px] text-zinc-600 font-bold">
              <div className="flex justify-between">
                <span>📍 Iganga District Union</span>
                <span className="text-primary">Agent Namukasa</span>
              </div>
              <div className="flex justify-between">
                <span>📍 Nakuru Cereal Depot</span>
                <span className="text-primary">Agent Mwangi</span>
              </div>
              <div className="flex justify-between">
                <span>📍 Rwanda Potato Co-Op</span>
                <span className="text-primary">Agent Gasana</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Contact Form */}
        <div className="lg:col-span-7 bg-white border-2 border-border-earth p-8 rounded-[30px] shadow-sm relative overflow-hidden">
          <div className="mb-6">
            <h3 className="font-extrabold text-2xl text-dark">Submit Cooperative Inquiry</h3>
            <p className="text-xs text-muted-earth mt-1">Want a localized credit agent to schedule a visit to your farming group or processing facilities?</p>
          </div>

          {feedback && (
            <div className="mb-6 p-4 bg-primary/10 border border-primary text-primary text-xs font-bold rounded-xl text-center shadow-inner animate-pulse flex items-center justify-center gap-2">
              <Check size={16} />
              <span>{feedback}</span>
            </div>
          )}

          <form onSubmit={handleSubmitContact} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-dark flex items-center gap-1">Full Name <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Juliet Namukasa"
                  className="w-full h-11 px-3 bg-cream/50 border-2 border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none transition-colors"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-dark flex items-center gap-1">Phone Number (MTN/Airtel/M-Pesa) <span className="text-red-600">*</span></label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0772 111222"
                  className="w-full h-11 px-3 bg-cream/50 border-2 border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-dark flex items-center gap-1">District / Sub-County <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="e.g. Iganga, Nakuru"
                  className="w-full h-11 px-3 bg-cream/50 border-2 border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none transition-colors"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-dark">Cooperative Name (Optional)</label>
                <input
                  type="text"
                  value={coopName}
                  onChange={(e) => setCoopName(e.target.value)}
                  placeholder="e.g. Bugiri Maize Union"
                  className="w-full h-11 px-3 bg-cream/50 border-2 border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1 border-t border-dashed border-border-earth pt-2">
              <label className="text-xs font-bold text-dark flex items-center gap-1">Inquiry Details &amp; Request <span className="text-red-600">*</span></label>
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                rows={4}
                placeholder="Describe your agricultural needs, crop type, acreage, total members requiring input loans, or general concerns..."
                className="w-full p-3 bg-cream/50 border-2 border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none resize-none transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 bg-primary hover:bg-primary-dark text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Send size={14} />
              <span>{submitting ? 'Transmitting Securely...' : 'Submit Cooperative Inquiry'}</span>
            </button>
          </form>
        </div>

      </section>

    </div>
  );
}
