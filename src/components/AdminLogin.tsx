import React, { useState } from 'react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
}

export default function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Parse administrative node list from localStorage cache
    const currentAdmins = JSON.parse(localStorage.getItem('kuganda_admins') || '[]');
    let adminsList = currentAdmins;
    
    if (adminsList.length === 0) {
      adminsList = [
        { id: 'admin-1', username: 'admin', password: 'admin1234', name: 'Main Admin', isActive: true, role: 'admin', createdAt: new Date().toISOString() }
      ];
      localStorage.setItem('kuganda_admins', JSON.stringify(adminsList));
    }

    const matchedAdmin = adminsList.find(
      (a: any) => a.username.trim().toLowerCase() === username.trim().toLowerCase() && a.password === password
    );

    if (matchedAdmin) {
      if (!matchedAdmin.isActive) {
        setError('This administrative node access has been deactivated by cluster supervisors.');
      } else {
        onLoginSuccess();
      }
    } else {
      setError('Invalid username or password credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0F2015] flex flex-col justify-center items-center font-sans p-6 text-white relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#1B6B3A]/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#F5A623]/20 rounded-full blur-3xl" />
      
      <div className="w-full max-w-md bg-white text-dark rounded-[32px] p-8 md:p-10 shadow-2xl border border-border-earth/30 relative z-10">
        <div className="text-center mb-8">
          <div className="h-14 w-14 bg-[#1B6B3A] rounded-2xl flex items-center justify-center mx-auto shadow-md mb-4">
            <span className="text-white font-extrabold text-2xl">K</span>
          </div>
          <h2 className="font-serif font-black text-2xl text-[#1B6B3A]">Kuganda Backend</h2>
          <p className="text-[10px] text-muted-earth font-extrabold uppercase tracking-widest font-mono mt-1">
            🔐 Closed Audit Node
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-xs font-bold p-3.5 rounded-xl text-center">
              ⚠️ {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">
              Control Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. admin"
              className="w-full h-12 px-4 bg-cream/30 border-2 border-border-earth rounded-2xl text-xs font-semibold focus:outline-none focus:border-[#1B6B3A] focus:ring-2 focus:ring-[#1B6B3A]/20 text-dark"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">
              Secure Key Pass
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-12 px-4 bg-cream/30 border-2 border-border-earth rounded-2xl text-xs font-semibold focus:outline-none focus:border-[#1B6B3A] focus:ring-2 focus:ring-[#1B6B3A]/20 text-dark"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-[#1B6B3A] hover:bg-[#1B6B3A]/95 text-white font-black text-xs uppercase tracking-widest rounded-2xl cursor-pointer shadow-md transition-all active:scale-[0.98] mt-2"
          >
            Authenticate Node
          </button>
        </form>

        <div className="mt-8 text-center border-t border-border-earth/40 pt-4 flex justify-between items-center text-[10px] text-muted-earth font-black uppercase font-mono">
          <span>PORT: SECURED</span>
          <button 
            type="button" 
            onClick={() => { window.location.hash = ''; window.location.reload(); }}
            className="text-[#1B6B3A] hover:underline cursor-pointer"
          >
            &larr; Exit to Public Website
          </button>
        </div>
      </div>
    </div>
  );
}
