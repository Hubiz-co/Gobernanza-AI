import React from 'react';
import { BrainCircuit, FileText, BarChart3, ShieldCheck } from 'lucide-react';
import { Card, Badge } from './UIComponents';
import { Prompt } from '../types';

interface DashboardViewProps {
  promptsCount: number;
}

export default function DashboardView({ promptsCount }: DashboardViewProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 flex items-center space-x-4 border-l-4 border-l-blue-500 hover:translate-y-[-2px] transition-transform">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><BrainCircuit size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Adopción IA</p>
            <h3 className="text-2xl font-bold text-slate-800">78%</h3>
          </div>
        </Card>
        <Card className="p-5 flex items-center space-x-4 border-l-4 border-l-purple-500 hover:translate-y-[-2px] transition-transform">
          <div className="p-3 bg-purple-50 rounded-xl text-purple-600"><FileText size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Prompts Activos</p>
            <h3 className="text-2xl font-bold text-slate-800">{promptsCount}</h3>
          </div>
        </Card>
        <Card className="p-5 flex items-center space-x-4 border-l-4 border-l-emerald-500 hover:translate-y-[-2px] transition-transform">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><BarChart3 size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Ahorro/Sem</p>
            <h3 className="text-2xl font-bold text-slate-800">12h</h3>
          </div>
        </Card>
        <Card className="p-5 flex items-center space-x-4 border-l-4 border-l-amber-500 hover:translate-y-[-2px] transition-transform">
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600"><ShieldCheck size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Gobernanza</p>
            <h3 className="text-2xl font-bold text-slate-800">9.2/10</h3>
          </div>
        </Card>
      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              Actividad Reciente
            </h3>
          </div>
          <Card className="p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                  <tr>
                    <th className="p-4">Usuario</th>
                    <th className="p-4">Acción</th>
                    <th className="p-4">Herramienta</th>
                    <th className="p-4 text-right">Tiempo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-medium text-slate-700">Ana Martínez</td>
                    <td className="p-4 text-slate-600">Generó Propuesta Comercial</td>
                    <td className="p-4"><Badge type="purple">ChatGPT 4</Badge></td>
                    <td className="p-4 text-right text-slate-400">Hace 10 min</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-medium text-slate-700">Carlos Ruiz</td>
                    <td className="p-4 text-slate-600">Resumió Call de Ventas</td>
                    <td className="p-4"><Badge type="blue">Notion AI</Badge></td>
                    <td className="p-4 text-right text-slate-400">Hace 1 hr</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-medium text-slate-700">Lucía Gómez</td>
                    <td className="p-4 text-slate-600">Creó Email de Seguimiento</td>
                    <td className="p-4"><Badge type="warning">Claude 3</Badge></td>
                    <td className="p-4 text-right text-slate-400">Hace 3 hrs</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-800">Objetivos Mensuales</h3>
          <Card className="p-6 space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-slate-700">Estandarización de Prompts</span>
                <span className="text-blue-600 font-bold">85%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-slate-700">Capacitación de Equipo</span>
                <span className="text-emerald-600 font-bold">60%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-emerald-500 h-2.5 rounded-full transition-all duration-1000" style={{ width: '60%' }}></div>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-100">
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-500 italic leading-relaxed">
                  "La IA no reemplazará a los vendedores, pero los vendedores que usen IA reemplazarán a los que no."
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}