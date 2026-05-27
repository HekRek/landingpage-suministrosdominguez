import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, CheckCircle, Wifi, Battery, Zap } from "lucide-react";

interface PhoneMockupProps {
  onUnlockQuiz: () => void;
  isUnlocked: boolean;
  lang?: "es" | "en" | "ar";
}

const YOUTUBE_EMBED_URL = "https://www.youtube.com/embed/3e0zuGgxMqk?autoplay=1&mute=1";

export default function PhoneMockup({ onUnlockQuiz, isUnlocked, lang = "es" }: PhoneMockupProps) {
  const [progress, setProgress] = useState(0);
  const [hasTriggeredUnlock, setHasTriggeredUnlock] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  // Video de 43 segundos - al 100% se desbloquea el cuestionario
  const DURATION_SECONDS = 43;
  
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (isPlaying && progress < 100) {
      intervalId = setInterval(() => {
        setProgress(prev => {
          const increment = 100 / (DURATION_SECONDS * 10); // 10 updates per second
          const next = Math.min(prev + increment, 100);
          if (next >= 100 && !hasTriggeredUnlock) {
            setHasTriggeredUnlock(true);
            onUnlockQuiz();
          }
          return next;
        });
      }, 100); // Update every 100ms for smooth animation
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying, hasTriggeredUnlock, onUnlockQuiz]);

  const restartVideo = () => {
    setProgress(0);
    setHasTriggeredUnlock(false);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const skipVideoAndUnlock = () => {
    setProgress(100);
    if (!hasTriggeredUnlock) {
      setHasTriggeredUnlock(true);
      onUnlockQuiz();
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto" id="phone-player-widget">
      <div className="relative w-80 h-[600px] bg-slate-950 rounded-[50px] p-3.5 shadow-2xl border-4 border-slate-900 focus-within:ring-4 focus-within:ring-brand-cyan/20 transition-all duration-300 transform hover:scale-[1.01]" id="iphone-mockup-frame">
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-45 flex items-center justify-between px-3.5">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-800" />
          <div className="flex gap-1 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan/80 animate-pulse" />
            <div className="w-6 h-1 rounded-sm bg-neutral-800" />
          </div>
        </div>

        <div className="absolute -left-1.5 top-24 w-1 h-10 bg-neutral-700 rounded-r" />
        <div className="absolute -left-1.5 top-36 w-1 h-12 bg-neutral-700 rounded-r" />
        <div className="absolute -left-1.5 top-52 w-1 h-12 bg-neutral-700 rounded-r" />
        <div className="absolute -right-1.5 top-32 w-1 h-16 bg-neutral-700 rounded-l" />

        <div className="relative w-full h-full bg-neutral-950 rounded-[38px] overflow-hidden flex flex-col justify-between border border-neutral-800">
          
          <div className="flex justify-between items-center px-6 pt-3 text-white text-[10px] font-mono select-none z-40 bg-gradient-to-b from-black/80 to-transparent">
            <span>19:82</span>
            <div className="flex items-center gap-1.5 pt-0.5">
              <Wifi className="w-3 h-3 text-white" />
              <span className="text-[9px] font-bold">5G</span>
              <Battery className="w-4.5 h-3 text-white" />
            </div>
          </div>

          <iframe
            src={YOUTUBE_EMBED_URL}
            className="absolute inset-0 w-full h-full border-0 rounded-[38px] bg-neutral-950 z-20"
            allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="YouTube Shorts - Suministros Domínguez"
            id="mockup-iframe-tag"
          />

          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-10" />

          {/* Barra de progreso con porcentaje */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm py-3 px-4 z-30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono text-brand-cyan font-bold">
                {lang === "ar" ? "التقدم" : lang === "en" ? "Progress" : "Progreso"}
              </span>
              <span className="text-[10px] font-mono text-white font-bold">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-brand-cyan to-cyan-400 transition-all duration-100 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 w-full px-4 text-center">
        {isUnlocked ? (
          <div className="flex items-center justify-center gap-2 bg-emerald-50 text-emerald-800 text-xs px-3 py-2 rounded-xl border border-emerald-200 shadow-sm" id="unlock-badge-container">
            <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
            <span className="font-semibold">{lang === "ar" ? "تم فتح كويز الخصم بالأسفل!" : lang === "en" ? "Discount Quiz Unlocked Below!" : "¡Quiz de Descuento Desbloqueado debajo!"}</span>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="text-[11px] text-neutral-500 font-mono tracking-wide">
              {progress < 100 ? (lang === "ar" ? `شاهد الفيديو (${Math.round(progress)}%)` : lang === "en" ? `Watch video (${Math.round(progress)}%)` : `Visualizando video (${Math.round(progress)}%)`) : (lang === "ar" ? "جاري المعالجة..." : lang === "en" ? "Processing..." : "Procesando...")}
            </div>
            
            <button 
              onClick={skipVideoAndUnlock}
              className="text-xs text-brand-cyan hover:text-brand-cyan-hover font-medium inline-flex items-center justify-center gap-1 hover:underline transition-all cursor-pointer py-1"
              id="bypass-video-btn"
            >
              <Zap className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
              {lang === "ar" ? "تخطي الفيديو وفتح النموذج" : lang === "en" ? "Skip video & unlock form" : "Saltar vídeo y desbloquear"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}