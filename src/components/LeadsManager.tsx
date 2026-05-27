import React, { useState } from "react";
import { Users, FileDown, Trash2, X, PlusCircle, CheckCircle, Smartphone, MapPin, Landmark, Calendar } from "lucide-react";
import { Lead } from "../types";

interface LeadsManagerProps {
  leads: Lead[];
  onClearLeads: () => void;
  onAddTestLeads: () => void;
  onClose: () => void;
}

export default function LeadsManager({ leads, onClearLeads, onAddTestLeads, onClose }: LeadsManagerProps) {
  const [downloadMsg, setDownloadMsg] = useState(false);

  const exportToCSV = () => {
    if (leads.length === 0) return;
    
    // Header row
    const headers = [
      "ID", 
      "Nombre", 
      "Nombre Taller", 
      "Telefono", 
      "Email", 
      "Ciudad/Provincia", 
      "Volumen Compra", 
      "Friccion Principal", 
      "Especialidad", 
      "Ahorro Anual Estimado", 
      "Fecha Registro"
    ];

    // Map content safely with escaping
    const rows = leads.map(l => [
      l.id,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.workshopName.replace(/"/g, '""')}"`,
      `"${l.phone}"`,
      `"${l.email}"`,
      `"${l.city.replace(/"/g, '""')}"`,
      `"${l.monthlyOrders}"`,
      `"${l.painPoint}"`,
      `"${l.serviceType}"`,
      `${l.annualSavings}`,
      `"${l.timestamp}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `repuestos_dominguez_leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadMsg(true);
    setTimeout(() => setDownloadMsg(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="leads-manager-modal-overlay">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden flex flex-col max-h-[90vh] z-10" id="leads-manager-modal-card">
        
        {/* Header */}
        <div className="bg-brand-dark text-white p-5 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-brand-cyan rounded-lg text-white">
              <Users className="w-5 h-5 flex-shrink-0" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg leading-tight">
                Panel de Registro de Leads
              </h3>
              <p className="text-neutral-400 text-xs mt-0.5">
                Suministros Domínguez • Gestión de Alta de Talleres ({leads.length} registrados)
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            id="btn-close-leads-panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Controls Toolbar */}
        <div className="bg-neutral-50 px-6 py-3.5 border-b border-neutral-200 flex flex-wrap gap-3 items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
            <span>ADMINISTRACIÓN INTERNA</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {leads.length === 0 && (
              <button
                onClick={onAddTestLeads}
                className="inline-flex items-center gap-1.5 bg-brand-cyan-light hover:bg-brand-cyan-light/80 text-brand-cyan border border-brand-cyan/20 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                id="btn-add-simulated-leads"
              >
                <PlusCircle className="w-3.5 h-3.5" /> Generar Leads de Prueba
              </button>
            )}

            {leads.length > 0 && (
              <>
                <button
                  onClick={exportToCSV}
                  className="inline-flex items-center gap-1.5 bg-brand-cyan hover:bg-brand-cyan-hover text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors shadow-sm"
                  id="btn-export-leads-csv"
                >
                  <FileDown className="w-3.5 h-3.5" /> Exportar a Excel (CSV)
                </button>

                <button
                  onClick={onClearLeads}
                  className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                  id="btn-clear-leads-trash"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Borrar Lista
                </button>
              </>
            )}
          </div>
        </div>

        {/* Content table/list */}
        <div className="flex-1 overflow-y-auto p-6">
          {downloadMsg && (
            <div className="mb-4 bg-emerald-50 text-emerald-800 text-xs p-3 rounded-xl border border-emerald-200 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-500" /> Descarga de reporte iniciada con éxito.
            </div>
          )}

          {leads.length === 0 ? (
            <div className="text-center py-16 text-neutral-500 flex flex-col items-center">
              <Users className="w-12 h-12 text-neutral-300 mb-3" />
              <h4 className="font-display font-semibold text-neutral-800 text-base">
                No hay ningún Lead registrado todavía
              </h4>
              <p className="text-xs text-neutral-500 max-w-xs mt-1">
                Completa el quiz de ahorro como cliente de prueba para ver reflejado un registro o pulsa "Generar Leads de Prueba" arriba.
              </p>
            </div>
          ) : (
            <div className="space-y-4" id="leads-items-container">
              {leads.map((lead) => (
                <div 
                  key={lead.id}
                  className="p-5 rounded-2xl border border-neutral-200 hover:border-neutral-300 hover:shadow-sm transition-all bg-white relative"
                  id={`lead-item-card-${lead.id}`}
                >
                  {/* Floating ID Tag */}
                  <div className="absolute top-4 right-4 text-[9px] font-mono bg-neutral-100 text-neutral-400 px-2 py-0.5 rounded border">
                    ID: {lead.id}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    {/* Column 1: Workshop & Owner */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan" />
                        <h4 className="font-display font-bold text-slate-900 text-base leading-none">
                          {lead.workshopName}
                        </h4>
                      </div>
                      <p className="text-xs text-neutral-500 font-medium">
                        Contacto: {lead.name}
                      </p>
                      <div className="flex items-center gap-1 text-[11px] text-neutral-400">
                        <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                        <span>Población: {lead.city}</span>
                      </div>
                    </div>

                    {/* Column 2: Comms / Tech */}
                    <div className="space-y-1 text-xs text-neutral-600">
                      <div>
                        📱 <span className="font-mono">{lead.phone}</span>
                      </div>
                      <div className="truncate">
                        ✉️ <span className="font-mono">{lead.email}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-neutral-400">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>Alta: {lead.timestamp}</span>
                      </div>
                    </div>

                    {/* Column 3: Quiz Answers Metrics */}
                    <div className="bg-neutral-50 p-3 rounded-xl space-y-1 pr-12">
                      <div className="text-[10px] font-mono font-bold text-neutral-400 uppercase leading-none">
                        MÉTRICAS DEL TEST
                      </div>
                      <div className="text-[11px] text-neutral-700">
                        📦 Compra: <strong className="text-neutral-900">{lead.monthlyOrders}</strong>
                      </div>
                      <div className="text-[11px] text-neutral-700">
                        ⚠️ Problema: <strong className="text-slate-750">{lead.painPoint}</strong>
                      </div>
                      <div className="text-xs font-bold text-emerald-600 font-mono mt-1">
                        💰 Ahorro: {lead.annualSavings.toLocaleString("es-ES")} € / año
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info lock */}
        <div className="bg-neutral-100 px-6 py-4 border-t border-neutral-200 text-right text-xs font-medium text-neutral-400">
          * Estos datos se encuentran seguros de forma local en el navegador (LocalStorage)
        </div>
      </div>
    </div>
  );
}
