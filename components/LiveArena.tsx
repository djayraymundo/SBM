
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

const LiveArena: React.FC = () => {
  const [commentary, setCommentary] = useState<string>("Waiting for match initialization...");
  const [isLoadingCommentary, setIsLoadingCommentary] = useState(false);
  // Fix: Use ReturnType<typeof setInterval> instead of NodeJS.Timeout to avoid namespace error in browser environment
  const commentaryIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchAICommentary = async () => {
    try {
      setIsLoadingCommentary(true);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "You are a professional high-energy Sabong announcer. Give me a 1-sentence intense update about an ongoing fight between 'Red Dragon' (Meron) and 'Blue Thunder' (Wala). Make it feel live and urgent.",
      });
      setCommentary(response.text || "The roosters are squaring up! Tension is high in the arena!");
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setIsLoadingCommentary(false);
    }
  };

  useEffect(() => {
    fetchAICommentary();
    commentaryIntervalRef.current = setInterval(fetchAICommentary, 15000);
    return () => {
      if (commentaryIntervalRef.current) clearInterval(commentaryIntervalRef.current);
    };
  }, []);

  return (
    <div className="relative group overflow-hidden rounded-2xl shadow-2xl border border-slate-800 bg-black aspect-video">
      {/* Video Placeholder */}
      <img 
        src="https://picsum.photos/1200/675?grayscale&blur=2" 
        className="w-full h-full object-cover opacity-60" 
        alt="Arena Background" 
      />
      
      {/* Overlay: Live Indicator */}
      <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-red-600 rounded-full shadow-lg shadow-red-900/40">
        <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
        <span className="text-[10px] font-black tracking-widest text-white uppercase">LIVE STREAM</span>
      </div>

      {/* Overlay: Viewers */}
      <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-lg border border-white/10">
        <svg className="w-3.5 h-3.5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
        <span className="text-[10px] font-bold text-slate-200">12,842</span>
      </div>

      {/* Center Action */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
            <div className="mb-4 inline-block px-6 py-2 bg-amber-500 rounded-full text-black font-black italic transform -skew-x-12 shadow-xl shadow-amber-900/50">
                FIGHT #024 - ONGOING
            </div>
            <div className="flex items-center gap-12">
                <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full border-4 border-red-500 p-1 mb-2 bg-slate-900">
                        <img src="https://picsum.photos/100/100?random=1" className="w-full h-full rounded-full object-cover" alt="Meron" />
                    </div>
                    <span className="text-lg font-black text-red-500 drop-shadow-lg">RED DRAGON</span>
                </div>
                <div className="text-5xl font-black text-white italic transform skew-x-12 opacity-80">VS</div>
                <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full border-4 border-blue-500 p-1 mb-2 bg-slate-900">
                        <img src="https://picsum.photos/100/100?random=2" className="w-full h-full rounded-full object-cover" alt="Wala" />
                    </div>
                    <span className="text-lg font-black text-blue-500 drop-shadow-lg">BLUE THUNDER</span>
                </div>
            </div>
        </div>
      </div>

      {/* Bottom: Commentary Bar */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-6 pt-12">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex items-center gap-4">
            <div className={`p-2 rounded-lg bg-amber-500/20 text-amber-500 ${isLoadingCommentary ? 'animate-pulse' : ''}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            </div>
            <p className="text-slate-200 text-sm font-medium leading-relaxed italic">
                "{commentary}"
            </p>
        </div>
      </div>
    </div>
  );
};

export default LiveArena;
