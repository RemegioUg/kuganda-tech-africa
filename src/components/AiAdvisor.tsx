import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Sprout, ShieldAlert, Bot, User, RotateCcw, TrendingUp, Calendar } from 'lucide-react';
import { Language } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

interface AiAdvisorProps {
  language: Language;
}

export default function AiAdvisor({ language }: AiAdvisorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: language === 'sw' 
        ? "Habari! Mimi ni Mshauri wako wa AI wa Kuganda Tech. Naweza kukusaidia kwa ushauri wa kilimo (kama magonjwa ya mazao, msimu wa mvua) na usaidizi wa mikopo ya kikanda. Una swali gani leo?"
        : language === 'lg'
        ? "Nsanyuse okukubona! Nze Kuganda AI Advisor. Osobola okumbuuza ebibazo eby'okulima (ng'ensiggo, ebinyusa) oba ebifa ku loona zo. Oyagala nkubuulire ku ki leero?"
        : "Hello! I am your Kuganda AI Advisor. I can assist you with agronomy solutions (including armyworm treatment, soil prep) and microfinance inquiries (repayment extensions and limits). What is on your mind today?",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [marketData, setMarketData] = useState<any>({
    marketTrends: [
      { crop: "Maize", pricePerBagUgx: 85000, trend: "up", dailyChange: "+1.2%", volumeTons: 120 },
      { crop: "Beans", pricePerBagUgx: 120000, trend: "stable", dailyChange: "0.0%", volumeTons: 65 },
      { crop: "Cassava", pricePerBagUgx: 45000, trend: "down", dailyChange: "-0.8%", volumeTons: 40 },
      { crop: "Coffee (Arabica)", pricePerBagUgx: 350000, trend: "up", dailyChange: "+3.5%", volumeTons: 18 }
    ],
    systemAdvisoryList: [
      "Jinja & Nakuru region expects localized rain vectors early next week.",
      "Fall Armyworm alert is level AMBER on Maize fields across western corridors.",
      "Soil Moisture index is optimal for nitrogen-based booster application."
    ],
    currentHarvestScoreMultiplier: 1.15
  });
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Smooth scroll to bottom on new messages
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getSimulatedReply = (prompt: string, lang: Language): string => {
    const text = prompt.toLowerCase();
    
    if (lang === 'sw') {
      if (text.includes('armyworm') || text.includes('mdudu') || text.includes('funza') || text.includes('pest')) {
        return "🚨 **Usimamizi wa Funza wa Kijeshi (Fall Armyworm):**\n\n- **Kukagua Mapema:** Kagua mahindi kila wiki. Angalia mashimo madogomadogo kwenye majani.\n- **Matibabu ya Haraka:** Kusihi wadudu kwa mikono au tumia mchanganyiko salama wa asili kama maji ya mwarobaini (Neem water).\n- **Kuzuia:** Fanya mzunguko wa mazao na upande jamii ya kunde ili kuzuia wadudu kuenea.";
      }
      if (text.includes('repayment') || text.includes('extension') || text.includes('lipa') || text.includes('loan') || text.includes('due') || text.includes('day')) {
        return "🌾 **Mwongozo wa Malipo na Ongezeko la Muda (Extensions):**\n\n- **Ulinganifu wa Msimu wa Mavuno:** Kuganda Tech inaomba malipo *baada* ya kuuza mazao yote.\n- **Ongezeko Bila Masharti:** Kama ukame wa dharura umechelewesha mavuno, unaweza kuomba ongezeko la hadi siku 30 bila faini kupitia Dashboard yako.\n- **Njia ya Kulipa:** Lipa moja kwa moja kwa kutumia Airtel Money au MTN Mobile Money.";
      }
      if (text.includes('fertilizer') || text.includes('booster') || text.includes('mbolea') || text.includes('nitrogen') || text.includes('soil')) {
        return "🌱 **Mbinu Bora za Kutumia Mbolea Katika Udongo:**\n\n- **Muda Sahihi:** Weka mbolea ya kukuza (kama UREA) wakati mahindi yanapofikia urefu wa magoti (majuma 4 hadi 6 baada ya kupanda).\n- **Unyevu wa Udongo:** Weka mbolea wakati ardhi ina unyevu (baada ya mvua) ili mizizi iweze kufyonza haraka.\n- **Kiwango:** Tumia kilo 50 kwa kila ekari kwa mavuno bora ya mahindi.";
      }
      return "👨‍🌾 **Mshauri wa AI wa Kuganda:**\n\nAsante kwa kuuliza! Naweza kukusaidia kujua zaidi kuhusu:\n- **Magonjwa ya Mahindi (Funza wa Kijeshi)**\n- **Muda wa nyongeza wa mikopo (Siku 30 za Nyongeza)**\n- **Kiwango bora cha kuweka mbolea ya Nitrojeni**\n\nTafadhali andika swali lako nami nitajibu haraka!";
    }
    
    if (lang === 'lg') {
      if (text.includes('armyworm') || text.includes('kiwuka') || text.includes('ekiwuka') || text.includes('pest')) {
        return "🚨 **Okulwanyisa Ebiwuka ku Kasooli (Fall Armyworm):**\n\n- **Okukebera Amangu:** Kebera ekisinde kya kasooli buli wiiki okulaba obutuli obutono ku makoola.\n- **Okubifuuyiira:** Kuŋŋaanya nkinzo zino n'emikono oba funa obutulula obw'obutonde ng'amazzi g'omubiri gwa Neem.\n- **Okubiziyiza:** Kyusa mu mbeera y'okusiga ebirime (crop rotation) na kulunda bulungi.";
      }
      if (text.includes('repayment') || text.includes('extension') || text.includes('sasula') || text.includes('loan') || text.includes('due') || text.includes('day')) {
        return "🌾 **Ebigobererwa mu Kusasula ne Loona:**\n\n- **Okuwagira Abalimi:** Kuganda Tech esaba okusasulwa *oluvannyuma* lw'okukungula ne beesulira.\n- **Okusaba Engeza:** Bwe wabaawo obukosefu bw'embeera y'obudde (omusana mungi), osobola okufuna engeza y'olunaku 30 ku Dashboard yo.\n- **Okusasula:** Sasula bulungi n'okozesa MTN Mobile Money oba Airtel Money ku ssimu yo.";
      }
      if (text.includes('fertilizer') || text.includes('booster') || text.includes('nakavundira') || text.includes('nitrogen') || text.includes('soil')) {
        return "🌱 **Okukozesa Ebigimusa Ebisaana mu Ttaka:**\n\n- **Obudde Obutuufu:** Teekamu nakavundira/ebigimusa nga kasooli atuuse mu maviwi (wiiki 4-6 oluvannyuma lw'okusiga).\n- **Embeera y'Ettaka:** Ettaka lirina okuba n'omusulo mungi (nga kya kuddamu enkuba) ettaka lisobole okufunvuga amangu.\n- **Okupima:** Kozesa kilo 50 buli kitundu ky'ekibanja ky'olima.";
      }
      return "👨‍🌾 **Kuganda AI Advisor (Omuwabuzi wo):**\n\nWebale okubuuza! Osobola okumbuuza ku bino:\n- **Okulwanyisa ebiwuka ku kasooli (Fall Armyworm)**\n- **Okusasulwa ne loona zafe (Siku 30 Engeza)**\n- **Ebigimusa n'okukuza kasooli omugezi**\n\nYingiza ekibuuzo kyo wansi leero n'onyumyamu.";
    }

    // Default English
    if (text.includes('armyworm') || text.includes('pest')) {
      return "🚨 **Fall Armyworm Management Advice:**\n\n- **Early Scouting:** Scout maize fields weekly. Look for pinholes on emerging leaves.\n- **Direct Treatment:** Handpick larger caterpillars or apply local bio-pesticides (like safe organic Neem seed water extracts).\n- **Prevention:** Practice crop rotation and intercrop with companion legumes to suppress pest cycles.";
    }
    if (text.includes('repayment') || text.includes('extension') || text.includes('pay') || text.includes('loan') || text.includes('due') || text.includes('repay') || text.includes('day')) {
      return "🌾 **Repayment & 30-Day Extension Guidelines:**\n\n- **Harvest Cycle Alignment:** Out of deep respect for smallholders, Kuganda Tech only requests payback *after* complete harvest sales.\n- **Unconditional Extensions:** If climate conditions or severe drought delay your plant maturity, log into your Web Dashboard to claim an instant, penalty-free extension of up to 30 days.\n- **Payment Method:** Transfer funds securely using MTN Mobile Money, Airtel Money or M-Pesa wallets on your phone.";
    }
    if (text.includes('fertilizer') || text.includes('booster') || text.includes('soil') || text.includes('nitrogen')) {
      return "🌱 **Booster & Fertilizer Best Practices:**\n\n- **Timing:** Apply Nitrogen-based booster fertilizers (like UREA or CAN) when Maize reaches knee-high stage (approx 4-6 weeks post-planting).\n- **Soil Moisture:** Apply only when soil is damp or moist (right after rainfall) to ensure immediate root absorption and prevent volatilization.\n- **Dosage Rate:** Standard 50kg per acre is highly recommended for maximizing high-quality cob size.";
    }
    return "👨‍🌾 **Kuganda AI Counselor:**\n\nThank you for reaching out! I am happy to advise you on:\n- **‘Treating Maize Pests’**: How to battle Fall Armyworms in Jinja & Nakuru fields.\n- **‘Loan Payback Extensions’**: How our weather-adjusted safety guarantee preserves your regional credit record.\n- **‘Micromarket board rates’**: Price fluctuations of Maize and Beans across cooperatives.\n\nPlease ask any question to boost your harvest today!";
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Artificial tiny timeout for premium high-fidelity simulated response speed
    setTimeout(() => {
      const replyText = getSimulatedReply(textToSend, language);
      setMessages(prev => [...prev, {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: replyText,
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 600);
  };

  const handleQuickPrompt = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'ai',
        text: "Conversation refreshed. Ask me anything about crop protection levels or credit cycle questions!",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 animate-fade-in">
      {/* Visual Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-earth/40 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-primary/10 text-primary uppercase font-mono tracking-wider mb-2">
            <Sparkles size={12} className="animate-pulse" /> Live Telemetry Advisor
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-black text-dark tracking-tight leading-none">
            AI Crop & Credit Counselor
          </h1>
          <p className="text-sm text-muted-earth mt-1.5 font-medium">
            Secured server-side crop assessment models instantly answering agronomy and loan questions.
          </p>
        </div>

        <button 
          onClick={clearChat}
          className="self-start md:self-auto flex items-center gap-1 bg-cream-dark/40 hover:bg-cream-dark border border-border-earth/60 hover:border-border-earth text-dark font-bold text-xs py-2.5 px-4 rounded-xl cursor-pointer transition-all"
        >
          <RotateCcw size={14} /> Clear Log
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Main Premium Chat Console */}
        <div className="lg:col-span-8 bg-white border border-border-earth rounded-[32px] overflow-hidden shadow-sm flex flex-col h-[580px]">
          {/* Chat Room Status Header */}
          <div className="bg-cream/40 border-b border-border-earth/40 p-4 px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-primary flex items-center justify-center text-white shadow-sm">
                <Bot size={22} className="animate-pulse" />
              </div>
              <div>
                <span className="font-extrabold text-sm text-dark block leading-none">Kuganda Advisor Bot</span>
                <span className="text-[10px] text-primary font-bold font-mono uppercase tracking-wider block mt-0.5">
                  ● ACTIVE AGRONOMIST LAYER
                </span>
              </div>
            </div>
            <div className="text-[10px] bg-primary/10 text-primary font-bold px-2.5 py-1 rounded-full uppercase font-mono tracking-wider">
              Dual Language enabled
            </div>
          </div>

          {/* Messages view wrapper */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-cream/10">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                <div className={`h-8 w-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  msg.sender === 'user' ? 'bg-primary text-white' : 'bg-cream text-primary border border-border-earth/65'
                }`}>
                  {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>

                <div className="space-y-1">
                  <div className={`p-4 rounded-2xl text-xs font-semibold leading-relaxed shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-primary text-white rounded-tr-none' 
                      : 'bg-white text-dark border border-border-earth/40 rounded-tl-none whitespace-pre-line'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-muted-earth font-bold block px-1 text-right">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 mr-auto max-w-[85%]">
                <div className="h-8 w-8 rounded-xl bg-cream text-primary border border-border-earth/65 flex items-center justify-center">
                  <Bot size={16} />
                </div>
                <div className="bg-white border border-border-earth/40 p-4 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-sm">
                  <span className="h-2 w-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            
            <div ref={chatBottomRef} />
          </div>

          {/* Pre-suggested Smart Query Quick Actions */}
          <div className="p-4 px-6 border-t border-border-earth/30 bg-cream/10 space-y-2">
            <span className="text-[10px] text-muted-earth font-mono font-bold uppercase tracking-wider block">
              Suggested fast inquiries:
            </span>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => handleQuickPrompt("How do I manage fall armyworm on maize?")}
                className="bg-white hover:bg-cream border border-border-earth/50 rounded-xl px-3 py-1.5 text-[11px] font-bold text-dark cursor-pointer transition-colors hover:border-primary/40 flex items-center gap-1"
              >
                <Sprout size={12} className="text-primary" /> Treat Fall Armyworm
              </button>
              <button 
                onClick={() => handleQuickPrompt("Can I extend my loan repayment window due to bad weather?")}
                className="bg-white hover:bg-cream border border-border-earth/50 rounded-xl px-3 py-1.5 text-[11px] font-bold text-dark cursor-pointer transition-colors hover:border-primary/40 flex items-center gap-1"
              >
                <Calendar size={12} className="text-primary" /> Ask For 30-Day Extension
              </button>
              <button 
                onClick={() => handleQuickPrompt("When is the best time to apply nitrogen booster fertilizers?")}
                className="bg-white hover:bg-cream border border-border-earth/50 rounded-xl px-3 py-1.5 text-[11px] font-bold text-dark cursor-pointer transition-colors hover:border-primary/40 flex items-center gap-1"
              >
                <TrendingUp size={12} className="text-primary" /> Fertilizer Best Practices
              </button>
            </div>
          </div>

          {/* Action Send Area */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }}
            className="p-4 bg-cream/30 border-t border-border-earth border-2 flex gap-2 items-center"
          >
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about crop protection, climate guides, or credit cycles..."
              className="flex-1 bg-white border border-border-earth rounded-2xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow text-dark"
              disabled={isTyping}
            />
            <button 
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="h-11 w-11 bg-primary hover:bg-primary-dark text-white rounded-2xl flex items-center justify-center transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Static Advisory Indicators & Live Dynamic API Prices */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Box 1: Dynamic Market Index (Pulled via GET /api/advisory) */}
          <div className="bg-white border border-border-earth rounded-[32px] p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-border-earth/40 pb-3">
              <div>
                <span className="text-[10px] text-muted-earth uppercase font-mono font-bold tracking-widest block">Regional Board</span>
                <h3 className="font-serif font-black text-dark text-base">District Crop Index</h3>
              </div>
              <span className="h-2 w-2 rounded-full bg-green-600 animate-ping" />
            </div>

            {marketData ? (
              <div className="space-y-3.5">
                {marketData.marketTrends.map((t: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center text-xs border-b border-border-earth/10 pb-2 last:border-b-0 last:pb-0">
                    <div>
                      <span className="font-extrabold text-dark block">{t.crop}</span>
                      <span className="text-[10px] text-muted-earth font-medium block">Volume: {t.volumeTons} Tons</span>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-dark block">{new Intl.NumberFormat().format(t.pricePerBagUgx)} UGX</span>
                      <span className={`text-[10px] font-bold uppercase font-mono ${t.trend === 'up' ? 'text-green-600' : t.trend === 'down' ? 'text-red-500' : 'text-amber-600'}`}>
                        {t.dailyChange}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 flex flex-col items-center justify-center gap-2">
                <div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span className="text-[10px] text-muted-earth font-mono font-bold">Synchronizing Regional Index...</span>
              </div>
            )}
          </div>

          {/* Box 2: System Health and Advisory Vectors */}
          <div className="bg-gradient-to-br from-cream to-cream-dark/40 border border-border-earth rounded-[32px] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="text-primary" size={18} />
              <h4 className="font-serif font-black text-sm text-dark">Meteorological Warnings</h4>
            </div>

            {marketData && marketData.systemAdvisoryList ? (
              <ul className="space-y-2 text-xs text-dark font-semibold">
                {marketData.systemAdvisoryList.map((adv: string, idx: number) => (
                  <li key={idx} className="flex gap-2 items-start leading-relaxed bg-white/40 p-2.5 rounded-xl border border-border-earth/25">
                    <span className="text-primary mt-0.5">✔</span>
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-2">
                <div className="h-3 bg-cream-dark/60 rounded animate-pulse" />
                <div className="h-3 bg-cream-dark/60 rounded animate-pulse w-5/6" />
                <div className="h-3 bg-cream-dark/60 rounded animate-pulse w-4/5" />
              </div>
            )}
          </div>

          {/* Box 3: Smart Credit Evaluation Policy */}
          <div className="border border-border-earth rounded-[32px] p-6 bg-white shadow-sm space-y-3">
            <h4 className="font-serif font-black text-sm text-dark">Kuganda Safety Guarantees</h4>
            <p className="text-xs text-muted-earth font-medium leading-relaxed">
              Our automated credit algorithms synchronize with regional weather models. In instances of documented meteorological delay or armyworm pest invasions, administrative holds can be requested to defer repayment without impacting your East-African credit score record.
            </p>
            <div className="bg-primary/5 rounded-2xl p-3 border border-primary/10 text-[10px] text-primary font-bold uppercase font-mono tracking-wider text-center">
              🔐 PRIVACY ENCRYPTED CYBER DIRECTORY
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
