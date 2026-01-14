"use client";

import { motion } from "framer-motion";
import {
  Shield, Monitor, FileText, CheckCircle, ArrowRight, MapPin, Phone, Mail,
  Instagram, Facebook, Zap, ShieldAlert, ChevronRight, Menu, Users,
  Settings, Camera, Search, HelpCircle, Star, Quote
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const servicos = [
    {
      title: "Vigilancia Patrimonial",
      desc: "Proteção ostensiva para empresas, condomínios e indústrias com equipe altamente treinada.",
      icon: <Shield className="w-8 h-8 text-primary" />,
      image: "/service-vigilancia.png"
    },
    {
      title: "Portaria e Controle de Acesso",
      desc: "Gestão inteligente de entrada e saída com tecnologia de reconhecimento e processos rigorosos.",
      icon: <Users className="w-8 h-8 text-primary" />,
      image: "/service-portaria.png"
    },
    {
      title: "Monitoramento 24h",
      desc: "Central tática operando em tempo real com pronta resposta armada e suporte tecnológico.",
      icon: <Monitor className="w-8 h-8 text-primary" />,
      image: "/service-monitoramento.png"
    },
    {
      title: "Rondas Motorizadas",
      desc: "Patrulhamento preventivo estratégico para garantir a vigilância constante em perímetros amplos.",
      icon: <Zap className="w-8 h-8 text-primary" />,
      image: "/service-rondas.png"
    },
    {
      title: "Consultoria de Segurança",
      desc: "Análise de vulnerabilidade e desenho de projetos personalizados para redução de riscos.",
      icon: <Search className="w-8 h-8 text-primary" />,
      image: "/hero-bg.png" // Placeholder
    },
    {
      title: "Soluções de CFTV e Tecnologia",
      desc: "Instalação e manutenção de sistemas avançados de câmeras com acesso remoto via app.",
      icon: <Camera className="w-8 h-8 text-primary" />,
      image: "/service-monitoramento.png" // Secondary usage
    }
  ];

  const faqs = [
    { q: "A empresa possui certificação da Polícia Federal?", a: "Sim, operamos em total conformidade com a legislação vigente e possuímos todas as autorizações dos órgãos reguladores." },
    { q: "Qual o tempo médio de resposta em caso de disparo de alarme?", a: "Nossa média de chegada em campo é de 5 a 8 minutos para as áreas cobertas pelas nossas bases descentralizadas." },
    { q: "Posso acompanhar as câmeras pelo celular?", a: "Sim, todos os nossos sistemas de CFTV contam com aplicativo exclusivo para monitoramento em tempo real de qualquer lugar." },
    { q: "Como funciona o portal do cliente?", a: "Através do portal você tem acesso a faturas, 2ª via de boletos, relatórios de ocorrências e pode solicitar suporte técnico direto pela plataforma." }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-primary selection:text-white font-sans uppercase italic">
      <div className="noise" />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <Shield className="w-10 h-10 text-primary fill-primary/10" />
            <span className="text-2xl font-black tracking-tighter">
              VIGILA<span className="text-primary">TECH</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-10 text-[10px] font-black tracking-[0.3em] text-slate-400">
            <a href="#sobre" className="hover:text-primary transition-colors">Sobre</a>
            <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
            <a href="#clientes" className="hover:text-primary transition-colors">Clientes</a>
            <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/login" className="hidden sm:block text-[10px] font-black tracking-[0.3em] hover:text-primary transition-colors">
              Portal do Cliente
            </Link>
            <button className="bg-primary hover:bg-red-700 text-white px-8 py-4 text-[10px] font-black tracking-[0.4em] transition-all skew-x-[-10deg]">
              <span className="inline-block skew-x-[10deg]">Orçamento</span>
            </button>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/service-monitoramento.png" alt="Security Command Center" fill className="object-cover opacity-40" priority />
          <div className="absolute inset-0 hero-gradient" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-20">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <h1 className="text-7xl md:text-[110px] font-black leading-[0.85] mb-8 tracking-tighter">
              SEGURANÇA <br /> <span className="text-primary italic">SEM FALHAS</span>
            </h1>
            <p className="text-lg text-slate-300 mb-12 max-w-lg leading-relaxed normal-case not-italic font-medium">
              Vigilância patrimonial de alta performance e tecnologia de monitoramento 24h.
              Garantimos a blindagem do seu patrimônio com inteligência e prontidão.
            </p>
            <div className="flex gap-4">
              <a href="#contato" className="bg-white text-black px-10 py-5 text-[11px] font-black tracking-[0.3em] hover:bg-primary hover:text-white transition-all">Consultoria Grátis</a>
              <a href="#servicos" className="border border-white/20 text-white px-10 py-5 text-[11px] font-black tracking-[0.3em] hover:bg-white/5 transition-all">Nossos Serviços</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Sobre (A Empresa) */}
      <section id="sobre" className="py-40 px-6 bg-secondary relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 text-9xl font-black text-white/5 select-none">V-TECH</div>
            <h2 className="text-6xl font-black mb-8 leading-none">LEGADO EM <br /><span className="text-primary">VIGILÂNCIA</span></h2>
            <div className="space-y-6 text-slate-400 not-italic normal-case text-lg font-medium leading-relaxed">
              <p>Com mais de 15 anos no mercado, a VigilaTech nasceu com a missão de redefinir os padrões de segurança privada, integrando o fator humano altamente treinado com o que há de mais avançado em tecnologia de monitoramento.</p>
              <p>Não entregamos apenas vigilantes; entregamos um ecossistema de proteção contínua que utiliza inteligência de dados e pronta resposta tática para antecipar ameaças antes que elas se tornem riscos reais.</p>
            </div>
            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-white/5">
              <div>
                <p className="text-4xl font-black text-primary">1500+</p>
                <p className="text-xs font-black tracking-widest text-slate-500 uppercase mt-2">Postos Ativos</p>
              </div>
              <div>
                <p className="text-4xl font-black text-primary">05 MIN</p>
                <p className="text-xs font-black tracking-widest text-slate-500 uppercase mt-2">Média de Resposta</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-square">
            <Image src="/patrol-car.png" alt="Tactical Vehicle" fill className="object-cover transition-all duration-1000 p-1 border border-primary/20" />
            <div className="absolute -bottom-10 -right-10 bg-primary p-12 hidden lg:block">
              <Shield className="w-20 h-20 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Serviços com Imagens */}
      <section id="servicos" className="py-40 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <span className="text-primary font-black tracking-[0.5em] text-xs">Full Safety Stack</span>
            <h2 className="text-6xl md:text-8xl font-black mt-4 uppercase">SOLUÇÕES <span className="text-primary">TÁTICAS</span></h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicos.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-secondary/30 border border-white/5 overflow-hidden group"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6 p-3 bg-primary text-white">
                    {s.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black mb-4 uppercase leading-tight group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-slate-500 not-italic normal-case text-sm leading-relaxed mb-8">{s.desc}</p>
                  <Link href="#contato" className="inline-flex items-center gap-2 text-[10px] font-black tracking-widest text-white group-hover:text-primary transition-colors border-b border-primary pb-1">
                    SOLICITAR DETALHES <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Clientes (Social Proof) */}
      <section id="clientes" className="py-32 px-6 bg-white text-black overflow-hidden shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <p className="text-xs font-black tracking-[0.4em] uppercase text-slate-400 mb-4 underline decoration-primary decoration-2 underline-offset-8">Confiança Blindada</p>
          <h2 className="text-4xl font-black uppercase italic">Empresas que <span className="text-primary">Dominam</span> seu Mercado com Nossa Proteção</h2>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-40 grayscale contrast-125">
          {["CORP-TECH", "GLOBAL BANK", "SMART LOG", "ALPHA IND", "PREMIUM MALL", "SAFE PORT"].map((c, i) => (
            <span key={i} className="text-3xl font-black italic tracking-tighter hover:text-primary cursor-default transition-colors">{c}</span>
          ))}
        </div>
      </section>

      {/* 5. Depoimentos */}
      <section className="py-40 px-6 bg-secondary relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <Quote className="w-16 h-16 text-primary mx-auto mb-8 opacity-20" />
            <h2 className="text-5xl font-black uppercase italic">Vozes da <span className="text-primary">Linha de Frente</span></h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {[
              { n: "Ricardo Almeida", c: "Gerente de Operações - LogiPrime", t: "A transição para a VigilaTech mudou nossa percepção de segurança. A automação das faturas pelo portal removeu um peso burocrático imenso." },
              { n: "Dra. Helena Souza", c: "Diretora - Hospital Santa Fé", t: "A Portaria e Controle de Acesso são exemplares. A educação e o rigor técnico dos funcionários transmitem total segurança aos nossos pacientes." }
            ].map((d, i) => (
              <div key={i} className="p-12 border border-white/5 bg-black/40 relative hover:border-primary/50 transition-colors">
                <p className="text-xl italic text-slate-300 mb-10 not-italic normal-case leading-relaxed font-medium">"{d.t}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center text-white font-black italic text-xl">{d.n[0]}</div>
                  <div>
                    <h4 className="font-black uppercase tracking-wider">{d.n}</h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">{d.c}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ (Central de Dúvidas) */}
      <section className="py-40 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-black mb-16 uppercase italic text-center">Respostas <span className="text-primary">Imediatas</span></h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="border border-white/5 bg-secondary/20 hover:border-primary/30 transition-colors">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-8 text-left group"
                >
                  <span className="text-xl font-bold uppercase italic tracking-wider group-hover:text-primary transition-colors underline decoration-white/10">{f.q}</span>
                  <ChevronRight className={`w-6 h-6 text-primary transition-transform ${activeFaq === i ? 'rotate-90' : ''}`} />
                </button>
                {activeFaq === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="px-8 pb-8 text-slate-400 not-italic normal-case font-medium leading-relaxed"
                  >
                    {f.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA & Rodapé Contextual */}
      <section id="contato" className="pt-40 bg-white text-black overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-32 mb-40">
          <div>
            <h2 className="text-7xl font-black leading-none mb-10 italic uppercase">ESTAMOS <br /><span className="text-primary">PRONTOS.</span></h2>
            <p className="text-xl text-slate-600 mb-12 not-italic normal-case font-medium">Seu diagnóstico de segurança está a um clique de distância. Preencha o formulário para um orçamento estratégico.</p>
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-black text-white flex items-center justify-center italic font-black text-2xl">24h</div>
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-400">Linha Direta</p>
                  <p className="text-3xl font-black italic">0800 500 2000</p>
                </div>
              </div>
            </div>
          </div>

          <form className="space-y-6">
            <input type="text" placeholder="Seu Nome / Empresa" className="w-full bg-slate-100 p-6 border-none outline-none focus:ring-2 ring-primary font-black uppercase text-xs tracking-widest" />
            <input type="text" placeholder="WhatsApp" className="w-full bg-slate-100 p-6 border-none outline-none focus:ring-2 ring-primary font-black uppercase text-xs tracking-widest" />
            <select className="w-full bg-slate-100 p-6 border-none outline-none focus:ring-2 ring-primary font-black uppercase text-xs tracking-widest">
              <option>Vigilância Patrimonial</option>
              <option>Monitoramento 24h</option>
              <option>CFTV e Tecnologia</option>
            </select>
            <button className="w-full bg-black text-white py-8 font-black uppercase tracking-[0.5em] italic hover:bg-primary transition-all">Solicitar Blindagem</button>
          </form>
        </div>

        {/* Rodapé Oficial */}
        <footer className="bg-black text-white py-24 px-6 relative z-10 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-3">
              <Shield className="w-10 h-10 text-primary fill-primary/10" />
              <span className="text-3xl font-black tracking-tighter">VIGILA<span className="text-primary">TECH</span></span>
            </div>

            <div className="flex gap-12 text-[10px] font-black tracking-widest">
              <a href="#" className="hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            </div>

            <p className="text-[9px] font-black tracking-[0.5em] text-slate-600 italic">CERTIFICAÇÃO FEDERAL PROTECTED © 2026</p>
          </div>
        </footer>
      </section>
    </main>
  );
}
