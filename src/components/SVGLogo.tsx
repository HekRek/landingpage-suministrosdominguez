import React, { useRef, useState } from "react";
import { RefreshCw, Upload } from "lucide-react";
import defaultLogo from "../logo.png";

interface SVGLogoProps {
  onLogoChange?: (url: string | null) => void;
  customLogoUrl: string | null;
}

export default function SVGLogo({ onLogoChange, customLogoUrl }: SVGLogoProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result && typeof event.target.result === "string") {
          if (onLogoChange) {
            onLogoChange(event.target.result);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onLogoChange) {
      onLogoChange(null);
    }
  };

  return (
    <div 
      className="relative flex items-center gap-3 cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={triggerUpload}
      title="Haz clic para subir tu propio logotipo personalizado"
      id="branding-logo-container"
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
        id="logo-file-input"
      />

      {customLogoUrl ? (
        <div className="relative flex items-center gap-6">
          <img 
            src={customLogoUrl} 
            alt="Suministros Domínguez" 
            className="h-28 sm:h-32 md:h-40 w-auto object-contain rounded-lg"
            referrerPolicy="no-referrer"
            id="custom-logo-image"
          />
          {isHovered && (
            <button 
              onClick={handleReset}
              className="absolute -top-1 -right-1 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-md transition-colors"
              title="Restaurar logo por defecto"
              id="reset-logo-btn"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="flex items-center" id="default-vector-logo">
<img 
             src={defaultLogo} 
             alt="Suministros Domínguez" 
             className="h-14 sm:h-16 md:h-20 w-auto object-contain transition-transform group-hover:scale-[1.03] duration-300"
             id="default-logo-image"
           />
        </div>
      )}

      {/* Floating Upload Indicator on Hover */}
      {isHovered && (
        <span className="absolute -bottom-6 left-0 text-[10px] font-mono bg-slate-900 text-slate-200 px-2 py-0.5 rounded shadow whitespace-nowrap z-50 flex items-center gap-1 opacity-95">
          <Upload className="w-2.5 h-2.5 text-blue-500 animate-bounce" /> Cambiar Logo (Clic)
        </span>
      )}
    </div>
  );
}
