import React, { useState, useMemo } from 'react';
import { BookA, Search, Filter, Lightbulb, Video, Megaphone, PenTool, Layers } from 'lucide-react';
import { dictionaryTerms } from '../data/DictionaryData';

const DictionaryTab: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const categories = ['Todos', 'Marketing', 'Audiovisual', 'Conteúdo'];

  // Filter Logic
  const filteredTerms = useMemo(() => {
    return dictionaryTerms.filter(item => {
      const matchesSearch = item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || item.category.includes(selectedCategory as any);
      
      return matchesSearch && matchesCategory;
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [searchTerm, selectedCategory]);

  const getCategoryColor = (cat: string) => {
    switch(cat) {
      case 'Marketing': return 'bg-blue-500/10 text-blue-300 border-blue-500/20';
      case 'Audiovisual': return 'bg-purple-500/10 text-purple-300 border-purple-500/20';
      case 'Conteúdo': return 'bg-pink-500/10 text-pink-300 border-pink-500/20';
      default: return 'bg-white/10 text-white/50 border-white/10';
    }
  };

  const getCategoryIcon = (cat: string) => {
    switch(cat) {
      case 'Marketing': return <Megaphone size={14} />;
      case 'Audiovisual': return <Video size={14} />;
      case 'Conteúdo': return <PenTool size={14} />;
      default: return <Layers size={14} />;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-24 md:pb-0 max-w-7xl mx-auto">
      
      {/* HEADER HERO */}
      <div className="relative overflow-hidden p-8 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider shadow-lg">
                <BookA size={14} />
                Glossário Profissional
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.1]">
                Dicionário do <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                    Audiovisual & Marketing
                </span>
            </h1>
            
            <p className="text-lg text-white/70 max-w-3xl leading-relaxed border-l-4 border-indigo-500 pl-6">
                Este glossário abrangente compila os termos, expressões e jargões mais usados em marketing, produção de conteúdo e produção audiovisual, adaptados para o português brasileiro. Domine a linguagem do mercado.
            </p>
        </div>
      </div>

      {/* OVERVIEW CARDS */}
      <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/[0.07] transition-colors">
              <div className="flex items-center gap-3 mb-2 text-blue-400">
                  <Megaphone size={20} />
                  <h3 className="font-bold text-white">Marketing</h3>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                  Foca em estratégias para atrair e reter clientes (Ex: Equidade de Marca, Taxa de Conversão).
              </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/[0.07] transition-colors">
              <div className="flex items-center gap-3 mb-2 text-pink-400">
                  <PenTool size={20} />
                  <h3 className="font-bold text-white">Produção de Conteúdo</h3>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                  Envolve criar materiais envolventes e otimizados (Ex: SEO, Geração de Leads, Calendário Editorial).
              </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/[0.07] transition-colors">
              <div className="flex items-center gap-3 mb-2 text-purple-400">
                  <Video size={20} />
                  <h3 className="font-bold text-white">Audiovisual</h3>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                  Termos técnicos de filmagem e pós-produção (Ex: Abertura, B-Roll, Frame Rate).
              </p>
          </div>
      </div>

      {/* SEARCH & FILTER BAR */}
      <div className="sticky top-4 z-30 bg-slate-950/80 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-xl flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Input */}
          <div className="relative w-full md:w-96 group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-white/30 group-focus-within:text-indigo-400 transition-colors" />
              </div>
              <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2.5 border border-white/10 rounded-xl leading-5 bg-black/20 text-white placeholder-white/30 focus:outline-none focus:bg-black/40 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                  placeholder="Buscar termo (ex: SEO, ISO...)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
              />
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
              {categories.map((cat) => (
                  <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2
                          ${selectedCategory === cat 
                              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                              : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                          }`}
                  >
                      {cat !== 'Todos' && getCategoryIcon(cat)}
                      {cat}
                  </button>
              ))}
          </div>
      </div>

      {/* TERMS GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredTerms.length > 0 ? (
              filteredTerms.map((item, index) => (
                  <div key={index} className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:border-white/20 hover:bg-white/[0.07] transition-all group flex flex-col">
                      
                      <div className="flex justify-between items-start mb-4">
                          <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                              {item.term}
                          </h3>
                          <div className="flex gap-1 flex-wrap justify-end max-w-[50%]">
                              {item.category.map((cat, i) => (
                                  <span key={i} className={`px-2 py-1 rounded text-[10px] uppercase font-bold border flex items-center gap-1 ${getCategoryColor(cat)}`}>
                                      {cat}
                                  </span>
                              ))}
                          </div>
                      </div>

                      <p className="text-white/80 text-sm leading-relaxed mb-6 flex-1">
                          {item.definition}
                      </p>

                      <div className="space-y-3 pt-4 border-t border-white/5 bg-black/10 -mx-6 -mb-6 p-6 rounded-b-2xl">
                          <div className="flex gap-3 items-start">
                              <div className="mt-1 p-1 bg-white/10 rounded text-yellow-200 shrink-0">
                                  <Lightbulb size={14} />
                              </div>
                              <div>
                                  <span className="text-[10px] text-white/40 uppercase font-bold block">Exemplo</span>
                                  <p className="text-xs text-white/70 italic">"{item.example}"</p>
                              </div>
                          </div>
                          
                          <div className="flex gap-3 items-start">
                              <div className="mt-1 p-1 bg-white/10 rounded text-green-200 shrink-0">
                                  <Filter size={14} />
                              </div>
                              <div>
                                  <span className="text-[10px] text-white/40 uppercase font-bold block">Onde Aplicar</span>
                                  <p className="text-xs text-white/70">{item.whereToUse}</p>
                              </div>
                          </div>
                      </div>
                  </div>
              ))
          ) : (
              <div className="col-span-full py-20 text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-white/20">
                      <Search size={32} />
                  </div>
                  <h3 className="text-white font-bold text-lg">Nenhum termo encontrado</h3>
                  <p className="text-white/40 text-sm">Tente buscar por outra palavra-chave.</p>
              </div>
          )}
      </div>

    </div>
  );
};

export default DictionaryTab;