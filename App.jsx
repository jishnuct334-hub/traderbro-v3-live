import React, { useState, useEffect } from 'react';
import { TrendingUp, BarChart3, BookOpen, MessageSquare, Upload, Globe, CheckCircle2, ShieldCheck } from 'lucide-react';
import { LANGUAGES, TRANSLATIONS } from './data/translations';
import { COURSE_MODULES } from './data/courses';
import LiveChart from './components/LiveChart';
import AvatarBubble from './components/AvatarBubble';

export default function App() {
  const [lang, setLang] = useState('ml');
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState('home');
  const [indices, setIndices] = useState([
    { symbol: 'NIFTY 50', price: 24852.4, changePct: 0.84, up: true },
    { symbol: 'BANK NIFTY', price: 52410.15, changePct: 1.12, up: true },
    { symbol: 'SENSEX', price: 81620.8, changePct: -0.21, up: false }
  ]);
  const [balance, setBalance] = useState(100000);
  const [completed, setCompleted] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([{ sender: 'ai', text: 'Ask TraderBro AI about charts, EMA, or courses.' }]);
  const [chartBase64, setChartBase64] = useState(null);
  const [chartReport, setChartReport] = useState('');

  const langObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    const fetchMarket = async () => {
      try {
        const res = await fetch('/api/market');
        if (res.ok) {
          const data = await res.json();
          if (data?.indices) setIndices(data.indices);
        }
      } catch {}
    };
    fetchMarket();
    const id = setInterval(fetchMarket, 4000);
    return () => clearInterval(id);
  }, []);

  const handleChartUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = String(reader.result).split(',')[1] || null;
      setChartBase64(base64);
    };
    reader.readAsDataURL(file);
  };

  const analyzeChart = async () => {
    setChartReport('Analyzing...');
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: 'Analyze this candlestick chart for educational study.', lang, imageBase64: chartBase64 })
      });
      const data = await res.json();
      setChartReport(data.reply || 'Done.');
    } catch {
      setChartReport('Unable to reach /api/ai.');
    }
  };

  const sendChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput;
    setMessages((m) => [...m, { sender: 'user', text: q }]);
    setChatInput('');
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: q, lang })
      });
      const data = await res.json();
      setMessages((m) => [...m, { sender: 'ai', text: data.reply || 'No reply.' }]);
    } catch {
      setMessages((m) => [...m, { sender: 'ai', text: 'Network error.' }]);
    }
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-[#0A192F] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#112240] border border-gray-800 rounded-3xl p-6 text-center space-y-5">
          <img src="/avatar.png" alt="TraderBro" className="w-24 h-24 rounded-full mx-auto object-cover object-top border-2 border-[#00B4D8]" />
          <div>
            <h1 className="text-2xl font-extrabold">Trader<span className="text-[#10B981]">Bro</span> v3</h1>
            <p className="text-xs text-gray-400 mt-1">{t.subtitle}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-left">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`p-2.5 rounded-xl border text-xs flex justify-between items-center ${lang === l.code ? 'border-[#00B4D8] bg-[#00B4D8]/15' : 'border-gray-700'}`}
              >
                <span>{l.native}</span>
                {lang === l.code && <CheckCircle2 className="w-4 h-4 text-[#10B981]" />}
              </button>
            ))}
          </div>
          <button onClick={() => setLoggedIn(true)} className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00B4D8] to-[#10B981] text-[#0A192F] font-bold text-sm">
            {t.loginBtn}
          </button>
          <p className="text-[11px] text-gray-500 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" /> Educational & Paper Trading Only
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A192F] text-white pb-24">
      <header className="sticky top-0 z-30 bg-[#0A192F]/90 backdrop-blur border-b border-gray-800 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src="/avatar.png" alt="TB" className="w-8 h-8 rounded-full object-cover object-top border border-[#00B4D8]" />
          <span className="font-extrabold">Trader<span className="text-[#10B981]">Bro</span></span>
        </div>
        <button onClick={() => setLoggedIn(false)} className="text-xs px-3 py-1 rounded-lg bg-[#112240] border border-gray-700">
          {langObj.native}
        </button>
      </header>

      <main className="max-w-5xl mx-auto p-4 space-y-4">
        {tab === 'home' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {indices.map((idx) => (
                <div key={idx.symbol} className="bg-[#112240] border border-gray-800 rounded-2xl p-4">
                  <div className="text-xs text-gray-400">{idx.symbol}</div>
                  <div className="text-xl font-bold mt-1">{idx.price}</div>
                  <div className={`text-xs mt-1 ${idx.up ? 'text-[#10B981]' : 'text-red-400'}`}>{idx.changePct}%</div>
                </div>
              ))}
            </div>
            <LiveChart symbol="NIFTY 50" />
          </>
        )}

        {tab === 'chartAI' && (
          <div className="bg-[#112240] border border-gray-800 rounded-2xl p-5 space-y-4">
            <LiveChart symbol="BANK NIFTY" />
            <input type="file" accept="image/*" onChange={handleChartUpload} className="text-xs" />
            <button onClick={analyzeChart} className="px-4 py-2 rounded-xl bg-[#00B4D8] text-[#0A192F] font-bold text-sm">
              Analyze Chart with AI
            </button>
            {chartReport && <div className="bg-[#0A192F] p-3.5 rounded-xl text-xs text-gray-200">{chartReport}</div>}
          </div>
        )}

        {tab === 'paperTrade' && (
          <div className="bg-[#112240] border border-gray-800 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-xs text-gray-400">Virtual Balance</div>
                <div className="text-2xl font-extrabold text-[#10B981]">₹{balance.toLocaleString('en-IN')}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setBalance((b) => b + 650)} className="px-4 py-2 rounded-xl bg-[#10B981] text-[#0A192F] font-bold text-xs">BUY CALL</button>
                <button onClick={() => setBalance((b) => b - 350)} className="px-4 py-2 rounded-xl bg-red-500 text-white font-bold text-xs">BUY PUT</button>
              </div>
            </div>
            <LiveChart symbol="NIFTY 50" />
          </div>
        )}

        {tab === 'learn' && (
          <div className="space-y-3">
            {COURSE_MODULES.map((m) => (
              <div key={m.id} className="bg-[#112240] border border-gray-800 rounded-2xl p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <div className="font-bold text-sm">{m.title}</div>
                  <span className="text-[11px] text-[#00B4D8]">{m.level} • {m.duration}</span>
                </div>
                <p className="text-xs text-gray-300">{m.notes}</p>
                <button
                  onClick={() => setCompleted((c) => (c.includes(m.id) ? c : [...c, m.id]))}
                  className="text-xs px-3 py-1 rounded-lg bg-[#10B981]/20 text-[#10B981]"
                >
                  {completed.includes(m.id) ? '✓ Completed' : 'Mark Completed'}
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'aiChat' && (
          <div className="bg-[#112240] border border-gray-800 rounded-2xl p-4 space-y-3">
            <div className="h-72 overflow-y-auto space-y-2">
              {messages.map((m, i) => (
                <div key={i} className={`p-3 rounded-xl text-xs max-w-[85%] ${m.sender === 'ai' ? 'bg-[#0A192F]' : 'bg-[#00B4D8] text-[#0A192F] ml-auto'}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={sendChat} className="flex gap-2">
              <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="flex-1 bg-[#0A192F] border border-gray-700 rounded-xl px-3 py-2 text-xs" placeholder="Ask TraderBro AI..." />
              <button className="px-4 py-2 rounded-xl bg-[#10B981] text-[#0A192F] font-bold text-xs">Send</button>
            </form>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-[#112240] border-t border-gray-800 flex justify-around py-2 z-30">
        {[
          { id: 'home', label: t.home, icon: TrendingUp },
          { id: 'chartAI', label: t.chartAI, icon: Upload },
          { id: 'paperTrade', label: t.paperTrade, icon: BarChart3 },
          { id: 'learn', label: t.learn, icon: BookOpen },
          { id: 'aiChat', label: t.aiChat, icon: MessageSquare }
        ].map((item) => (
          <button key={item.id} onClick={() => setTab(item.id)} className={`flex flex-col items-center text-[10px] ${tab === item.id ? 'text-[#00B4D8]' : 'text-gray-400'}`}>
            <item.icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <AvatarBubble message={t.greeting} speechLang={langObj.speech} speakLabel={t.speak} stopLabel={t.stop} />
    </div>
  );
}
