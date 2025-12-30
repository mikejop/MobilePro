import React from 'react';
import VerticalCanvasTool from '../tools/VerticalCanvasTool';
import FundamentalsModule from '../modules/FundamentalsModule';
import { BookOpen } from 'lucide-react';

const FavoritesTab: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-24 md:pb-0">
      
      <header className="space-y-4">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-yellow-500">
          Elementos Favoritos
        </h2>
        <div className="bg-white/5 border-l-4 border-yellow-500 p-4 rounded-r-xl">
          <p className="text-white/80 italic text-sm leading-relaxed">
            Aqui estão suas ferramentas e elementos salvos para consulta rápida.
          </p>
        </div>
      </header>

      {/* 1. Vertical Canvas Tool */}
      <VerticalCanvasTool />

      {/* Separator */}
      <div className="relative py-4">
        <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
        </div>
        <div className="relative flex justify-center">
            <span className="bg-slate-950 px-4 text-sm text-white/50 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Conteúdo Salvo: Módulo 1
            </span>
        </div>
      </div>

      {/* 2. Fundamentals Module Content */}
      <div className="opacity-90 grayscale-[30%] hover:grayscale-0 transition-all duration-500">
        <FundamentalsModule />
      </div>

    </div>
  );
};

export default FavoritesTab;