"use client";

import { motion } from "framer-motion";
import { CreditCard, Download, ExternalLink, QrCode, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function FinanceiroPage() {
    const [showPix, setShowPix] = useState(false);

    const faturas = [
        { id: "INV-001", data: "10 Jan 2026", valor: "R$ 250,00", status: "PAGO", color: "text-green-500" },
        { id: "INV-002", data: "10 Fev 2026", valor: "R$ 250,00", status: "PENDENTE", color: "text-primary" },
        { id: "INV-003", data: "10 Mar 2026", valor: "R$ 250,00", status: "AGENDADO", color: "text-slate-500" },
    ];

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="flex justify-between items-end border-b border-white/5 pb-10">
                <div>
                    <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 block underline underline-offset-8 decoration-2">Gestão Financeira</span>
                    <h1 className="text-5xl font-black italic uppercase italic text-white">Faturamento <br />& Cobrança</h1>
                </div>
            </div>

            {/* Destaque Fatura Atual */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 border border-primary/20 bg-primary/5 flex flex-col md:flex-row items-center justify-between gap-12"
            >
                <div className="space-y-4">
                    <span className="px-4 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest italic">Vence em 2 dias</span>
                    <h3 className="text-4xl font-black italic uppercase">Fatura de Fevereiro</h3>
                    <p className="text-slate-400 font-medium">Relativa ao serviço de Vigilância Patrimonial e Monitoramento 24h.</p>
                </div>
                <div className="text-center md:text-right space-y-6">
                    <p className="text-5xl font-black italic text-white">R$ 250,00</p>
                    <button
                        onClick={() => setShowPix(true)}
                        className="bg-primary hover:bg-red-700 text-white px-10 py-5 text-[12px] font-black uppercase tracking-[0.5em] italic skew-x-[-12deg] transition-all"
                    >
                        <span className="inline-block skew-x-[12deg]">Pagar via PIX</span>
                    </button>
                </div>
            </motion.div>

            {/* Tabela de Histórico */}
            <div className="space-y-6">
                <h3 className="text-xl font-black uppercase italic italic">Histórico de Transações</h3>
                <div className="border border-white/5 bg-secondary/20 overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                <th className="p-8">Identificador</th>
                                <th className="p-8">Vencimento</th>
                                <th className="p-8">Valor Total</th>
                                <th className="p-8">Status</th>
                                <th className="p-8 text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm font-bold italic uppercase tracking-widest">
                            {faturas.map((f, i) => (
                                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-8">{f.id}</td>
                                    <td className="p-8 text-slate-400 font-mono">{f.data}</td>
                                    <td className="p-8 text-white">{f.valor}</td>
                                    <td className={`p-8 ${f.color} flex items-center gap-2`}>
                                        {f.status === "PAGO" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                                        {f.status}
                                    </td>
                                    <td className="p-8 text-right">
                                        <button className="p-3 hover:bg-primary transition-colors text-slate-500 hover:text-white">
                                            <Download className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal PIX Simulator */}
            {showPix && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-secondary p-12 border border-primary max-w-md w-full relative"
                    >
                        <button
                            onClick={() => setShowPix(false)}
                            className="absolute top-6 right-6 text-slate-500 hover:text-white font-black"
                        >
                            FECHAR [X]
                        </button>
                        <div className="text-center space-y-8">
                            <QrCode className="w-48 h-48 mx-auto text-white p-4 border-2 border-primary/20" />
                            <h4 className="text-2xl font-black uppercase italic italic">Escaneie o QR Code</h4>
                            <p className="text-sm text-slate-400 not-italic normal-case">O pagamento será identificado instantaneamente pelo nosso sistema e o comprovante será enviado para seu e-mail.</p>
                            <div className="bg-black p-4 border border-white/5 select-all cursor-pointer group">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 mb-2">Chave PIX Copia e Cola</p>
                                <p className="font-mono text-[10px] text-primary truncate group-hover:text-white transition-colors">00020101021126580014br.gov.bcb.pix0136vigilatech2026-recebimentos-taticos5204000053039865405250.00</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
