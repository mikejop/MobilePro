
import React, { useState } from 'react';
import { Settings, Sun, Camera, Wand2, LogOut, Layout, BookOpen, Layers, Star, PlayCircle, ChevronRight, BookA } from 'lucide-react';
import { Tab, LessonId } from '../types';
import FundamentalsTab from './tabs/SetupTab';
import LightLabTab from './tabs/LightLabTab';
import MovementTab from './tabs/MovementTab';
import EditingTab from './tabs/EditingTab';
import DictionaryTab from './tabs/DictionaryTab';
import FavoritesTab from './tabs/FavoritesTab';

interface DashboardProps {
  onLogout: () => void;
}

interface Lesson {
  id: LessonId;
  title: string;
  duration?: string;
}

interface NavItem {
  id: Tab;
  icon: React.ElementType;
  label: string;
  subtext: string;
  lessons?: Lesson[];
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.SETUP);
  const [activeLesson, setActiveLesson] = useState<LessonId>('INTRO');

  const renderTab = () => {
    switch (activeTab) {
      case Tab.SETUP: return <FundamentalsTab activeLesson={activeLesson} />;
      case Tab.LIGHT_LAB: return <LightLabTab activeLesson={activeLesson} />;
      case Tab.MOVEMENT: return <MovementTab activeLesson={activeLesson} />;
      case Tab.EDITING: return <EditingTab activeLesson={activeLesson} />;
      case Tab.DICTIONARY: return <DictionaryTab />;
      case Tab.FAVORITES: return <FavoritesTab />;
      default: return <FundamentalsTab activeLesson={activeLesson} />;
    }
  };

  // Updated navigation structure based on course modules
  const navItems: NavItem[] = [
    { 
      id: Tab.SETUP, 
      icon: BookOpen, 
      label: 'Mód 1: O Alicerce',
      subtext: 'Composição & Cores',
      lessons: [
        { id: 'INTRO', title: "Introdução & Mindset" },
        { id: 'STORYTELLING', title: "Estratégia e Storytelling" },
        { id: 'MACHINE', title: "Domando a Máquina" },
        { id: 'CHEAP_SETUP', title: "Setup Barato" },
        { id: 'SCENARIO', title: "Elementos do Cenário" },
        { id: 'APPS', title: "Aplicativos de Gravação" }
      ]
    },
    { 
      id: Tab.LIGHT_LAB, 
      icon: Sun, 
      label: 'Mód 2: Luz & Textura',
      subtext: 'Simulador de Estúdio',
      lessons: [
        { id: 'MATERIALS', title: "Decifrando Materiais" },
        { id: 'GEOMETRY', title: "Geometria da Luz" },
        { id: 'QUALITY', title: "Qualidade da Luz" },
        { id: 'PRACTICE', title: "Prática de Iluminação" }
      ]
    },
    { 
      id: Tab.MOVEMENT, 
      icon: Camera, 
      label: 'Mód 3: Ação e Captura',
      subtext: 'Cinematografia Dinâmica',
      lessons: [
        { id: 'COMPOSITION', title: "Composição e Enquadramento" },
        { id: 'CINEMATIC_MOVEMENT', title: "Movimento Cinematográfico" },
        { id: 'FILMING_WORKFLOW', title: "O Workflow da Filmagem" }
      ]
    },
    { 
      id: Tab.EDITING, 
      icon: Wand2, 
      label: 'Mód 4: Edição',
      subtext: 'Corte, Ritmo e Cor',
      lessons: [
        { id: 'INSTAGRAM_EDITING', title: "O Básico (Instagram)" },
        { id: 'MOBILE_EDITING', title: "Edição Profissional no Celular" },
        { id: 'DAVINCI_RESOLVE', title: "Toque de Mestre (DaVinci)" }
      ]
    },
    {
      id: Tab.DICTIONARY,
      icon: BookA,
      label: 'Dicionário',
      subtext: 'Glossário A-Z'
    },
    {
      id: Tab.FAVORITES,
      icon: Star,
      label: 'Elementos Favoritos',
      subtext: 'Meus itens salvos'
    }
  ];

  const handleTabClick = (item: NavItem) => {
    setActiveTab(item.id);
    // Automatically select the first lesson of the module if available
    if (item.lessons && item.lessons.length > 0) {
      setActiveLesson(item.lessons[0].id);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-white overflow-hidden relative">
        {/* Background Atmosphere */}
        <div className="fixed inset-0 pointer-events-none z-0">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[100px]" />
             <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-800/20 rounded-full blur-[100px]" />
        </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 h-full fixed left-0 top-0 bg-slate-900/50 backdrop-blur-xl border-r border-white/10 z-50 pt-8 pb-4 px-4">
        <h1 className="text-xl font-bold px-4 mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          MobilePro
        </h1>
        <p className="text-xs text-white/40 px-4 mb-8 uppercase tracking-widest font-semibold">Área do Aluno</p>
        
        <nav className="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <div key={item.id} className="w-full">
              <button
                onClick={() => handleTabClick(item)}
                className={`w-full flex items-start gap-3 px-4 py-3 rounded-xl transition-all text-left group ${activeTab === item.id ? 'bg-white/10 text-white shadow-lg shadow-white/5 border border-white/5' : 'text-white/40 hover:text-white hover:bg-white/5 border border-transparent'}`}
              >
                <div className={`mt-1 ${activeTab === item.id ? 'text-blue-400' : 'text-white/30 group-hover:text-white'}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-medium text-sm">{item.label}</span>
                  <span className="block text-[10px] text-white/40 mt-0.5">{item.subtext}</span>
                </div>
              </button>

              {/* Render Lessons Sub-menu if active and has lessons */}
              {activeTab === item.id && item.lessons && (
                <div className="mt-1 ml-10 space-y-1 animate-fadeIn border-l border-white/10 pl-2">
                  {item.lessons.map((lesson) => (
                    <button 
                      key={lesson.id}
                      onClick={() => setActiveLesson(lesson.id)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-xs rounded-lg transition-colors text-left group/lesson
                        ${activeLesson === lesson.id 
                          ? 'bg-blue-500/20 text-blue-200 font-medium' 
                          : 'text-white/50 hover:text-white hover:bg-white/5'
                        }`}
                    >
                      {activeLesson === lesson.id ? (
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover/lesson:bg-white/30" />
                      )}
                      <span>{lesson.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <button 
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 text-white/40 hover:text-red-400 transition-colors mt-auto"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sair</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full md:pl-72 z-10 relative h-screen overflow-y-auto custom-scrollbar">
        {/* INCREASED WIDTH AND REDUCED PADDING HERE */}
        <div className="max-w-[1600px] mx-auto p-4 pt-8 md:pt-10">
            {renderTab()}
        </div>
      </main>

      {/* Mobile Bottom Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-slate-900/90 backdrop-blur-xl border-t border-white/10 z-50 pb-safe">
        <div className="flex justify-between items-center px-4 py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabClick(item)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all max-w-[20%] ${activeTab === item.id ? 'text-blue-400' : 'text-white/40'}`}
            >
              <div className={`p-1 rounded-lg ${activeTab === item.id ? 'bg-blue-500/20' : ''}`}>
                 <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'fill-current' : ''}`} />
              </div>
              <span className="text-[9px] font-medium tracking-wide text-center truncate w-full">
                {item.label.split(':')[0]}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Dashboard;
