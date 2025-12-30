import React from 'react';
import { ShieldCheck, Users, Search, Check, AlertTriangle } from 'lucide-react';
import { Card } from './UIComponents';
import { GovernanceRule } from '../types';

const GOVERNANCE_RULES: GovernanceRule[] = [
  { title: "Privacidad de Datos", desc: "Nunca ingresar nombres reales de clientes, cifras financieras confidenciales o secretos industriales en LLMs públicos.", icon: "ShieldCheck" },
  { title: "Verificación Humana", desc: "Todo contenido generado por IA debe ser revisado y editado por el humano responsable antes de enviarse al cliente.", icon: "Users" },
  { title: "Transparencia", desc: "Si la IA genera un análisis de mercado completo, se debe verificar la fuente de los datos independientemente.", icon: "Search" },
];

export default function GovernanceView() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl shadow-sm flex flex-col sm:flex-row gap-4 items-start">
        <div className="p-2 bg-amber-100 rounded-lg shrink-0">
             <AlertTriangle className="text-amber-600" size={24} />
        </div>
        <div>
          <h3 className="font-bold text-amber-900 text-lg">Protocolo de Seguridad IA</h3>
          <p className="text-amber-800 mt-1 leading-relaxed">
            Todas las herramientas de IA utilizadas deben estar aprobadas por el departamento de IT. 
            Compartir datos sensibles de clientes en herramientas públicas está estrictamente prohibido y monitoreado.
          </p>
        </div>
      </div>

      <div className="grid gap-4 mt-8">
        <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
            <ShieldCheck className="text-blue-600" size={20}/>
            Reglas de Oro (Hacer y No Hacer)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GOVERNANCE_RULES.map((rule, idx) => (
            <Card key={idx} className="p-6 flex flex-col gap-4 border-t-4 border-t-blue-500">
                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-blue-600 mb-2">
                {rule.icon === 'ShieldCheck' && <ShieldCheck size={24} />}
                {rule.icon === 'Users' && <Users size={24} />}
                {rule.icon === 'Search' && <Search size={24} />}
                </div>
                <div>
                <h4 className="font-bold text-slate-800 text-lg">{rule.title}</h4>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">{rule.desc}</p>
                </div>
            </Card>
            ))}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-bold text-slate-800 text-lg mb-4">Herramientas Aprobadas</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['ChatGPT Enterprise', 'Salesforce Einstein', 'HubSpot AI', 'Claude Pro'].map((tool) => (
            <div key={tool} className="bg-white border border-slate-200 rounded-xl p-4 text-center text-sm font-semibold text-slate-700 flex flex-col items-center justify-center gap-3 shadow-sm hover:border-emerald-200 hover:bg-emerald-50/30 transition-colors cursor-default">
              <div className="p-1.5 bg-emerald-100 rounded-full">
                <Check size={16} className="text-emerald-600" /> 
              </div>
              {tool}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}