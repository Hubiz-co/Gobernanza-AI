import React from 'react';
import { Plus, ShieldCheck } from 'lucide-react';
import { Card, Badge } from './UIComponents';
import { TeamMember, User } from '../types';

interface TeamViewProps {
  team: TeamMember[];
  currentUser: User | null;
}

export default function TeamView({ team, currentUser }: TeamViewProps) {
  // Solo los administradores pueden ver los controles de gestión
  const isAdmin = currentUser?.role === 'admin';

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Gestión del Equipo</h2>
        {isAdmin && (
          <button className="text-sm bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50 font-medium shadow-sm transition-colors">
            Descargar Reporte
          </button>
        )}
      </div>
      
      {!isAdmin && (
        <div className="bg-blue-50 text-blue-800 p-4 rounded-lg flex items-center gap-3 text-sm border border-blue-100">
            <ShieldCheck size={18} />
            <span>Estás viendo el equipo en modo lectura. Contacta a tu gerente para realizar cambios.</span>
        </div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member) => (
          <Card key={member.id} className="p-6 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
            {/* Highlight current user */}
            {currentUser?.email.includes(member.name.split(' ')[0].toLowerCase()) && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] px-2 py-1 rounded-bl-lg font-bold">
                    TÚ
                </div>
            )}
            
            <div className="relative mb-4">
                <img 
                    src={`https://picsum.photos/seed/${member.id + 10}/200`} 
                    alt={member.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-slate-50 shadow-sm group-hover:scale-105 transition-transform"
                />
                <div className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-2 border-white ${member.adoption > 70 ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
            </div>
            
            <h3 className="font-bold text-lg text-slate-800">{member.name}</h3>
            <p className="text-slate-500 text-sm mb-6">{member.role}</p>
            
            <div className="w-full space-y-4 bg-slate-50 p-4 rounded-xl">
              <div className="flex justify-between text-xs font-semibold text-slate-600 uppercase tracking-wide">
                <span>Adopción IA</span>
                <span>{member.adoption}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-1000 ${member.adoption > 80 ? 'bg-emerald-500' : member.adoption > 50 ? 'bg-blue-500' : 'bg-amber-500'}`} 
                  style={{ width: `${member.adoption}%` }}
                ></div>
              </div>
              <div className="pt-1 flex justify-center">
                <Badge type={member.adoption > 80 ? "success" : member.adoption > 50 ? "blue" : "warning"}>
                  {member.status}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
        
        {isAdmin && (
          <button className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all cursor-pointer min-h-[300px] group">
            <div className="p-4 bg-slate-100 rounded-full group-hover:bg-blue-100 transition-colors mb-3">
               <Plus size={32} />
            </div>
            <span className="font-medium">Agregar Miembro</span>
          </button>
        )}
      </div>
    </div>
  );
}