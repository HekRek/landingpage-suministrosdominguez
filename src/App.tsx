import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Sparkles, AlertCircle, Laptop, Settings, ChevronDown, CheckCircle, Zap, ShieldAlert, ArrowRight, Award, Percent, Headphones, Truck, MapPin, Phone, MessageSquare, Clock, Menu, X } from "lucide-react";
import SVGLogo from "./components/SVGLogo";
import PhoneMockup from "./components/PhoneMockup";
import GoogleFormEmbed from "./components/GoogleFormEmbed";
import LeadsManager from "./components/LeadsManager";
import { Lead } from "./types";

const translations = {
  es: {
    video: "Vídeo",
    propuesta: "Propuesta de valor",
    formulario: "Formulario",
    btnExplicativo: "Ver Vídeo Explicativo",
    menuVideo: "Reproductor de Vídeo",
    menuContacto: "Formulario de Contacto",
    heroTitlePart1: "¿Eres ",
    heroTitlePart2: "taller",
    heroTitlePart3: " o profesional de la ",
    heroTitlePart4: "automoción?",
    heroSubtitle: "Mira este vídeo y descubre por qué Repuestos Domínguez es el proveedor más rentable del sector.",
    btnHeroCta: "Ver vídeo ahora",
    heroCtaSub: "Desbloquea el quiz respondiendo 4 preguntas",
    pillar1Title: "Logística Ultra Expres",
    pillar1Desc: "Servicio de reparto furgón en menos de 1 hora directo a tu taller.",
    pillar2Title: "150.000 Referencias",
    pillar2Desc: "Gama completa original y recambios equivalentes con stock real.",
    pillar3Title: "Precios de Distribuidor",
    pillar3Desc: "Margen libre garantizado neto sin costos de intermediación.",
    discoverOpp: "DESCUBRE LA OPORTUNIDAD",
    playerBanner: "Mira este vídeo para desbloquear el quiz",
    pvBadge: "Suministro Profesional",
    pvTitle: "Propuesta de Valor para Talleres",
    pvDesc: "Diseñamos un servicio integral y adaptado a las exigencias operativas de los talleres mecánicos para potenciar su eficiencia y margen neto comercial.",
    pvBlock1Title: "Recambios al mejor precio",
    pvBlock1Desc: "Destacamos por la negociación de grandes volúmenes de compra para ofrecer márgenes sumamente competitivos a tu negocio, junto con un catálogo multimarca robusto con stock real inmediato.",
    pvBlock1Label1: "AHORRO DE COSTES",
    pvBlock1Label2: "CATÁLOGO MULTIMARCA",
    pvBlock2Title: "Asesoramiento experto",
    pvBlock2Desc: "Enfatizamos la capacidad técnica de nuestro equipo para resolver despieces y referencias complejas. Te brindamos un soporte especializado y directo para agilizar tus compras sin margen de error.",
    pvBlock2Label1: "EFICIENCIA OPERATIVA",
    pvBlock2Label2: "FIABILIDAD TÉCNICA",
    pvBlock3Title: "Entrega rápida",
    pvBlock3Desc: "Resaltamos una logística optimizada para Toledo y provincia con un servicio express de 24 horas. Recibe tus pedidos rápido y mantén operativas todas las líneas productivas de tu taller.",
    pvBlock3Label1: "TOLEDO Y PROVINCIA",
    pvBlock3Label2: "LOGÍSTICA INMEDIATA",
    contactBadge: "ATENCIÓN PROFESIONAL",
    contactTitle: "CONTACTO",
    contactSub: "Gestión rápida de presupuestos y pedidos",
    warehouse: "ALMACÉN CENTRAL",
    telephone: "TELÉFONO FIJO",
    whatsapp: "WHATSAPP PEDIDOS",
    schedule: "HORARIO COMERCIAL",
    weekdaySched: "Lunes a Viernes:",
    weekdaySchedVal: "de 9:00 a 13:45 y de 16:00 a 19:45",
    satSched: "Sábados:",
    satSchedVal: "de 9:00 a 12:45",
    copyright: `© ${new Date().getFullYear()} Repuestos Domínguez / Suministros Domínguez. Todos los derechos reservados.`,
    footerSub: "Especialistas en la distribución express de suministros y recambios para profesionales de la automoción en España.",
    leadsBtn: "Ver Registro de Leads",
    floatingCta: "Pedir Recambio / Formulario"
  },
  en: {
    video: "Video",
    propuesta: "Value proposition",
    formulario: "Form",
    btnExplicativo: "Watch Explanatory Video",
    menuVideo: "Video Player",
    menuContacto: "Contact Form",
    heroTitlePart1: "Are you an ",
    heroTitlePart2: "automotive",
    heroTitlePart3: " workshop or ",
    heroTitlePart4: "professional?",
    heroSubtitle: "Watch this video and find out why Repuestos Domínguez is the most profitable partner in the industry.",
    btnHeroCta: "Watch video now",
    heroCtaSub: "Unlock the quiz after answering 4 questions",
    pillar1Title: "Ultra Express Logistics",
    pillar1Desc: "Van delivery service in less than 1 hour directly to your workshop.",
    pillar2Title: "150,000 References",
    pillar2Desc: "Complete original and equivalent parts catalog with real immediate stock.",
    pillar3Title: "Distributor Prices",
    pillar3Desc: "Net guaranteed margin without any middleman overhead costs.",
    discoverOpp: "DISCOVER THE OPPORTUNITY",
    playerBanner: "Watch this video to unlock the quiz",
    pvBadge: "Professional Supply",
    pvTitle: "Value Proposition for Workshops",
    pvDesc: "We design a comprehensive service tailored to the operational demands of auto repair workshops to boost efficiency and net margins.",
    pvBlock1Title: "Best Price Spares",
    pvBlock1Desc: "We stand out by negotiating high purchasing volumes to offer highly competitive margins to your business, alongside a robust multi-brand catalog of real-time inventory.",
    pvBlock1Label1: "COST SAVINGS",
    pvBlock1Label2: "MULTI-BRAND CATALOG",
    pvBlock2Title: "Expert Technical Advice",
    pvBlock2Desc: "We emphasize the technical prowess of our team in identifying complex parts and references. We provide direct and specialized support to speed up your parts procurement without errors.",
    pvBlock2Label1: "OPERATIONAL EFFICIENCY",
    pvBlock2Label2: "TECHNICAL RELIABILITY",
    pvBlock3Title: "Fast Safe Delivery",
    pvBlock3Desc: "We boast an optimized supply chain for Toledo and its province with 24-hour express dispatch. Get your parts delivered rapidly to keep production lines moving.",
    pvBlock3Label1: "TOLEDO AND PROVINCE",
    pvBlock3Label2: "FAST DELIVERY",
    contactBadge: "PROFESSIONAL SUPPORT",
    contactTitle: "CONTACT US",
    contactSub: "Fast management of quotes and orders",
    warehouse: "CENTRAL WAREHOUSE",
    telephone: "LANDLINE PHONE",
    whatsapp: "WHATSAPP ORDERS",
    schedule: "BUSINESS HOURS",
    weekdaySched: "Monday to Friday:",
    weekdaySchedVal: "9:00 AM - 1:45 PM & 4:00 PM - 7:45 PM",
    satSched: "Saturdays:",
    satSchedVal: "9:00 AM - 12:45 PM",
    copyright: `© ${new Date().getFullYear()} Repuestos Domínguez / Suministros Domínguez. All rights reserved.`,
    footerSub: "Specialists in the express distribution of auto parts and supplies for professional workshops in Spain.",
    leadsBtn: "View Registered Leads",
    floatingCta: "Request Spare / Form"
  },
  ar: {
    video: "الفيديو",
    propuesta: "عرض القيمة",
    formulario: "النموذج",
    btnExplicativo: "شاهد الفيديو التوضيحي",
    menuVideo: "مشغل الفيديو",
    menuContacto: "نموذج الاتصال",
    heroTitlePart1: "هل أنت ",
    heroTitlePart2: "ورشة عمل",
    heroTitlePart3: " أو محترف في مجال ",
    heroTitlePart4: "السيارات؟",
    heroSubtitle: "شاهد هذا الفيديو واكتشف لماذا ريبويستوس دومينغيز هي الشريك الأكثر ربحية في هذا القطاع.",
    btnHeroCta: "شاهد الفيديو الآن",
    heroCtaSub: "افتح الاختبار بالإجابة على 4 أسئلة",
    pillar1Title: "الخدمات اللوجستية فائقة السرعة",
    pillar1Desc: "خدمة توصيل شاحنات في أقل من ساعة مباشرة إلى ورشة العمل الخاصة بك.",
    pillar2Title: "150,000 قطعة غيار",
    pillar2Desc: "مجموعة كاملة من قطع الغيار الأصلية والبديلة مع مخزون حقيقي فوري.",
    pillar3Title: "أسعار الموزع المعتمد",
    pillar3Desc: "هامش ربح مضمون وخالٍ من تكاليف الوسطاء.",
    discoverOpp: "اكتشف الفرصة الرائعة",
    playerBanner: "شاهد هذا الفيديو لفتح الاختبار",
    pvBadge: "إمداد احترافي",
    pvTitle: "عرض القيمة لورش العمل",
    pvDesc: "صممنا خدمة متكاملة تتناسب مع المتطلبات التشغيلية لورش صيانة السيارات لتعزيز الكفاءة والهوامش الربحية الصافية.",
    pvBlock1Title: "قطع غيار بأفضل الأسعار",
    pvBlock1Desc: "نتميز بالتفاوض على كميات شراء ضخمة لتقديم هوامش تنافسية للغاية لعملك، مع وجود كتالوج متكامل لمتعدد العلامات التجارية بمخزون حقيقي فوري.",
    pvBlock1Label1: "توفير التكاليف",
    pvBlock1Label2: "كتالوج متعدد العلامات التجارية",
    pvBlock2Title: "استشارة فنية متخصصة",
    pvBlock2Desc: "نطرح كفاءتنا الفنية العالية لحل تساؤلات قطع الغيار الصعبة والمراجع الفنية والكتالوجات. نمنحك دعمًا مباشرًا وموثوقًا لتسريع الشراء بلا أخطاء.",
    pvBlock2Label1: "الكفاءة التشغيلية",
    pvBlock2Label2: "الموثوقية الفنية",
    pvBlock3Title: "توصيل سريع للغاية",
    pvBlock3Desc: "نتميز بخدمات لوجستية محسنة لمنطقة توليدو ومحيطها وتوصيل سريع خلال 24 ساعة. احصل على قطعك فورًا وحافظ على إنتاجية ورشتك المعطّلة.",
    pvBlock3Label1: "توليدو والمنطقة المحيطة بها",
    pvBlock3Label2: "الخدمات اللوجستية الفورية",
    contactBadge: "الدعم والاهتمام الاحترافي",
    contactTitle: "اتصل بنا",
    contactSub: "إدارة سريعة للميزانيات والطلبيات",
    warehouse: "المستودع الرئيسي",
    telephone: "الهاتف الثابت",
    whatsapp: "واتساب الطلبات",
    schedule: "أوقات العمل الرسمية",
    weekdaySched: "من الاثنين إلى الجمعة:",
    weekdaySchedVal: "من 9:00 صباحًا إلى 1:45 مساءً، ومن 4:00 مساءً إلى 7:45 مساءً",
    satSched: "السبت:",
    satSchedVal: "من 9:00 صباحًا إلى 12:45 مساءً",
    copyright: `© ${new Date().getFullYear()} Repuestos Domínguez / Suministros Domínguez. جميع الحقوق محفوظة.`,
    footerSub: "متخصصون في التوزيع السريع لمستلزمات السيارات وقطع الغيار لمحترفي هذا المجال في توليدو وإسبانيا.",
    leadsBtn: "عرض سجل العملاء المحتملين",
    floatingCta: "طلب قطعة غيار / النموذج"
  }
};

export default function App() {
  const [language, setLanguage] = useState<"es" | "en" | "ar">(() => {
    try {
      const stored = localStorage.getItem("dominguez_language");
      return (stored === "es" || stored === "en" || stored === "ar") ? stored : "es";
    } catch {
      return "es";
    }
  });

  const handleLanguageChange = (lang: "es" | "en" | "ar") => {
    setLanguage(lang);
    try {
      localStorage.setItem("dominguez_language", lang);
    } catch (err) {
      console.error(err);
    }
  };

  const t = translations[language];

  const [isQuizUnlocked, setIsQuizUnlocked] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [showAdminLeads, setShowAdminLeads] = useState(false);
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load leads and custom logo from localStorage
  useEffect(() => {
    try {
      const storedLeads = localStorage.getItem("dominguez_leads");
      if (storedLeads) {
        setLeads(JSON.parse(storedLeads));
      }
      
      const storedLogo = localStorage.getItem("dominguez_custom_logo");
      if (storedLogo) {
        setCustomLogoUrl(storedLogo);
      }
    } catch (err) {
      console.error("Failed loading persistent states:", err);
    }
  }, []);

  // Handle local state updates
  const handleLogoChange = (url: string | null) => {
    setCustomLogoUrl(url);
    if (url) {
      localStorage.setItem("dominguez_custom_logo", url);
    } else {
      localStorage.removeItem("dominguez_custom_logo");
    }
  };

  const handleAddLead = (newLead: Lead) => {
    const updated = [newLead, ...leads];
    setLeads(updated);
    localStorage.setItem("dominguez_leads", JSON.stringify(updated));
  };

  const handleClearLeads = () => {
    if (window.confirm("¿Estás seguro de que deseas vaciar todos los leads registrados?")) {
      setLeads([]);
      localStorage.removeItem("dominguez_leads");
    }
  };

  const handleAddTestLeads = () => {
    const testPresets: Lead[] = [
      {
        id: "lead-4231",
        name: "Carlos Mendoza Rodríguez",
        workshopName: "Talleres Mecánicos Mendoza",
        phone: "+34 654 321 098",
        email: "carlos@tallerestmendoza.es",
        city: "Leganés (Madrid)",
        annualSavings: 4560,
        monthlyOrders: "Entre 3.000 € y 7.000 € / mes",
        painPoint: "Demoras en los repartos",
        serviceType: "Servicio multimarca integral",
        timestamp: "25/05/2026, 09:12"
      },
      {
        id: "lead-9821",
        name: "Beatriz Sotomayor",
        workshopName: "Sotomayor Sport Auto",
        phone: "+34 601 224 466",
        email: "info@sotomayorsport.com",
        city: "Sevilla Capital",
        annualSavings: 11400,
        monthlyOrders: "Más de 7.000 € / mes",
        painPoint: "Precios demasiado elevados",
        serviceType: "Mantenimiento general y rápido",
        timestamp: "24/05/2026, 17:45"
      },
      {
        id: "lead-3211",
        name: "Enrique Gómez Plaza",
        workshopName: "Electricidad y Inyección Gómez",
        phone: "+34 918 765 432",
        email: "egomez.plaza@gmail.com",
        city: "Alcalá de Henares (Madrid)",
        annualSavings: 2280,
        monthlyOrders: "Entre 1.000 € y 3.000 € / mes",
        painPoint: "Falta frecuente de stock",
        serviceType: "Electricidad, sensores y diagnosis",
        timestamp: "23/05/2026, 11:30"
      }
    ];

    setLeads(testPresets);
    localStorage.setItem("dominguez_leads", JSON.stringify(testPresets));
  };

  const unlockQuiz = () => {
    setIsQuizUnlocked(true);
    // Smooth scroll down slightly to the quiz representation once watching triggers unlock
    setTimeout(() => {
      document.getElementById("quiz-anchor-section")?.scrollIntoView({ behavior: "smooth" });
    }, 400);
  };

  const [navProgress, setNavProgress] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    // Initial mount page load progress simulator
    setIsNavigating(true);
    setNavProgress(20);
    const t1 = setTimeout(() => setNavProgress(55), 100);
    const t2 = setTimeout(() => setNavProgress(80), 300);
    const t3 = setTimeout(() => {
      setNavProgress(100);
      const t4 = setTimeout(() => {
        setIsNavigating(false);
        setNavProgress(0);
      }, 250);
    }, 450);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const triggerNavigationLoad = (targetId: string, blockAlign: ScrollIntoViewOptions["block"] = "start") => {
    setIsNavigating(true);
    setNavProgress(10);
    
    // Simulate dynamic progress stages
    const t1 = setTimeout(() => setNavProgress(40), 90);
    const t2 = setTimeout(() => setNavProgress(75), 220);
    
    // Perform actual scroll action smoothly
    const tScroll = setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: blockAlign });
    }, 150);

    const t3 = setTimeout(() => {
      setNavProgress(100);
      const t4 = setTimeout(() => {
        setIsNavigating(false);
        setNavProgress(0);
      }, 250);
    }, 480);
  };

  const scrollToPhoneSection = () => {
    triggerNavigationLoad("mobile-player-section", "center");
  };

  return (
    <div className="relative min-h-screen bg-white font-sans text-neutral-800 antialiased overflow-x-hidden selection:bg-brand-cyan-light selection:text-neutral-900" id="landing-main-shell">
      
      {/* Dynamic light gradient shapes on background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" id="dynamic-grid-overlay">
        <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-neutral-50/70 to-white" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-cyan/5 rounded-full blur-[100px]" />
        <div className="absolute top-[40%] right-[-100px] w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px]" />
        
        {/* Soft rotating technical grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* HEADER SECTION (Margen superior) */}
      <header className="relative z-50 border-b border-neutral-100 bg-white/80 backdrop-blur-md sticky top-0" id="navbar">
        
        {/* Top-most Premium Web Loading Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-transparent pointer-events-none overflow-hidden z-[60]" id="navbar-loading-wrapper">
          <div 
            className="h-[3px] bg-gradient-to-r from-brand-cyan via-indigo-400 to-emerald-400 shadow-[0_1px_8px_rgba(6,182,212,0.8)] transition-all ease-out duration-300 rounded-r" 
            style={{ 
              width: `${navProgress}%`,
              opacity: navProgress > 0 && navProgress < 100 ? 1 : 0,
              transition: navProgress === 10 ? "none" : "width 0.3s ease-out, opacity 0.4s ease"
            }}
            id="navbar-progress-bar-line"
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 sm:py-6 flex items-center justify-between gap-4">
          
          {/* Top Left: Interactive Logo with scale on mobile to fit nicely */}
          <div className={`transform transition-transform duration-300 origin-left shrink-0 ${
            isMobileMenuOpen 
              ? "scale-65 min-[400px]:scale-75" 
              : "scale-75 min-[400px]:scale-90"
          } sm:scale-100`}>
            <SVGLogo onLogoChange={handleLogoChange} customLogoUrl={customLogoUrl} />
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-xs sm:text-sm font-bold tracking-wide text-slate-600">
            <button 
              onClick={() => triggerNavigationLoad("mobile-player-section", "center")}
              className="hover:text-brand-cyan transition-colors cursor-pointer uppercase font-mono"
            >
              {t.video}
            </button>
            <button 
              onClick={() => triggerNavigationLoad("propuesta-valor")}
              className="hover:text-brand-cyan transition-colors cursor-pointer uppercase font-mono"
            >
              {t.propuesta}
            </button>
            <button 
              onClick={() => triggerNavigationLoad("quiz-anchor-section")}
              className="hover:text-brand-cyan transition-colors cursor-pointer uppercase font-mono"
            >
              {t.formulario}
            </button>
          </div>

          {/* Top Right Buttons & Mobile controls */}
          <div className="flex items-center gap-3">
            {/* Language Switcher Button */}
            <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-full border border-slate-200 animate-fade-in" id="lang-switcher">
              <button
                onClick={() => handleLanguageChange("es")}
                className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-bold transition-all cursor-pointer ${
                  language === "es"
                    ? "bg-white text-brand-cyan shadow"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="Español"
                id="lang-btn-es"
              >
                ES
              </button>
              <button
                onClick={() => handleLanguageChange("en")}
                className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-bold transition-all cursor-pointer ${
                  language === "en"
                    ? "bg-white text-brand-cyan shadow"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="English"
                id="lang-btn-en"
              >
                EN
              </button>
              <button
                onClick={() => handleLanguageChange("ar")}
                className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-bold transition-all cursor-pointer ${
                  language === "ar"
                    ? "bg-white text-brand-cyan shadow"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="العربية"
                id="lang-btn-ar"
              >
                AR
              </button>
            </div>

            {/* Desktop Only Highlighted Video CTA Button */}
            <div className="hidden sm:block">
              <button 
                onClick={scrollToPhoneSection}
                className="group relative bg-slate-900 hover:bg-brand-cyan text-white px-4 py-2.5 rounded-full text-xs font-semibold font-sans tracking-wide transition-all duration-300 transform active:scale-95 flex items-center gap-1.5 cursor-pointer shadow-sm shadow-brand-cyan/5"
                id="header-nav-play-btn"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>{t.btnExplicativo}</span>
              </button>
            </div>

            {/* Hamburger Button (Mobile Only) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-3 rounded-2xl bg-slate-50 border border-slate-100 text-slate-800 hover:bg-slate-100 hover:text-brand-cyan transition-all cursor-pointer shadow-sm active:scale-95"
              id="hamburger-toggle-button"
              aria-label="Abrir menú de navegación"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Dropdown Panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden border-t border-neutral-100 bg-white shadow-xl overflow-hidden"
              id="mobile-dropdown-menu"
            >
              <div className="px-5 py-4 space-y-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    triggerNavigationLoad("mobile-player-section", "center");
                  }}
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-brand-cyan transition-colors text-sm font-semibold flex items-center gap-3 cursor-pointer"
                >
                  <Play className="w-4 h-4 text-brand-cyan" />
                  <span>{t.menuVideo}</span>
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    triggerNavigationLoad("propuesta-valor");
                  }}
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-brand-cyan transition-colors text-sm font-semibold flex items-center gap-3 cursor-pointer"
                >
                  <Award className="w-4 h-4 text-brand-cyan" />
                  <span>{t.propuesta}</span>
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    triggerNavigationLoad("quiz-anchor-section");
                  }}
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-brand-cyan transition-colors text-sm font-semibold flex items-center gap-3 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-brand-cyan" />
                  <span>{t.menuContacto}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION (Portada with Dynamic Background) */}
      <section className="relative z-10 pt-16 pb-12 sm:pt-20 sm:pb-16" id="welcome-portada">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-6">
          
          {/* Giant Header */}
          <h1 className="font-squeeze font-bold text-5xl sm:text-6.5xl md:text-7xl text-neutral-950 leading-[1.05] tracking-wide max-w-4xl mx-auto uppercase" id="hero-title">
            {t.heroTitlePart1}<span className="text-brand-cyan">{t.heroTitlePart2}</span>{t.heroTitlePart3}<span className="text-brand-cyan">{t.heroTitlePart4}</span>
          </h1>

          {/* Subtitle in Gray / Smaller size */}
          <p className="text-neutral-500 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-sans leading-relaxed" id="hero-subtitle">
            {t.heroSubtitle}
          </p>

          {/* Second CTA Button */}
          <div className="pt-4 flex flex-col items-center gap-2">
            <button
              onClick={scrollToPhoneSection}
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-sans font-bold text-sm sm:text-base px-7 py-3.5 rounded-2xl shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              id="btn-hero-cta-video"
            >
              <Play className="w-4.5 h-4.5 fill-white shrink-0" />
              {t.btnHeroCta}
            </button>
            <span className="text-[10px] font-mono text-neutral-400">{t.heroCtaSub}</span>
          </div>

          {/* Animated bounce indicator scroll */}
          <div className="pt-6 animate-bounce text-neutral-300">
            <ChevronDown className="w-6 h-6 mx-auto" />
          </div>

        </div>
      </section>

      {/* CORE STATS PROOF STRIP */}
      <section className="relative z-10 border-t border-b border-slate-100 bg-slate-50/50 py-10" id="brand-pillars">
        <div className="mx-auto max-w-5xl px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-brand-cyan-light text-brand-cyan border border-brand-cyan/25 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 fill-brand-cyan text-brand-cyan" />
            </div>
            <div>
              <h4 className="font-display font-bold text-slate-800 text-sm sm:text-base leading-tight">{t.pillar1Title}</h4>
              <p className="text-slate-500 text-xs sm:text-sm mt-1.5">{t.pillar1Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-brand-cyan-light text-brand-cyan border border-brand-cyan/25 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 flex-shrink-0" />
            </div>
            <div>
              <h4 className="font-display font-bold text-slate-800 text-sm sm:text-base leading-tight">{t.pillar2Title}</h4>
              <p className="text-slate-500 text-xs sm:text-sm mt-1.5">{t.pillar2Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-brand-cyan-light text-brand-cyan border border-brand-cyan/25 flex items-center justify-center shrink-0">
              <CheckCircle className="w-5 h-5 text-brand-cyan flex-shrink-0" />
            </div>
            <div>
              <h4 className="font-display font-bold text-slate-800 text-sm sm:text-base leading-tight">{t.pillar3Title}</h4>
              <p className="text-slate-500 text-xs sm:text-sm mt-1.5">{t.pillar3Desc}</p>
            </div>
          </div>

        </div>
      </section>

      {/* INTERACTIVE VIDEO PLAYER SECTION */}
      <section className="relative z-10 py-16 bg-white" id="mobile-player-section">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 flex flex-col items-center">
          
          {/* Subtext headline above phone: DESCUBRE LA OPORTUNIDAD ... */}
          <div className="text-center max-w-md mx-auto mb-10 space-y-2">
            <span className="text-[11px] font-mono tracking-[0.25em] font-bold text-brand-cyan uppercase block">
              {t.discoverOpp}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3.5xl text-slate-850 leading-tight tracking-tight">
              {t.playerBanner}
            </h2>
            <div className="w-10 h-0.5 bg-slate-200 mx-auto mt-3" />
          </div>

          {/* Interactive Cellphone Mockup rendering */}
          <div className="relative" id="cellphone-player shadow-2xl">
            <PhoneMockup onUnlockQuiz={unlockQuiz} isUnlocked={isQuizUnlocked} lang={language} />
          </div>

        </div>
      </section>

      {/* SECCIÓN DE PROPUESTA DE VALOR */}
      <section className="relative z-10 py-20 bg-slate-50 border-b border-slate-100 overflow-hidden" id="propuesta-valor">
        
        {/* Subtle background decorative shapes */}
        <div className="absolute inset-0 pointer-events-none opacity-50 select-none">
          <div className="absolute top-1/4 -left-36 w-96 h-96 bg-brand-cyan/[0.03] rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 -right-36 w-96 h-96 bg-brand-cyan/[0.03] rounded-full blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" id="pv-header">
            <span className="text-xs font-mono tracking-[0.25em] font-bold text-brand-cyan uppercase block">
              {t.pvBadge}
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              {t.pvTitle}
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              {t.pvDesc}
            </p>
          </div>

          {/* Three blocks grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch" id="pv-blocks-grid">
            
            {/* Block 1: Recambios al mejor precio */}
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-8 flex flex-col justify-between shadow-lg overflow-hidden group border border-slate-850" id="pv-block-best-price">
              {/* Trama de puntos (dot grid pattern) */}
              <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
              
              {/* Subtle lighting glow */}
              <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-[#008299]/30 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
              
              <div className="relative z-10 space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-cyan text-white border border-brand-cyan/30 flex items-center justify-center shrink-0 shadow-md">
                  <Percent className="w-5.5 h-5.5 text-white" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-xl text-white leading-tight">
                    {t.pvBlock1Title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {t.pvBlock1Desc}
                  </p>
                </div>
              </div>
              
              <div className="relative z-10 pt-6 border-t border-slate-800 mt-6 flex items-center gap-2 text-[10px] font-mono font-bold text-cyan-400 tracking-wider">
                <span>{t.pvBlock1Label1}</span>
                <span className="text-slate-700">•</span>
                <span>{t.pvBlock1Label2}</span>
              </div>
            </div>

            {/* Block 2: Asesoramiento experto */}
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-8 flex flex-col justify-between shadow-lg overflow-hidden group border border-slate-850" id="pv-block-expert-advice">
              {/* Trama de puntos (dot grid pattern) */}
              <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
              
              {/* Subtle lighting glow */}
              <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-[#008299]/30 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
              
              <div className="relative z-10 space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-cyan text-white border border-brand-cyan/30 flex items-center justify-center shrink-0 shadow-md">
                  <Headphones className="w-5.5 h-5.5 text-white" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-xl text-white leading-tight">
                    {t.pvBlock2Title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {t.pvBlock2Desc}
                  </p>
                </div>
              </div>
              
              <div className="relative z-10 pt-6 border-t border-slate-800 mt-6 flex items-center gap-2 text-[10px] font-mono font-bold text-cyan-400 tracking-wider">
                <span>{t.pvBlock2Label1}</span>
                <span className="text-slate-700">•</span>
                <span>{t.pvBlock2Label2}</span>
              </div>
            </div>

            {/* Block 3: Entrega rápida */}
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-8 flex flex-col justify-between shadow-lg overflow-hidden group border border-slate-850" id="pv-block-fast-delivery">
              {/* Trama de puntos (dot grid pattern) */}
              <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
              
              {/* Subtle lighting glow */}
              <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-[#008299]/30 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
              
              <div className="relative z-10 space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-cyan text-white border border-brand-cyan/30 flex items-center justify-center shrink-0 shadow-md">
                  <Truck className="w-5.5 h-5.5 text-white" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-xl text-white leading-tight flex items-center gap-2">
                    {t.pvBlock3Title}
                    <span className="inline-flex bg-[#008299]/25 text-cyan-300 text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full border border-[#008299]/40">
                      Express
                    </span>
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {t.pvBlock3Desc}
                  </p>
                </div>
              </div>
              
              <div className="relative z-10 pt-6 border-t border-slate-800 mt-6 flex items-center gap-2 text-[10px] font-mono font-bold text-cyan-400 tracking-wider">
                <span>{t.pvBlock3Label1}</span>
                <span className="text-slate-700">•</span>
                <span>{t.pvBlock3Label2}</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* UNLOCKED QUIZ SECTION */}
      <section className="relative z-10 py-16 bg-neutral-50 border-t border-neutral-100" id="quiz-anchor-section">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          
          <GoogleFormEmbed lang={language} />

        </div>
      </section>

      {/* SECCIÓN DE CONTACTO DIRECTO */}
      <section className="relative z-10 py-16 bg-white border-t border-neutral-100" id="contacto-section">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          
          {/* Card wrapper with deep marine navy background */}
          <div className="bg-[#0b1329] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800/80" id="card-contacto-directo">
            
            {/* Subtle light glowing cyan decoration */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-cyan/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-brand-cyan/5 rounded-full blur-[80px] pointer-events-none" />
            
            {/* Header: Title and slogan */}
            <div className="text-center sm:text-left relative z-10 mb-8 sm:mb-10">
              <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-brand-cyan uppercase bg-brand-cyan/10 px-3.5 py-1.5 rounded-full border border-brand-cyan/20">
                {t.contactBadge}
              </span>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-4 tracking-tight">
                {t.contactTitle}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base mt-1.5 leading-relaxed font-sans font-medium">
                {t.contactSub}
              </p>
            </div>

            {/* Dynamic visual grid for info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10">
              
              {/* Central Warehouse */}
              <div className="flex gap-4 items-start bg-slate-900/30 p-4 rounded-2xl border border-slate-850">
                <div className="p-3 bg-brand-cyan/10 text-brand-cyan rounded-xl border border-brand-cyan/25 shrink-0">
                  <MapPin className="w-5 h-5 text-brand-cyan" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-wider font-bold text-brand-cyan block">
                    {t.warehouse}
                  </span>
                  <p className="text-sm font-sans font-semibold text-white leading-snug">
                    Av. de Madrid, 2, Toledo
                  </p>
                </div>
              </div>

              {/* Telephone */}
              <div className="flex gap-4 items-start bg-slate-900/30 p-4 rounded-2xl border border-slate-850">
                <div className="p-3 bg-brand-cyan/10 text-brand-cyan rounded-xl border border-brand-cyan/25 shrink-0">
                  <Phone className="w-5 h-5 text-brand-cyan" strokeWidth={2.2} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-wider font-bold text-brand-cyan block">
                    {t.telephone}
                  </span>
                  <a href="tel:+34925224285" className="text-sm font-sans font-semibold text-white hover:text-brand-cyan transition-colors leading-snug block">
                    +34 925 224 285
                  </a>
                </div>
              </div>

              {/* WhatsApp Orders */}
              <div className="flex gap-4 items-start bg-slate-900/30 p-4 rounded-2xl border border-slate-850">
                <div className="p-3 bg-brand-cyan/10 text-brand-cyan rounded-xl border border-brand-cyan/25 shrink-0">
                  <MessageSquare className="w-5 h-5 text-brand-cyan" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-wider font-bold text-brand-cyan block">
                    {t.whatsapp}
                  </span>
                  <a href="https://wa.me/34663363372" target="_blank" rel="noreferrer" className="text-sm font-sans font-semibold text-white hover:text-brand-cyan transition-colors leading-snug block">
                    +34 663 36 33 72
                  </a>
                </div>
              </div>

            </div>

            {/* Splitter Line */}
            <hr className="border-slate-800/70 my-8 relative z-10" />

            {/* Commercial Schedule Box */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 relative z-10 bg-[#070d1d] p-5 sm:p-6 rounded-2xl border border-slate-800/40" id="schedule-box-card">
              <div className="p-3 bg-brand-cyan/10 text-brand-cyan rounded-full border border-brand-cyan/25 shrink-0 self-start sm:self-auto">
                <Clock className="w-5 h-5 text-brand-cyan" />
              </div>
              
              <div className="space-y-1.5 flex-1">
                <span className="text-[10px] font-mono tracking-widest font-bold text-brand-cyan block">
                  {t.schedule}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-300 font-sans">
                  <div className="flex gap-2.5 items-center">
                    <span className="font-semibold text-white shrink-0">{t.weekdaySched}</span>
                    <span className="opacity-90">{t.weekdaySchedVal}</span>
                  </div>
                  <div className="flex gap-2.5 items-center sm:border-l sm:border-slate-800/60 sm:pl-6">
                    <span className="font-semibold text-white shrink-0">{t.satSched}</span>
                    <span className="opacity-90">{t.satSchedVal}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER SECTION & ADMIN ANCHOR */}
      <footer className="relative z-10 border-t border-neutral-100 bg-white py-12" id="footer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Legal copyright */}
          <div className="text-center sm:text-left space-y-1">
            <p className="text-xs text-neutral-400">
              {t.copyright}
            </p>
            <p className="text-[10px] text-neutral-400">
              {t.footerSub}
            </p>
          </div>

          {/* Secret / Admin portal link */}
          <div>
            <button
              onClick={() => setShowAdminLeads(true)}
              className="text-xs text-neutral-400 hover:text-neutral-900 border border-neutral-200 hover:border-neutral-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              id="admin-panel-footer-trigger"
              title="Acceso restringido para el equipo de ventas de Suministros Domínguez"
            >
              <Settings className="w-3.5 h-3.5 text-neutral-400" />
              <span>{t.leadsBtn} ({leads.length})</span>
            </button>
          </div>

        </div>
      </footer>

      {/* MODAL CABINET: Leads Dashboard */}
      <AnimatePresence>
        {showAdminLeads && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="z-50"
            id="admin-overlay-container"
          >
            <LeadsManager
              leads={leads}
              onClearLeads={handleClearLeads}
              onAddTestLeads={handleAddTestLeads}
              onClose={() => setShowAdminLeads(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating CTA Button (Google Forms redirect) */}
      <div className="fixed bottom-6 right-6 z-40" id="floating-cta-wrapper">
        <button
          onClick={() => {
            document.getElementById("quiz-anchor-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="group relative bg-brand-cyan hover:bg-brand-cyan-hover text-white px-5 py-3.5 sm:px-6 sm:py-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-2.5 font-display font-bold text-xs sm:text-sm tracking-wide border border-white/15 outline-none ring-4 ring-brand-cyan/15 cursor-pointer"
          id="floating-cta-button"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span>{t.floatingCta}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  );
}
