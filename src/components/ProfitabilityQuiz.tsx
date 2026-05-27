import React, { useState } from "react";
import { 
  TrendingUp, AlertTriangle, CheckSquare, MapPin, Loader2, ArrowRight, ShieldCheck, Mail, Phone, User, Landmark, Sparkles, Check, 
  Copy, Award, Users, RefreshCw, ChevronRight, Calculator, FileText, Zap 
} from "lucide-react";
import { Lead } from "../types";

interface ProfitabilityQuizProps {
  onLeadCapture: (lead: Lead) => void;
  isUnlocked: boolean;
}

const QUESTIONS = [
  {
    id: "volume",
    text: "¿Cuál es el volumen de compra mensual aproximado en recambios de tu taller?",
    description: "Nos sirve para calcular tu escala de descuento de distribuidor.",
    icon: "TrendingUp",
    options: [
      { key: "small", label: "Menos de 1.000 € / mes", desc: "Tarifa para taller independiente ocasional", multiplier: 120 },
      { key: "medium", label: "Entre 1.000 € y 3.000 € / mes", desc: "Escala Plata: Descuentos medianos", multiplier: 380 },
      { key: "large", label: "Entre 3.000 € y 7.000 € / mes", desc: "Escala Oro: Tarifas especiales de volumen", multiplier: 950 },
      { key: "enterprise", label: "Más de 7.000 € / mes", desc: "Escala Platinum: Importador directo garantizado", multiplier: 2100 }
    ]
  },
  {
    id: "painPoint",
    text: "¿Cuál es el mayor problema que sufres con tu proveedor actual?",
    description: "Adaptaremos nuestro plan de servicio postventa express a tu situación.",
    icon: "AlertTriangle",
    options: [
      { key: "delays", label: "Demoras en los repartos", desc: "Coches parados ocupando elevadores y clientes descontentos", multiplier: 1.15 },
      { key: "prices", label: "Precios demasiado elevados", desc: "Márgenes de ganancia asfixiantes en piezas básicas", multiplier: 1.3 },
      { key: "stock", label: "Falta frecuente de stock", desc: "Tener que llamar a múltiples distribuidores para un solo servicio", multiplier: 1.2 },
      { key: "support", label: "Mala gestión o devoluciones lentas", desc: "Trabas administrativas y escaso soporte técnico", multiplier: 1.1 }
    ]
  },
  {
    id: "specialty",
    text: "¿Cuál es la especialidad o servicio con más rotación en tu taller?",
    description: "Para preseleccionar el catálogo técnico y aceites homologados idóneos.",
    icon: "CheckSquare",
    options: [
      { key: "fast", label: "Mantenimiento general y rápido", desc: "Pastillas de freno, filtros, aceites sintéticos y baterías", multiplier: 1 },
      { key: "heavy", label: "Mecánica pesada y motor", desc: "Distribuciones, embragues, turbos y sistemas de escape", multiplier: 1 },
      { key: "tech", label: "Electricidad, sensores y diagnosis", desc: "Sistemas ABS, inyección, iluminación y centralitas", multiplier: 1 },
      { key: "all", label: "Servicio multimarca integral", desc: "Cubre todo tipo de solución mecánica y chapa", multiplier: 1 }
    ]
  },
  {
    id: "location",
    text: "¿En qué provincia o región española está localizado tu taller?",
    description: "Evaluamos el centro de distribución Domínguez más cercano a tus coordenadas.",
    icon: "MapPin",
    options: [
      { key: "madrid", label: "Madrid y Área Metropolitana", desc: "Reparto inmediato en < 45 minutos", multiplier: 1 },
      { key: "andalucia", label: "Andalucía (Sevilla, Málaga, Córdoba, etc.)", desc: "Ruta express diaria con stock centralizado", multiplier: 1 },
      { key: "levante", label: "Comunidad Valenciana / Murcia", desc: "Logística prioritaria y camiones en ruta constante", multiplier: 1 },
      { key: "catalunya", label: "Cataluña / Aragón", desc: "Entregas express y asesor de zona asignado", multiplier: 1 },
      { key: "other", label: "Otras comunidades / Consultar zona", desc: "Envíos asegurados en 24 horas nacionales", multiplier: 1 }
    ]
  }
];

export default function ProfitabilityQuiz({ onLeadCapture, isUnlocked }: ProfitabilityQuizProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, { label: string, key: string, multiplier: number }>>({});
  const [status, setStatus] = useState<"quiz" | "calculating" | "form" | "results">("quiz");
  
  // Calculating messages
  const [calcMsg, setCalcMsg] = useState("Iniciando análisis financiero...");
  
  // Form elements
  const [formData, setFormData] = useState({
    name: "",
    workshopName: "",
    phone: "",
    email: "",
    city: ""
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [customSavings, setCustomSavings] = useState(0);
  const [copied, setCopied] = useState(false);

  // Handlers
  const selectOption = (questionId: string, optionKey: string, optionLabel: string, multiplier: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: { key: optionKey, label: optionLabel, multiplier }
    }));

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      triggerCalculations();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const triggerCalculations = () => {
    setStatus("calculating");
    
    // Simulate smart calculation phases
    const msgs = [
      "Extrayendo tarifas mayoristas de Repuestos Domínguez...",
      "Comparando márgenes frente al mercado medio de automoción...",
      "Calculando rutas óptimas de reparto express local...",
      "Diseñando propuesta comercial personalizada..."
    ];

    msgs.forEach((msg, idx) => {
      setTimeout(() => {
        setCalcMsg(msg);
        if (idx === msgs.length - 1) {
          setTimeout(() => {
            // Compute personalized savings
            const baseline = answers["volume"]?.multiplier || QUESTIONS[0].options[1].multiplier;
            const distressFactor = answers["painPoint"]?.multiplier || 1.15;
            const calculatedAnnualSavings = Math.round(baseline * 12 * distressFactor * 0.22); // Assume ~22% average margins reduction
            setCustomSavings(calculatedAnnualSavings);
            setStatus("form");
          }, 800);
        }
      }, idx * 700);
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Indica tu nombre completo";
    if (!formData.workshopName.trim()) errors.workshopName = "Indica el nombre del taller";
    if (!formData.phone.trim()) {
      errors.phone = "El teléfono móvil es requerido";
    } else if (!/^[0-9+\s-]{9,15}$/.test(formData.phone)) {
      errors.phone = "Por favor, introduce un teléfono válido";
    }
    if (!formData.email.trim()) {
      errors.email = "El correo electrónico es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Introduce un correo válido";
    }
    if (!formData.city.trim()) errors.city = "Dinos tu población/provincia";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const leadInfo: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      workshopName: formData.workshopName,
      phone: formData.phone,
      email: formData.email,
      city: formData.city,
      annualSavings: customSavings,
      monthlyOrders: answers["volume"]?.label || "Medio",
      painPoint: answers["painPoint"]?.label || "Precios/Envíos",
      serviceType: answers["specialty"]?.label || "Integral",
      timestamp: new Date().toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    onLeadCapture(leadInfo);
    setStatus("results");
  };

  const copyCouponCode = () => {
    navigator.clipboard.writeText("DOMINGUEZ15");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setStatus("quiz");
  };

  // Render specific icon helpers based on selection
  const renderIcon = (name: string) => {
    switch(name) {
      case "TrendingUp": return <TrendingUp className="w-5 h-5 text-brand-cyan" />;
      case "AlertTriangle": return <AlertTriangle className="w-5 h-5 text-brand-cyan" />;
      case "CheckSquare": return <CheckSquare className="w-5 h-5 text-brand-cyan" />;
      case "MapPin": return <MapPin className="w-5 h-5 text-brand-cyan" />;
      default: return <Calculator className="w-5 h-5 text-brand-cyan" />;
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-neutral-200/85 shadow-lg overflow-hidden transition-all duration-300" id="profitability-quiz-card">
      <div className="p-6 sm:p-8" id="quiz-active-layout">
          {/* STEP 1: Interactive Questionnaire */}
          {status === "quiz" && (
            <div id="step-questionnaire">
              {/* Progress Indicator */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-mono uppercase tracking-widest text-brand-cyan font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Auditoría de Ahorro
                </span>
                <span className="text-xs font-mono text-neutral-400">
                  Pregunta {currentStep + 1} de {QUESTIONS.length}
                </span>
              </div>
              
              <div className="w-full h-1.5 bg-neutral-100 rounded-full mb-8 overflow-hidden">
                <div 
                  className="h-full bg-brand-cyan rounded-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / QUESTIONS.length) * 105}%` }}
                />
              </div>

              {/* Question Headline */}
              <div className="flex items-start gap-3.5 mb-6">
                <div className="p-3 bg-brand-cyan-light text-brand-cyan rounded-2xl border border-brand-cyan/20 shrink-0">
                  {renderIcon(QUESTIONS[currentStep].icon)}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-800 leading-snug">
                    {QUESTIONS[currentStep].text}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1.5">
                    {QUESTIONS[currentStep].description}
                  </p>
                </div>
              </div>

              {/* Options Selection Container */}
              <div className="grid grid-cols-1 gap-3.5 mb-8" id="quiz-options-list">
                {QUESTIONS[currentStep].options.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => selectOption(QUESTIONS[currentStep].id, opt.key, opt.label, opt.multiplier)}
                    className="group text-left p-4 rounded-xl border border-neutral-200 hover:border-brand-cyan hover:bg-brand-cyan-light/10 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20 transition-all cursor-pointer flex justify-between items-center"
                    id={`opt-btn-${opt.key}`}
                  >
                    <div>
                      <div className="font-sans font-semibold text-sm sm:text-base text-slate-800 group-hover:text-brand-dark">
                        {opt.label}
                      </div>
                      {opt.desc && (
                        <div className="font-sans text-xs text-slate-400 mt-0.5 leading-relaxed group-hover:text-slate-600">
                          {opt.desc}
                        </div>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-brand-cyan transition-transform group-hover:translate-x-1" />
                  </button>
                ))}
              </div>

              {/* Go Back Trigger */}
              {currentStep > 0 && (
                <button
                  onClick={prevStep}
                  className="text-xs text-neutral-400 hover:text-neutral-600 font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
                  id="btn-prev-quiz-step"
                >
                  ← Volver a la pregunta anterior
                </button>
              )}
            </div>
          )}

          {/* STEP 2: Calculating diagnostics loader */}
          {status === "calculating" && (
            <div className="py-12 text-center flex flex-col items-center justify-center min-h-[300px]" id="step-calculating-diagnostic">
              <Loader2 className="w-12 h-12 text-brand-cyan animate-spin mb-5" />
              <h3 className="font-display font-semibold text-lg text-slate-800 animate-pulse">
                Procesando tus Respuestas
              </h3>
              <p className="text-slate-500 text-sm max-w-xs mt-2 italic">
                "{calcMsg}"
              </p>
              
              <div className="mt-8 w-44 h-1 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-brand-cyan w-2/3 rounded-full animate-[progress_1.5s_ease-in-out_infinite]" />
              </div>
            </div>
          )}

          {/* STEP 3: Leads data capture */}
          {status === "form" && (
            <div id="step-lead-form">
              <div className="text-center max-w-md mx-auto mb-6">
                <span className="bg-brand-cyan-light text-brand-cyan text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border border-brand-cyan/20">
                  ¡Cálculo Finalizado!
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800 mt-3 tracking-tight">
                  Desbloquea tu Diagnóstico
                </h3>
                <p className="text-neutral-500 text-xs sm:text-sm mt-2">
                  Introduce los datos de tu taller para activar tus tarifas de socio preferente y ver el ahorro anual neto estimado con Repuestos Domínguez.
                </p>
              </div>

              <form onSubmit={handleSubmitLead} className="space-y-4 max-w-lg mx-auto" id="lead-capture-form">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-neutral-400" /> Nombre y Apellidos
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Ej. Juan Pérez"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full text-sm px-3.5 py-2.5 rounded-xl border ${formErrors.name ? "border-red-400 focus:ring-red-400/20" : "border-neutral-300 focus:ring-brand-cyan/20"} focus:outline-none focus:ring-4 transition-all bg-neutral-50`}
                      id="input-lead-name"
                    />
                    {formErrors.name && <p className="text-[10px] text-red-500 mt-1 font-medium">{formErrors.name}</p>}
                  </div>

                  {/* Workshop name field */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 flex items-center gap-1">
                      <Landmark className="w-3.5 h-3.5 text-neutral-400" /> Nombre de tu Taller
                    </label>
                    <input
                      type="text"
                      name="workshopName"
                      placeholder="Ej. Talleres Domínguez Hnos"
                      value={formData.workshopName}
                      onChange={handleInputChange}
                      className={`w-full text-sm px-3.5 py-2.5 rounded-xl border ${formErrors.workshopName ? "border-red-400 focus:ring-red-400/20" : "border-neutral-300 focus:ring-brand-cyan/20"} focus:outline-none focus:ring-4 transition-all bg-neutral-50`}
                      id="input-lead-workshop"
                    />
                    {formErrors.workshopName && <p className="text-[10px] text-red-500 mt-1 font-medium">{formErrors.workshopName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone field */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-neutral-400" /> Teléfono del Taller
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Ej. 600 123 456"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full text-sm px-3.5 py-2.5 rounded-xl border ${formErrors.phone ? "border-red-400 focus:ring-red-400/20" : "border-neutral-300 focus:ring-brand-cyan/20"} focus:outline-none focus:ring-4 transition-all bg-neutral-50`}
                      id="input-lead-phone"
                    />
                    {formErrors.phone && <p className="text-[10px] text-red-500 mt-1 font-medium">{formErrors.phone}</p>}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5 flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-neutral-400" /> Email del Taller
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Ej. info@tallerdominguez.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full text-sm px-3.5 py-2.5 rounded-xl border ${formErrors.email ? "border-red-400 focus:ring-red-400/20" : "border-neutral-300 focus:ring-brand-cyan/20"} focus:outline-none focus:ring-4 transition-all bg-neutral-50`}
                      id="input-lead-email"
                    />
                    {formErrors.email && <p className="text-[10px] text-red-500 mt-1 font-medium">{formErrors.email}</p>}
                  </div>
                </div>

                {/* City/Region field */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-neutral-400" /> Población o Región
                  </label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Ej. Madrid Capital / Alcorcón"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full text-sm px-3.5 py-2.5 rounded-xl border ${formErrors.city ? "border-red-400 focus:ring-red-400/20" : "border-neutral-300 focus:ring-brand-cyan/20"} focus:outline-none focus:ring-4 transition-all bg-neutral-50`}
                    id="input-lead-city"
                  />
                  {formErrors.city && <p className="text-[10px] text-red-500 mt-1 font-medium">{formErrors.city}</p>}
                </div>

                {/* Security compliance tag */}
                <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200/60 text-[10px] text-neutral-500 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Al proceder aceptas recibir la oferta diagnóstica. Suministros Domínguez resguarda los datos exclusivos de taller bajo la legislación RGPD de protección de datos industriales.
                  </p>
                </div>

                {/* Button Submit */}
                <button
                  type="submit"
                  className="w-full bg-brand-cyan hover:bg-brand-cyan-hover text-white font-sans font-bold text-sm sm:text-base py-3.5 px-6 rounded-2xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer mt-6"
                  id="btn-submit-lead-form"
                >
                  <FileText className="w-4 h-4" /> Ver mi Ahorro Anual Estimado <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* STEP 4: Success & customize saving results dashboard */}
          {status === "results" && (
            <div className="space-y-6" id="step-quiz-results-dashboard">
              {/* Confetti celebration panel */}
              <div className="text-center py-4 bg-emerald-50 rounded-2xl border border-emerald-100 p-4">
                <div className="inline-flex p-2 bg-emerald-500 text-white rounded-full mb-2">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-lg text-emerald-950">
                  ¡Taller Calificado como Beneficiario VIP!
                </h4>
                <p className="text-xs text-emerald-800 mt-1">
                  Tu taller en <strong>{formData.city}</strong> cumple con todos los requisitos para acceder a la escala preferente de distribuidor directo de Suministros Domínguez.
                </p>
              </div>

              {/* Dynamic metrics card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Savings box */}
                <div className="bg-brand-dark rounded-2xl p-5 text-white flex flex-col justify-between shadow relative overflow-hidden group">
                  <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-15 pointer-events-none transition-transform group-hover:scale-110">
                    <TrendingUp className="w-32 h-32 text-brand-cyan" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-brand-cyan font-bold uppercase block mb-1">
                      Ahorro Anual Diagnosticado
                    </span>
                    <h2 className="text-3.5xl sm:text-4xl font-mono font-bold leading-none tracking-tight text-white flex items-baseline gap-1" id="calculated-annual-savings-text">
                      {customSavings.toLocaleString("es-ES")} <span className="text-lg font-light text-neutral-400">€ / año</span>
                    </h2>
                  </div>
                  
                  <div className="mt-6 border-t border-neutral-800 pt-3.5 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[11px] font-sans text-neutral-300">
                      Calculado sobre compras de: {answers["volume"]?.label}
                    </span>
                  </div>
                </div>

                {/* Technical diagnostics insights based on answers */}
                <div className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-neutral-500 font-bold uppercase block mb-1">
                      Plan de Servicio Preferente
                    </span>
                    <h4 className="font-sans font-bold text-neutral-900 text-sm sm:text-base">
                      Solución a tu fricción actual:
                    </h4>
                    
                    <div className="mt-2 text-xs text-neutral-600 space-y-2">
                      {answers["painPoint"]?.key === "delays" && (
                        <p className="leading-relaxed">
                          📌 Activaremos tu taller con <strong>Servicio Express en 1 Hora</strong>. Se acabó tener elevadores bloqueados por la falta de un filtro. Recibirás prioridad logística absoluta en nuestras furgonetas.
                        </p>
                      )}
                      {answers["painPoint"]?.key === "prices" && (
                        <p className="leading-relaxed">
                          📌 Reducción directa sobre costes recurrentes. Tu tarifa inicial incluirá <strong>hasta un 35% de margen libre</strong> para pastillas, discos, aceites premium y kits de embrague. Tu rentabilidad aumentará al instante.
                        </p>
                      )}
                      {answers["painPoint"]?.key === "stock" && (
                        <p className="leading-relaxed">
                          📌 Acceso al almacén unificado digital. Con más de <strong>150.000 referencias</strong>, no tendrás que recurrir a la improvisación ni hacer múltiples llamadas. Todo tu catálogo de mantenimiento y motor en un solo proveedor.
                        </p>
                      )}
                      {answers["painPoint"]?.key === "support" && (
                        <p className="leading-relaxed">
                          📌 Canal técnico directo de WhatsApp rápido. Devoluciones garantizadas sin trabas burocráticas y un asesor dedicado para ayudarte en la diagnosis de marcas alemanas, asiáticas y vehículos industriales.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-200/80 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-400">ZONA REPARTO:</span>
                    <span className="text-[11px] font-semibold text-neutral-900 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-cyan" /> {formData.city}
                    </span>
                  </div>
                </div>
              </div>

              {/* Graphical expenditures chart simplified */}
              <div className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200">
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 font-bold uppercase block mb-3">
                  Tu Comparativa de Costes Mensuales
                </span>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-neutral-700 mb-1.5">
                      <span>Gasto actual estimado con tu proveedor</span>
                      <span>100% (Normal)</span>
                    </div>
                    <div className="h-6 bg-red-100 rounded-lg overflow-hidden flex items-center px-3 justify-between">
                      <div className="h-full bg-red-500/20 absolute left-0 top-0 transition-all rounded-lg" style={{ width: "100%" }} />
                      <span className="text-[10.5px] text-red-800 font-bold z-10">Mayor coste, menor rentabilidad</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-neutral-700 mb-1.5">
                      <span>Gasto optimizado con Repuestos Domínguez</span>
                      <span className="text-emerald-600 font-bold">¡Ahorras un 24% de media!</span>
                    </div>
                    <div className="h-6 bg-emerald-100 rounded-lg overflow-hidden flex items-center px-3 justify-between relative">
                      <div className="h-full bg-emerald-500 absolute left-0 top-0 transition-all rounded-lg" style={{ width: "76%" }} />
                      <span className="text-[10.5px] text-white font-bold z-10 pl-1.5">Mismos componentes de fábrica, tarifas netas</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Unlocked coupon and commercial advice call */}
              <div className="border border-brand-cyan/20 bg-brand-cyan/5 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4" id="coupon-launcher-block">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-mono font-bold text-brand-cyan uppercase tracking-wider flex items-center gap-1 justify-center sm:justify-start">
                    <Zap className="w-3.5 h-3.5 fill-brand-cyan text-brand-cyan" /> CÓDIGO DE ALTA PREFERENTE
                  </span>
                  <h4 className="font-display font-bold text-slate-800 mt-1">
                    15% Extra en tu Primera Pedido
                  </h4>
                  <p className="text-slate-500 text-xs mt-0.5">
                    Copia el cupón y utilízalo al darte de alta con tu asesor comercial.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="bg-white border-2 border-dashed border-brand-cyan/30 rounded-xl px-4 py-2 font-mono font-bold text-sm tracking-widest text-slate-800">
                    DOMINGUEZ15
                  </div>
                  <button 
                    onClick={copyCouponCode}
                    className="bg-brand-cyan hover:bg-brand-cyan-hover text-white p-2.5 rounded-xl transition-all shadow active:scale-95 cursor-pointer flex items-center gap-1"
                    title="Copiar cupón"
                    id="btn-copy-coupon"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Next Steps call to action contact */}
              <div className="bg-neutral-50 rounded-2xl p-4 sm:p-5 border border-neutral-200 text-center space-y-4">
                <div className="max-w-md mx-auto">
                  <p className="text-xs text-neutral-600">
                     Un consultor oficial de <strong>Repuestos Domínguez</strong> se pondrá en contacto contigo en las próximas horas en el <span className="font-mono font-bold text-neutral-800">{formData.phone}</span> para verificar el alta gratuita de tu taller y traerte tu catálogo impreso de marcas premium.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <button 
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-1 border border-neutral-300 hover:border-neutral-400 text-neutral-600 hover:text-neutral-900 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                    id="btn-re-audit-quiz"
                  >
                    <RefreshCw className="w-3 h-3" /> Repetir Auditoría
                  </button>
                  <a 
                    href="https://wa.me/34600000000?text=Hola%20Suministros%20Dominguez%2C%20acabo%20de%20completar%20el%20quiz%20de%20ahorro%20y%20quiero%20dar%20de%20alta%20mi%20taller." 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors shadow-sm"
                    id="link-whatsapp-advisor"
                  >
                    💬 Contactar por WhatsApp Ya
                  </a>
                </div>
              </div>

            </div>
          )}
        </div>
    </div>
  );
}
