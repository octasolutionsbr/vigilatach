"use client";

import { motion } from "framer-motion";
import { Shield, AlertTriangle, CheckCircle, Clock, CreditCard, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    const stats = [
        { label: "Status do Sistema", val: "Ativo", icon: Shield, color: "text-green-500" },
        { label: "Próxima Fatura", val: "R$ 250,00", icon: CreditCard, color: "text-primary" },
        { label: "Última Ronda", val: "Há 45 min", icon: Clock, color: "text-white" },
        { label: "Alertas Pendentes", val: "0", icon: AlertTriangle, color: "text-slate-500" },
    ];

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="flex justify-between items-end border-b border-white/5 pb-10">
                <div>
                    <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 block underline underline-offset-8 decoration-2">Visão Geral</span>
                    <h1 className="text-5xl font-black italic uppercase italic">Bem-vindo, <br />Humberto Filho</h1>
                </div>
                <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Protocolo da Sessão</p>
                    <p className="font-mono text-primary text-sm">#VX-9982-2026</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((s, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-8 bg-secondary/30 border border-white/5 hover:border-primary/30 transition-all group"
                    >
                        <s.icon className={`w-8 h-8 mb-6 ${s.color}`} />
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">{s.label}</p>
                        <p className="text-2xl font-black italic uppercase text-white">{s.val}</p>
                    </motion.div>
                ))}
            </div>

            {/* Proteção de Ativos & Atividade Recente */}
            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-black uppercase italic flex items-center gap-3">
                        <Shield className="w-6 h-6 text-primary" />
                        Ativos sob Proteção
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            { name: "Unidade Residencial A1", status: "Monitorado", detail: "Perímetro Integrado", tech: "CFTV + Sensores" },
                            { name: "Área de Lazer & Piscina", status: "Monitorado", detail: "Cerca Eletrônica Ativa", tech: "Infravermelho" },
                            { name: "Garagem Coletiva G2", status: "Protegido", detail: "Controle de Acesso Biométrico", tech: "RFID" },
                            { name: "Portaria Principal", status: "Operacional", detail: "Presença Física 24h", tech: "Rádio VHF" },
                        ].map((asset, i) => (
                            <div key={i} className="p-8 border border-white/5 bg-secondary/20 relative group hover:border-primary/50 transition-all">
                                <div className="flex justify-between items-start mb-6">
                                    <h4 className="font-black uppercase italic text-lg leading-tight">{asset.name}</h4>
                                    <span className="text-[10px] font-black uppercase px-2 py-1 bg-green-500/10 text-green-500 border border-green-500/20">{asset.status}</span>
                                </div>
                                <div className="space-y-4">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Detalhe Operacional: <span className="text-white">{asset.detail}</span></p>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Tecnologia Aplicada: <span className="text-primary">{asset.tech}</span></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-black uppercase italic">Log de Segurança</h3>
                    <div className="space-y-4">
                        {[
                            { t: "Ronda Motorizada Concluída", d: "Setor Norte - Sem alterações", time: "16:20" },
                            { t: "Cerca Eletrônica Ativada", d: "Muro Perimetral Leste", time: "16:05" },
                            { t: "Acesso de Visitante", d: "Placa: ABC-1234", time: "15:45" },
                            { t: "Teste de Link Central", d: "Sinal de batimento cardíaco OK", time: "14:00" },
                        ].map((a, i) => (
                            <div key={i} className="p-6 border border-white/5 bg-secondary/10 hover:bg-white/5 transition-colors group">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-black text-[11px] uppercase italic text-white group-hover:text-primary transition-colors">{a.t}</h4>
                                    <span className="text-[10px] font-mono text-slate-500">{a.time}</span>
                                </div>
                                <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">{a.d}</p>
                            </div>
                        ))}
                        <button className="w-full py-4 border border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
                            Auditar Histórico Completo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
