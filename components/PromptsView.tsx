import React, { useState } from 'react';
import { Plus, Check, Trash2, Copy, Search, Tag } from 'lucide-react';
import { Card, Badge, Button } from './UIComponents';
import { Prompt } from '../types';

interface PromptsViewProps {
  prompts: Prompt[];
  setPrompts: React.Dispatch<React.SetStateAction<Prompt[]>>;
}

export default function PromptsView({ prompts, setPrompts }: PromptsViewProps) {
  const [showAddPrompt, setShowAddPrompt] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newPrompt, setNewPrompt] = useState({ title: '', category: 'Prospección', content: '', tags: '' });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleAddPrompt = () => {
    if (!newPrompt.title || !newPrompt.content) return;
    const promptToAdd: Prompt = {
      id: Date.now(),
      title: newPrompt.title,
      category: newPrompt.category,
      content: newPrompt.content,
      tags: newPrompt.tags.split(',').map(t => t.trim()).filter(Boolean)
    };
    setPrompts([promptToAdd, ...prompts]);
    setNewPrompt({ title: '', category: 'Prospección', content: '', tags: '' });
    setShowAddPrompt(false);
  };

  const handleDeletePrompt = (id: number) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este prompt?")) {
      setPrompts(prompts.filter(p => p.id !== id));
    }
  };

  const filteredPrompts = prompts.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Biblioteca de Prompts</h2>
          <p className="text-slate-500">Plantillas de comunicación B2B estandarizadas</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Buscar prompts..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <Button 
            onClick={() => setShowAddPrompt(!showAddPrompt)}
            variant={showAddPrompt ? "secondary" : "primary"}
          >
            {showAddPrompt ? <Check size={18} /> : <Plus size={18} />}
            <span className="hidden sm:inline">{showAddPrompt ? "Cerrar" : "Nuevo Prompt"}</span>
          </Button>
        </div>
      </div>

      {/* Add Prompt Form */}
      {showAddPrompt && (
        <Card className="p-6 bg-slate-50 border-slate-200 shadow-inner">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800">Crear Nuevo Prompt Estándar</h3>
            <button onClick={() => setShowAddPrompt(false)} className="text-slate-400 hover:text-slate-600"><Check size={20} className="rotate-45" /></button>
          </div>
          <div className="grid gap-4">
            <input 
              className="w-full p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" 
              placeholder="Título del Prompt (ej: Email de Prospección en Frío)"
              value={newPrompt.title}
              onChange={(e) => setNewPrompt({...newPrompt, title: e.target.value})}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select 
                className="p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                value={newPrompt.category}
                onChange={(e) => setNewPrompt({...newPrompt, category: e.target.value})}
              >
                <option>Prospección</option>
                <option>Negociación</option>
                <option>Cierre</option>
                <option>Administrativo</option>
                <option>Marketing</option>
              </select>
              <input 
                className="p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" 
                placeholder="Etiquetas (separadas por coma)"
                value={newPrompt.tags}
                onChange={(e) => setNewPrompt({...newPrompt, tags: e.target.value})}
              />
            </div>
            <textarea 
              className="w-full p-3 bg-white border border-slate-300 rounded-lg h-32 font-mono text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none" 
              placeholder="Escribe tu prompt aquí. Usa [CORCHETES] para variables."
              value={newPrompt.content}
              onChange={(e) => setNewPrompt({...newPrompt, content: e.target.value})}
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setShowAddPrompt(false)}>Cancelar</Button>
              <Button onClick={handleAddPrompt}>Guardar en Biblioteca</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Prompts Grid */}
      <div className="grid gap-4">
        {filteredPrompts.length === 0 ? (
           <div className="text-center py-12 text-slate-400 bg-white rounded-xl border border-dashed border-slate-200">
             <Search size={48} className="mx-auto mb-2 opacity-20" />
             <p>No se encontraron prompts con tu búsqueda.</p>
           </div>
        ) : (
          filteredPrompts.map((prompt) => (
            <Card key={prompt.id} className="group hover:border-blue-300 transition-all duration-300">
              <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge type={
                        prompt.category === 'Prospección' ? 'orange' : 
                        prompt.category === 'Negociación' ? 'purple' :
                        prompt.category === 'Cierre' ? 'success' : 'default'
                      }>
                        {prompt.category}
                      </Badge>
                      <h3 className="font-bold text-slate-800 text-lg leading-tight">{prompt.title}</h3>
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                     <button 
                      onClick={() => handleDeletePrompt(prompt.id)}
                      className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleCopy(prompt.content)}
                      className="flex items-center gap-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors text-sm font-medium border border-transparent hover:border-blue-100"
                    >
                      <Copy size={16} /> <span className="hidden sm:inline">Copiar</span>
                    </button>
                  </div>
                </div>
                
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 font-mono text-sm text-slate-600 whitespace-pre-wrap leading-relaxed relative overflow-hidden">
                  {prompt.content}
                </div>
                
                <div className="mt-4 flex flex-wrap gap-2">
                  {prompt.tags.map((tag, i) => (
                    <span key={i} className="flex items-center gap-1 text-xs text-slate-500 bg-white border border-slate-200 px-2 py-1 rounded-md">
                      <Tag size={10} className="opacity-50" /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}