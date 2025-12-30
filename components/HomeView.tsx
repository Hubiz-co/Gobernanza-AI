import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Sparkles, LayoutGrid, FileText, 
  Mail, Calendar, Sheet, HardDrive, Cpu 
} from 'lucide-react';
import { Card, Button, Badge } from './UIComponents';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

const WORKSPACE_APPS = [
  { name: 'Gmail', icon: Mail, color: 'text-red-600', bg: 'bg-red-50', border: 'hover:border-red-200' },
  { name: 'Calendar', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50', border: 'hover:border-blue-200' },
  { name: 'Drive', icon: HardDrive, color: 'text-green-600', bg: 'bg-green-50', border: 'hover:border-green-200' },
  { name: 'Docs', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50', border: 'hover:border-blue-200' },
  { name: 'Sheets', icon: Sheet, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'hover:border-emerald-200' },
];

const MODELS = [
  { id: 'gemini-3-flash-preview', name: 'Gemini Flash (Rápido)' },
  { id: 'gemini-3-pro-preview', name: 'Gemini Pro (Razonamiento)' },
  { id: 'gemini-2.5-flash-preview-tts', name: 'Gemini Audio' },
];

export default function HomeView() {
  const [input, setInput] = useState('');
  const [selectedModel, setSelectedModel] = useState(MODELS[0].id);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: '¡Hola! Bienvenido a Team AI. Estoy conectado a tu suite de Google Workspace. ¿En qué puedo ayudarte hoy? Puedo redactar correos, analizar hojas de cálculo o agendar reuniones.',
      timestamp: new Date()
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    inputRef.current?.focus();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: aiMsgId,
      role: 'model',
      text: '',
      timestamp: new Date()
    }]);

    try {
      let accumulatedText = "";
      const stream = sendMessageToGemini(userMsg.text, selectedModel);

      for await (const chunk of stream) {
        accumulatedText += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === aiMsgId ? { ...msg, text: accumulatedText } : msg
        ));
        scrollToBottom();
      }
    } catch (error) {
      console.error("Error chat", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in h-[calc(100vh-140px)] flex flex-col">
      {/* Workspace Hub */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <LayoutGrid size={20} className="text-slate-500" />
          <h2 className="text-lg font-bold text-slate-800">Conexiones Workspace</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {WORKSPACE_APPS.map((app) => (
            <Card key={app.name} className={`p-3 flex items-center gap-3 cursor-pointer transition-all border border-transparent ${app.border} hover:shadow-md group`}>
              <div className={`p-2 rounded-lg ${app.bg} ${app.color} group-hover:scale-110 transition-transform`}>
                <app.icon size={20} />
              </div>
              <span className="font-medium text-slate-700 text-sm">{app.name}</span>
              <div className="ml-auto w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            </Card>
          ))}
        </div>
      </section>

      {/* Main Chat Interface */}
      <Card className="flex-1 flex flex-col overflow-hidden border-blue-100 shadow-md">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Asistente Gemini</h3>
              <p className="text-xs text-slate-500">Impulsado por Google AI</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Modelo:</span>
            <select 
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="text-sm border-slate-200 rounded-md py-1 px-2 bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer hover:bg-slate-50"
            >
              {MODELS.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-slate-200' : 'bg-blue-100'}`}>
                   {msg.role === 'user' ? <span className="font-bold text-xs">YO</span> : <Cpu size={16} className="text-blue-600" />}
                </div>
                <div 
                  className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-slate-50 text-slate-700 border border-slate-100 rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <Cpu size={16} className="text-blue-600" />
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-100">
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-4xl mx-auto">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Escribe un mensaje a ${MODELS.find(m => m.id === selectedModel)?.name}...`}
              className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm shadow-inner"
              disabled={isLoading}
            />
            <Button 
              onClick={() => {}} // Handled by form submit
              disabled={!input.trim() || isLoading}
              className="rounded-xl px-6"
            >
              <Send size={18} />
            </Button>
          </form>
          <p className="text-center text-[10px] text-slate-400 mt-2">
            La IA puede cometer errores. Por favor verifica la información importante.
          </p>
        </div>
      </Card>
    </div>
  );
}