"use client";

import { motion } from "framer-motion";
import { Shield, ArrowRight, Lock, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        router.push("/portal/dashboard");
    };

    return (
        <main className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
            <div className="noise" />
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-12">
                    <Link href="/" className="inline-flex items-center gap-3 mb-8 group">
                        <Shield className="w-12 h-12 text-primary fill-primary/10 group-hover:scale-110 transition-transform" />
                        <span className="text-3xl font-black tracking-tighter uppercase italic">
                            VIGILA<span className="text-primary">TECH</span>
                        </span>
                    </Link>
                    <h1 className="text-2xl font-black uppercase italic tracking-widest text-white">Portal do Cliente</h1>
                    <p className="text-slate-500 text-sm mt-2 uppercase tracking-widest font-bold">Acesse sua blindagem digital</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-secondary/30 p-10 border border-white/5 shadow-2xl backdrop-blur-xl relative"
                >
                    <div className="absolute -top-[1px] -left-[1px] w-12 h-12 border-t-2 border-l-2 border-primary" />

                    <form className="space-y-8" onSubmit={handleLogin}>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 flex items-center gap-2">
                                <User className="w-3 h-3 text-primary" /> Identificação / CPF
                            </label>
                            <div className="relative group">
                                <input
                                    type="text"
                                    placeholder="000.000.000-00"
                                    className="w-full bg-black/50 border-b border-white/10 p-4 focus:border-primary outline-none transition-all font-bold text-white tracking-widest"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 flex items-center gap-2">
                                <Lock className="w-3 h-3 text-primary" /> Senha de Acesso
                            </label>
                            <div className="relative group">
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-black/50 border-b border-white/10 p-4 focus:border-primary outline-none transition-all font-bold text-white tracking-widest"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" className="hidden" />
                                <div className="w-4 h-4 border border-white/20 group-hover:border-primary transition-colors flex items-center justify-center">
                                    <div className="w-2 h-2 bg-primary scale-0 group-hover:scale-100 transition-transform" />
                                </div>
                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Lembrar acesso</span>
                            </label>
                            <Link href="#" className="text-[9px] font-black uppercase tracking-widest text-primary hover:underline">Esqueci a senha</Link>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary text-white py-6 font-black uppercase tracking-[0.6em] italic hover:bg-red-800 transition-all flex items-center justify-center gap-3 group"
                        >
                            Autenticar
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </button>
                    </form>
                </motion.div>

                <p className="text-center mt-12 text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 italic">
                    Conexão Segura com Criptografia de Ponta
                </p>
            </div>
        </main>
    );
}
