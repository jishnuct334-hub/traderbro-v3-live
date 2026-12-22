import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, X, Sparkles } from 'lucide-react';

export default function AvatarBubble({ message, speechLang = 'ml-IN', speakLabel = 'Speak', stopLabel = 'Stop' }) {
  const [open, setOpen] = useState(true);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const toggleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(message);
    u.lang = speechLang;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 flex items-end gap-2.5">
      {open && (
        <div className="bg-[#112240] border border-[#00B4D8]/40 rounded-2xl rounded-br-none p-3 max-w-[250px] shadow-2xl relative">
          <button onClick={() => setOpen(false)} className="absolute -top-2 -left-2 bg-gray-800 rounded-full p-1 text-gray-300">
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-1 text-[#00B4D8] text-xs font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TraderBro AI</span>
          </div>
          <p className="text-xs text-gray-200">{message}</p>
          <button
            onClick={toggleSpeak}
            className="mt-2 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 flex items-center gap-1"
          >
            {speaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{speaking ? stopLabel : speakLabel}</span>
          </button>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className={`w-16 h-16 rounded-full border-2 border-[#00B4D8] overflow-hidden bg-[#112240] ${speaking ? 'ring-4 ring-[#00B4D8]/50' : ''}`}
      >
        <img src="/avatar.png" alt="TraderBro AI" className="w-full h-full object-cover object-top" />
      </button>
    </div>
  );
}
