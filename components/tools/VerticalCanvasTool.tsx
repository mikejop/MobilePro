import React, { useState } from 'react';
import { Smartphone, LayoutTemplate, Star } from 'lucide-react';

const VerticalCanvasTool: React.FC = () => {
  const [showSafeZone, setShowSafeZone] = useState(false);

  return (
    <section className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden">
        {/* Background decorative element */}
        <div className="absolute top-0 right-0 p-4 opacity-10">
            <Star className="w-24 h-24 text-yellow-500" />
        </div>

        <div className="flex flex-col md:flex-row gap-8 relative z-10">
          
          <div className="flex-1 space-y-4">
            <h3 className="text-xl font-semibold text-white/90 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-blue-400" />
              O Canvas Vertical (9:16)
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              No TikTok e Reels, centralizar é poder. Use o <strong>Grid de Zona Segura</strong> para garantir que likes, comentários e sua própria legenda não escondam o produto.
            </p>
            
            <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-xl">
              <h4 className="text-blue-300 font-bold text-sm mb-2">Conceito: Espaço Negativo</h4>
              <p className="text-xs text-blue-200/70">
                Deixe "ar" em cima e embaixo. O produto reina no centro (Middle Ground). As áreas vazias servem para o olho descansar e para inserir textos de venda depois.
              </p>
            </div>

            <button 
              onClick={() => setShowSafeZone(!showSafeZone)}
              className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${showSafeZone ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
            >
              <LayoutTemplate className="w-4 h-4" />
              {showSafeZone ? 'Ocultar Interface' : 'Testar Zona Segura'}
            </button>
          </div>

          {/* Phone Simulator */}
          <div className="flex justify-center">
            <div className="relative w-[240px] aspect-[9/16] bg-slate-900 rounded-[2rem] border-4 border-slate-800 overflow-hidden shadow-2xl">
              {/* Fake Content Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-500"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1000&auto=format&fit=crop)',
                  filter: showSafeZone ? 'brightness(0.6)' : 'brightness(1)'
                }}
              />
              
              {/* Product Placeholder (The King) */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-amber-500/80 rounded-full blur-xl animate-pulse opacity-50"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-40 bg-white/10 backdrop-blur border border-white/30 rounded-xl flex items-center justify-center shadow-2xl">
                <span className="text-[10px] font-bold text-white tracking-widest uppercase rotate-90">Produto</span>
              </div>

              {/* Safe Zone Overlay */}
              <div className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${showSafeZone ? 'opacity-100' : 'opacity-0'}`}>
                {/* Interface Elements Blocking View */}
                <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                    <div className="w-3/4 h-2 bg-white/40 rounded mb-2"></div>
                    <div className="w-1/2 h-2 bg-white/40 rounded"></div>
                </div>
                <div className="absolute right-2 bottom-20 flex flex-col gap-4 items-center">
                    <div className="w-8 h-8 rounded-full bg-white/20"></div>
                    <div className="w-8 h-8 rounded-full bg-white/20"></div>
                    <div className="w-8 h-8 rounded-full bg-white/20"></div>
                </div>
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-red-500/20 border border-red-500/50 px-2 py-1 rounded text-[10px] text-red-200">
                    Notificações
                </div>
                
                {/* The Safe Box */}
                <div className="absolute top-[15%] bottom-[20%] left-[15%] right-[15%] border-2 border-dashed border-green-400 bg-green-400/5 flex items-center justify-center">
                    <span className="bg-green-500 text-black text-[10px] font-bold px-1">AREA SEGURA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default VerticalCanvasTool;