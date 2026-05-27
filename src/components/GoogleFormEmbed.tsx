import React from "react";
import { ExternalLink, RefreshCw } from "lucide-react";

export default function GoogleFormEmbed({ lang = "es" }: { lang?: "es" | "en" | "ar" }) {
  const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSe0WHvQTOkX5QrPhLBsPvVDzBZkwpwdniDaCvz3CfqxWadCxw/viewform?embedded=true";
  const cleanLink = "https://docs.google.com/forms/d/e/1FAIpQLSe0WHvQTOkX5QrPhLBsPvVDzBZkwpwdniDaCvz3CfqxWadCxw/viewform";

  return (
    <div className="w-full bg-white rounded-3xl border border-neutral-200/85 shadow-lg overflow-hidden transition-all duration-300" id="google-form-embed-card">
      
      {/* Header Bar */}
      <div className="bg-slate-900 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-805 text-white" id="embed-header">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse shrink-0" />
          <div className="text-center sm:text-left">
            <h4 className="font-display font-bold text-sm text-white tracking-wide uppercase">
              {lang === "ar" ? "استبيان وتدقيق ورشة العمل" : lang === "en" ? "Workshop Audit & Questionnaire" : "Auditoría y Cuestionario del Taller"}
            </h4>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">
              {lang === "ar" ? "منصة الشراكة المباشرة • اتصال آمن" : lang === "en" ? "DIRECT PARTNERSHIP PLATFORM • SECURE CONNECTION" : "PLATAFORMA DE ASOCIACIÓN DIRECTA • ENLACE SEGURO"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* New Tab Button */}
          <a
            href={cleanLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-semibold text-white bg-brand-cyan hover:bg-brand-cyan/90 px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
            title={lang === "ar" ? "فتح النموذج في صفحة كاملة آمنة" : lang === "en" ? "Open form on secure full page" : "Abrir formulario en pestaña completa"}
          >
            <ExternalLink className="w-3 h-3" />
            <span>{lang === "ar" ? "شاشة كاملة" : lang === "en" ? "Full Screen" : "Pantalla Completa"}</span>
          </a>
        </div>
      </div>

      {/* Main Form Iframe Area */}
      <div className="relative w-full bg-neutral-100 flex flex-col" style={{ height: "680px" }} id="iframe-outer-wrapper">
        <iframe
          src={formUrl}
          width="100%"
          height="100%"
          className="border-0 w-full h-full flex-grow relative z-10"
          title="Google Form Questionnaire"
          allow="geolocation"
        >
          {lang === "ar" ? "جاري تحميل النموذج..." : lang === "en" ? "Loading form..." : "Cargando formulario..."}
        </iframe>

        {/* Loading Spinner Background behind iframe */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-neutral-50 z-0">
          <RefreshCw className="w-8 h-8 text-neutral-400 animate-spin" />
          <p className="text-xs text-neutral-500 font-sans">
            {lang === "ar" ? "جاري الاتصال بنماذج Google..." : lang === "en" ? "Opening connection with Google Forms..." : "Iniciando conexión con Google Forms..."}
          </p>
        </div>
      </div>

      {/* Footer Info / Trust Badge */}
      <div className="bg-neutral-50 border-t border-neutral-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
            ✓
          </span>
          <span>{lang === "ar" ? "يتم التعامل مع جميع بياناتك بسرية تامة." : lang === "en" ? "All information provided is kept strictly confidential." : "Tus datos se transmiten de forma totalmente confidencial."}</span>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-mono">
          <span className="text-slate-400">SSL Encrypted Connection</span>
        </div>
      </div>

    </div>
  );
}
