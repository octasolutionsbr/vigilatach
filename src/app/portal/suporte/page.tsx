"use client";

import { motion } from "framer-motion";
import { MessageSquare, Plus, Search, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export default function SuportePage() {
    const chamados = [
        { id: "TK-442", t: "Manutenção de Câmeras", d: "Câmera do portão norte intermitente.", s: "CONCLUÍDO", date: "05 Jan 2026", color: "text-green-500" },
        { id: "TK-458", t: "Ajuste de Cerca Elétrica", d: "Instalação de novas hastes no fundo.", s: "EM ANDAMENTO", date: "11 Jan 2026", color: "text-primary" },
    ];

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="flex justify-between items-end border-b border-white/5 pb-10">
                <div>
                    <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 block underline underline-offset-8 decoration-2">Centro de Suporte</span>
                    <h1 className="text-5xl font-black italic uppercase italic text-white">Chamados <br />& Manutenção</h1>
                </div>
                <button className="bg-primary hover:bg-red-700 text-white px-10 py-5 text-[12px] font-black uppercase tracking-[0.5em] italic skew-x-[-12deg] transition-all flex items-center gap-4">
                    <Plus className="w-5 h-5 skew-x-[12deg]" />
                    <span className="inline-block skew-x-[12deg]">Novo Chamado</span>
                </button>
            </div>

            {/* Grid de Busca e Filtros */}
            <div className="flex gap-4">
                <div className="flex-1 relative group">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="BUSCAR POR PROTOCOLO OU ASSUNTO..."
                        className="w-full bg-secondary/30 border border-white/5 p-6 pl-16 text-xs font-black uppercase tracking-widest outline-none focus:border-primary/50 transition-all"
                    />
                </div>
                <select className="bg-secondary/30 border border-white/5 px-8 text-[10px] font-black uppercase tracking-widest outline-none">
                    <option>TODOS OS STATUS</option>
                    <option>EM ANDAMENTO</option>
                    <option>CONCLUÍDOS</option>
                </select>
            </div>

            {/* Lista de Chamados */}
            <div className="grid gap-6">
                {chamados.map((c, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-10 border border-white/5 bg-secondary/10 hover:border-primary/20 transition-all flex flex-col md:flex-row justify-between gap-10 group"
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-mono text-primary font-bold">#{c.id}</span>
                                <div className="w-1.5 h-1.5 bg-white/20 rounded-full" />
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{c.date}</span>
                            </div>
                            <h3 className="text-2xl font-black italic uppercase group-hover:text-primary transition-colors">{c.t}</h3>
                            <p className="text-sm text-slate-400 not-italic normal-case font-medium">{c.d}</p>
                        </div>

                        <div className="flex flex-col md:items-end justify-center space-y-6">
                            <div className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-wider ${c.color}`}>
                                {c.s === "CONCLUÍDO" ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                                {c.s}
                            </div>
                            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] border-b border-primary pb-1 hover:text-primary transition-colors">
                                DETALHES DA INTERVENÇÃO <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* CTA Suporte Emergencial */}
            <div className="p-10 bg-white text-black flex items-center justify-between border-l-[12px] border-primary">
                <div className="space-y-2">
                    <h4 className="text-2xl font-black italic uppercase">Suporte de Emergência</h4>
                    <p className="text-sm font-medium not-italic">Caso o sistema apresente falha crítica, ligue imediatamente para nossa central tática.</p>
                </div>
                <div className="text-right">
                    <p className="text-3xl font-black italic">0800 500 2000</p>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Atendimento 24h Prioritário</p>
                </div>
            </div>
        </div>
    );
}
