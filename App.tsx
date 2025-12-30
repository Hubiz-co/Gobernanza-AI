import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  ShieldCheck, 
  BrainCircuit,
  Menu,
  X,
  Home,
  LogOut,
  ChevronDown
} from 'lucide-react';
import DashboardView from './components/DashboardView';
import PromptsView from './components/PromptsView';
import TeamView from './components/TeamView';
import GovernanceView from './components/GovernanceView';
import HomeView from './components/HomeView';
import ChatWidget from './components/ChatWidget';
import LoginView from './components/LoginView';
import { Prompt, TeamMember, TabId, User } from './types';

// Initial Mock Data (Translated)
const INITIAL_PROMPTS: Prompt[] = [
  {
    id: 1,
    title: "Generador de Propuesta de Valor B2B",
    category: "Prospección",
    content: "Actúa como un experto en ventas consultivas B2B. Analiza la empresa [NOMBRE_EMPRESA] y su sector. Redacta 3 propuestas de valor únicas enfocadas en [PUNTO_DOLOR] que diferencien mi solución de [COMPETENCIA]. Usa un tono profesional pero persuasivo.",
    tags: ["Cold Email", "Estrategia"]
  },
  {
    id: 2,
    title: "Manejo de Objeciones: 'Es muy caro'",
    category: "Negociación",
    content: "El cliente mencionó que el presupuesto es un problema. Genera una respuesta empática que valide su preocupación, pero reenfoca la conversación hacia el ROI y el costo de inacción. Incluye un ejemplo de ahorro a largo plazo.",
    tags: ["Cierre", "Objeciones"]
  },
  {
    id: 3,
    title: "Resumen de Reunión Ejecutiva",
    category: "Administrativo",
    content: "Toma las siguientes notas crudas de la reunión: [PEGAR_NOTAS]. Genera un resumen ejecutivo estructurado con: 1. Puntos clave discutidos, 2. Acuerdos alcanzados, 3. Próximos pasos con responsables y fechas de entrega.",
    tags: ["Productividad", "CRM"]
  }
];

const INITIAL_TEAM: TeamMember[] = [
  { id: 1, name: "Ana Martínez", role: "Gerente de Ventas", adoption: 95, status: "Evangelista IA" },
  { id: 2, name: "Carlos Ruiz", role: "SDR", adoption: 60, status: "Aprendiendo" },
  { id: 3, name: "Lucía Gómez", role: "Ejecutivo de Cuentas", adoption: 80, status: "Usuario Experto" },
];

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [prompts, setPrompts] = useState<Prompt[]>(INITIAL_PROMPTS);
  const [team] = useState<TeamMember[]>(INITIAL_TEAM);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  // Persistence for prompts and user session
  useEffect(() => {
    const savedPrompts = localStorage.getItem('ai_sales_prompts');
    if (savedPrompts) {
      try {
        setPrompts(JSON.parse(savedPrompts));
      } catch (e) {
        console.error("Failed to parse saved prompts", e);
      }
    }

    const savedUser = localStorage.getItem('ai_sales_user');
    if (savedUser) {
        try {
            setUser(JSON.parse(savedUser));
        } catch (e) {
            console.error("Failed to parse user session", e);
        }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ai_sales_prompts', JSON.stringify(prompts));
  }, [prompts]);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('ai_sales_user', JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ai_sales_user');
    setActiveTab('home');
    setIsProfileMenuOpen(false);
  };

  const NavButton = ({ id, icon: Icon, label }: { id: TabId, icon: React.ElementType, label: string }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center gap-3 px-4 py-3 text-sm font-medium border-b-2 transition-all w-full sm:w-auto ${
        activeTab === id 
          ? 'border-blue-600 text-blue-600 bg-blue-50/50' 
          : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  // Render Login View if not authenticated
  if (!user) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans text-slate-900 pb-20 relative">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm/50 backdrop-blur-md bg-white/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-2 rounded-xl shadow-sm">
                <BrainCircuit size={24} />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-none">TEAM AI</h1>
                <span className="text-xs font-medium text-slate-500 tracking-wider">CENTRO DE VENTAS</span>
              </div>
            </div>
            
            {/* User Profile & Actions */}
            <div className="flex items-center gap-4">
               {/* Role Badge */}
               <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border hidden sm:block ${
                   user.role === 'admin' 
                   ? 'bg-purple-50 text-purple-700 border-purple-200' 
                   : 'bg-emerald-50 text-emerald-700 border-emerald-200'
               }`}>
                   {user.role === 'admin' ? 'Gerente' : 'Vendedor'}
               </span>

               <div className="relative">
                   <button 
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center gap-2 hover:bg-slate-100 p-1.5 rounded-lg transition-colors"
                   >
                       <img 
                        src={user.avatar || "https://ui-avatars.com/api/?name=" + user.name} 
                        alt={user.name} 
                        className="w-8 h-8 rounded-full border border-slate-200"
                       />
                       <span className="text-sm font-medium text-slate-700 hidden sm:block">{user.name}</span>
                       <ChevronDown size={14} className="text-slate-400" />
                   </button>

                   {/* Dropdown Menu */}
                   {isProfileMenuOpen && (
                       <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-1 animate-in fade-in zoom-in-95 duration-200">
                           <div className="px-4 py-2 border-b border-slate-50 sm:hidden">
                               <p className="font-bold text-slate-800 text-sm">{user.name}</p>
                               <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                           </div>
                           <button 
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                           >
                               <LogOut size={16} /> Cerrar Sesión
                           </button>
                       </div>
                   )}
               </div>

                {/* Mobile Menu Toggle */}
                <button 
                    className="md:hidden p-2 text-slate-600"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className={`md:flex space-x-1 overflow-x-auto no-scrollbar ${isMobileMenuOpen ? 'block absolute top-16 left-0 right-0 bg-white border-b border-slate-200 shadow-lg p-4 space-y-2' : 'hidden'}`}>
            <NavButton id="home" icon={Home} label="Inicio" />
            <NavButton id="dashboard" icon={LayoutDashboard} label="Tablero" />
            <NavButton id="prompts" icon={MessageSquare} label="Prompts" />
            <NavButton id="team" icon={Users} label="Equipo" />
            <NavButton id="governance" icon={ShieldCheck} label="Gobernanza" />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'dashboard' && <DashboardView promptsCount={prompts.length} />}
        {activeTab === 'prompts' && <PromptsView prompts={prompts} setPrompts={setPrompts} />}
        {activeTab === 'team' && <TeamView team={team} currentUser={user} />}
        {activeTab === 'governance' && <GovernanceView />}
      </main>

      {/* Chatbot Widget - Only show if not on Home tab */}
      {activeTab !== 'home' && <ChatWidget />}
    </div>
  );
}