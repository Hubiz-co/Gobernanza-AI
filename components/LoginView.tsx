import React, { useState } from 'react';
import { BrainCircuit, Lock, Mail, ArrowRight, ShieldCheck, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface LoginViewProps {
  onLogin: (user: User) => void;
}

// Mock Users
const MOCK_USERS: User[] = [
  {
    id: 1,
    name: "Ana Martínez",
    email: "ana@teamai.com",
    role: "admin", // Gerente
    avatar: "https://picsum.photos/seed/21/200"
  },
  {
    id: 2,
    name: "Carlos Ruiz",
    email: "carlos@teamai.com",
    role: "user", // Vendedor
    avatar: "https://picsum.photos/seed/22/200"
  }
];

export default function LoginView({ onLogin }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate network delay
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (user) {
        if (password === 'password') { // Dummy password check
            onLogin(user);
        } else {
            setError('Contraseña incorrecta (Usa: "password")');
            setLoading(false);
        }
      } else {
        setError('Usuario no encontrado');
        setLoading(false);
      }
    }, 800);
  };

  const demoLogin = (userIndex: number) => {
    setEmail(MOCK_USERS[userIndex].email);
    setPassword('password');
  };

  const handleSocialLogin = () => {
    // In a real app, this would trigger OAuth flow
    alert("Integración SSO próximamente disponible");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-center text-white">
          <div className="mx-auto bg-white/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm">
            <BrainCircuit size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold">Team AI Sales</h1>
          <p className="text-blue-100 text-sm mt-2">Plataforma de Inteligencia Comercial</p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Correo Corporativo</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="nombre@empresa.com"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="text-red-500 text-sm bg-red-50 p-2 rounded-lg text-center">
                {error}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 disabled:opacity-70"
            >
              {loading ? (
                <span className="animate-pulse">Verificando...</span>
              ) : (
                <>
                  Ingresar <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Social Login */}
          <div className="mt-6">
              <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-slate-500">O continúa con</span>
                  </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                  <button onClick={handleSocialLogin} className="flex items-center justify-center gap-2 w-full p-2 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors">
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      <span className="text-sm font-medium text-slate-600">Google</span>
                  </button>
                  <button onClick={handleSocialLogin} className="flex items-center justify-center gap-2 w-full p-2 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors">
                      <svg className="w-5 h-5" viewBox="0 0 21 21">
                          <rect x="1" y="1" width="9" height="9" fill="#f25022"/>
                          <rect x="11" y="1" width="9" height="9" fill="#7fba00"/>
                          <rect x="1" y="11" width="9" height="9" fill="#00a4ef"/>
                          <rect x="11" y="11" width="9" height="9" fill="#ffb900"/>
                      </svg>
                      <span className="text-sm font-medium text-slate-600">Microsoft</span>
                  </button>
              </div>
          </div>

          {/* Quick Login for Testing */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs text-center text-slate-400 uppercase tracking-wider font-semibold mb-4">Accesos Rápidos</p>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => demoLogin(0)}
                className="flex flex-col items-center p-3 bg-slate-50 border border-slate-300 rounded-xl hover:bg-slate-200 hover:border-slate-400 transition-all group"
              >
                <div className="p-2 bg-purple-100 rounded-full text-purple-600 mb-2 group-hover:scale-110 transition-transform">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-xs font-bold text-slate-600">Gerente</span>
                <span className="text-[10px] text-slate-500">Admin</span>
              </button>
              
              <button 
                onClick={() => demoLogin(1)}
                className="flex flex-col items-center p-3 bg-slate-50 border border-slate-300 rounded-xl hover:bg-slate-200 hover:border-slate-400 transition-all group"
              >
                <div className="p-2 bg-emerald-100 rounded-full text-emerald-600 mb-2 group-hover:scale-110 transition-transform">
                  <UserIcon size={20} />
                </div>
                <span className="text-xs font-bold text-slate-600">Vendedor</span>
                <span className="text-[10px] text-slate-500">Usuario</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}