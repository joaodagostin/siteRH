/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  Target,
  Zap,
  ShieldCheck,
  Star,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Check,
  LayoutIcon,
  MessageSquare,
  Lightbulb,
  Search,
  UserPlus,
  Users2,
  BrainCircuit,
  MessageCircle,
  Gem,
  Award,
  BookOpen,
  Calendar,
  Lock,
  Smartphone,
  MousePointer2,
  Play,
  X
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

// --- Components ---

const SectionTitle = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16 px-4">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-3xl md:text-4xl font-bold font-display ${light ? 'text-white' : 'text-slate-900'} mb-4`}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`max-w-2xl mx-auto text-lg ${light ? 'text-white/70' : 'text-slate-600'}`}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all"
  >
    <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center mb-6">
      <Icon className="text-brand-purple w-6 h-6" />
    </div>
    <h3 className="text-xl font-semibold mb-3 font-display">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
);

const AccordionItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 last:border-none">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-brand-purple transition-colors group"
      >
        <span className="text-lg font-medium pr-4">{question}</span>
        {isOpen ? <ChevronUp className="w-5 h-5 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 flex-shrink-0" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    
  );
};

export default function App() {
  const [showMobileCta, setShowMobileCta] = useState(false);
  const [isHeroVideoOpen, setIsHeroVideoOpen] = useState(false);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const [showUpsellPopup, setShowUpsellPopup] = useState(false);

  const previewVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileCta(window.scrollY > 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePlayPreview = async () => {
  setIsPreviewPlaying(true);

  if (previewVideoRef.current) {
    previewVideoRef.current.muted = false;

    try {
      await previewVideoRef.current.play();
    } catch (error) {
      console.log(error);
    }
  }
};

  return (
    <div className="min-h-screen">
      {/* --- HERO SECTION --- */}
      <section className="gradient-hero relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

            {/* TEXTO */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-brand-mint text-sm font-medium mb-8"
              >
                <div className="w-2 h-2 rounded-full bg-brand-mint animate-pulse" />
                Material digital pronto para aplicar
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                200 Dinâmicas Criativas para{" "}
                <span className="text-gradient">RH Moderno</span>
              </h1>

              <p className="text-lg md:text-xl text-white/80 mb-8">
                Pare de improvisar treinamentos e reuniões sem engajamento.
                Tenha 200 dinâmicas prontas para aplicar.
              </p>

              <a
                href="#pricing"
                className="inline-flex items-center gap-2 bg-brand-purple text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
              >
                Quero acessar agora
                <ArrowRight size={20} />
              </a>

              <div className="mt-6 flex flex-col sm:flex-row gap-4 text-white/60 text-sm">
                <span className="flex items-center gap-1">
                  <Smartphone size={14} />
                  Acesso imediato
                </span>

                <span className="flex items-center gap-1">
                  <Lock size={14} />
                  Produto digital
                </span>

                <span className="flex items-center gap-1">
                  <ShieldCheck size={14} />
                  Garantia de 7 dias
                </span>
              </div>
            </div>

            {/* HERO THUMB */}
            <div className="flex-1 relative max-w-[500px] w-full">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">

                <img
                  src="/thumb-video.jpg"
                  alt="preview"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <button
                    onClick={() => setIsHeroVideoOpen(true)}
                    className="w-20 h-20 rounded-full bg-brand-purple text-white flex items-center justify-center hover:scale-110 transition"
                  >
                    <Play size={32} fill="white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* MODAL VIDEO HERO */}
      <AnimatePresence>
        {isHeroVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-4xl">

              <button
                onClick={() => setIsHeroVideoOpen(false)}
                className="absolute top-4 right-4 z-50 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition"
              >
                <X size={32} />
              </button>

              <video
                controls
                autoPlay
                className="w-full rounded-2xl"
              >
                <source src="/video.mp4" type="video/mp4" />
              </video>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- PROBLEM SECTION --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Você sente que seus encontros poderiam ser mais produtivos e interessantes?">
            Você já precisou aplicar uma dinâmica e não sabia por onde começar?
          </SectionTitle>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureCard 
              icon={Lightbulb}
              title="Falta de ideias criativas"
              description="A sensação de estar sempre fazendo a mesma coisa e perdendo a atenção do grupo."
            />
            <FeatureCard 
              icon={Clock}
              title="Falta de tempo para planejar"
              description="Sua agenda está lotada e você precisa de algo que funcione rápido e seja eficiente."
            />
            <FeatureCard 
              icon={Users2}
              title="Baixo engajamento"
              description="Equipes desmotivadas ou que não se sentem confortáveis em participar das atividades."
            />
            <FeatureCard 
              icon={MessageSquare}
              title="Medo de aplicar algo confuso"
              description="A insegurança de começar uma dinâmica e o grupo não entender as regras ou o objetivo."
            />
            <FeatureCard 
              icon={Target}
              title="Falta de roteiro claro"
              description="Ter a ideia, mas não saber como fazer o fechamento (debriefing) para gerar aprendizado real."
            />
            <FeatureCard 
              icon={XCircle}
              title="Processos repetitivos"
              description="Usar as mesmas dinâmicas que todo mundo já conhece nos processos de seleção."
            />
          </div>
        </div>
      </section>

      {/* --- SOLUTION SECTION --- */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
            <div className="flex-1 order-2 lg:order-1">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {[
                  "Objetivo claro da dinâmica",
                  "Quando e onde aplicar",
                  "Tempo estimado exato",
                  "Quantidade de participantes",
                  "Materiais necessários",
                  "Passo a passo detalhado",
                  "Dicas de ouro para o facilitador",
                  "Variações Presencial vs Online",
                  "Perguntas para reflexão (Debrief)",
                  "Cuidados e segurança psicológica"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white shadow-sm border border-slate-100">
                    <CheckCircle2 className="text-brand-mint w-5 h-5 flex-shrink-0" />
                    <span className="text-slate-700 font-medium text-sm">{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>
            
            <div className="flex-1 order-1 lg:order-2">
              <SectionTitle subtitle="Diga adeus à improvisação e entregue valor real para sua empresa e equipe.">
                Agora você terá um repertório completo de dinâmicas prontas para usar
              </SectionTitle>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Cada atividade foi minuciosamente descrita para que você não precise gastar horas pesquisando ou filtrando o que realmente funciona. É abrir o PDF e aplicar.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-purple text-white flex items-center justify-center flex-shrink-0 font-bold">1</div>
                  <div>
                    <p className="font-bold text-slate-800">Escolha o objetivo</p>
                    <p className="text-sm text-slate-600">Navegue pelas categorias e encontre a dinâmica perfeita.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-purple text-white flex items-center justify-center flex-shrink-0 font-bold">2</div>
                  <div>
                    <p className="font-bold text-slate-800">Siga o roteiro</p>
                    <p className="text-sm text-slate-600">Aplique o passo a passo testado e aprovado.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-purple text-white flex items-center justify-center flex-shrink-0 font-bold">3</div>
                  <div>
                    <p className="font-bold text-slate-800">Gere resultados</p>
                    <p className="text-sm text-slate-600">Faça o debriefing e consolide os aprendizados do grupo.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CATEGORIES GRID --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Um guia abrangente que cobre todas as necessidades de um RH estratégico.">
            O que você vai encontrar
          </SectionTitle>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              { icon: Zap, title: "Quebra-gelo", desc: "Para iniciar reuniões com alta energia." },
              { icon: Search, title: "Recrutamento", desc: "Identifique talentos de forma lúdica." },
              { icon: UserPlus, title: "Onboarding", desc: "Integre novos talentos rapidamente." },
              { icon: MessageCircle, title: "Comunicação", desc: "Melhore a escuta e clareza verbal." },
              { icon: Award, title: "Liderança", desc: "Desenvolva gestores inspiradores." },
              { icon: Users, title: "Trabalho em Equipe", desc: "Fortaleça a sinergia dos times." },
              { icon: BrainCircuit, title: "Criatividade", desc: "Desbloqueie novas ideias e inovação." },
              { icon: MessageSquare, title: "Conflitos", desc: "Mediação e resolução pacífica." },
              { icon: MousePointer2, title: "Online/Remoto", desc: "Específicas para Zoom/Teams." },
              { icon: Star, title: "Feedback", desc: "Cultura de troca e desenvolvimento." },
              { icon: HeartPulse, title: "Clima Org.", desc: "Engajamento e bem-estar." },
              { icon: Fingerprint, title: "Diversidade", desc: "Empatia, inclusão e respeito." }
            ].map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group p-6 rounded-2xl bg-brand-gray/50 border border-transparent hover:border-brand-purple/20 hover:bg-white hover:shadow-xl transition-all cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-brand-purple group-hover:text-white transition-all">
                  <cat.icon size={20} />
                </div>
                <h4 className="font-bold text-slate-800 mb-2 font-display">{cat.title}</h4>
                <p className="text-xs text-slate-500">{cat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BENEFITS SECTION --- */}
      <section className="py-24 bg-brand-deep text-white overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10">
          <SectionTitle light subtitle="Vantagens de ter o melhor repertório do mercado no seu bolso.">
            Mais do que ideias: roteiros prontos para aplicar
          </SectionTitle>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-mint/20 flex items-center justify-center flex-shrink-0 text-brand-mint">
                <Clock />
              </div>
              <div>
                <p className="text-xl font-bold mb-2">Economize Horas</p>
                <p className="text-white/60">Pare de pesquisar no Google por horas. Vá direto ao que importa.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center flex-shrink-0 text-brand-purple">
                <ShieldCheck />
              </div>
              <div>
                <p className="text-xl font-bold mb-2">Aplique com Segurança</p>
                <p className="text-white/60">Saiba exatamente o que fazer em cada etapa da atividade.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-mint/20 flex items-center justify-center flex-shrink-0 text-brand-mint">
                <Users />
              </div>
              <div>
                <p className="text-xl font-bold mb-2">Engaje de Verdade</p>
                <p className="text-white/60">Dinâmicas pensadas para a realidade das empresas modernas.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center flex-shrink-0 text-brand-purple">
                <Smartphone />
              </div>
              <div>
                <p className="text-xl font-bold mb-2">Sempre à Mão</p>
                <p className="text-white/60">Consulte pelo celular, tablet ou notebook onde estiver.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-mint/20 flex items-center justify-center flex-shrink-0 text-brand-mint">
                <Target />
              </div>
              <div>
                <p className="text-xl font-bold mb-2">Foco em Resultados</p>
                <p className="text-white/60">Cada dinâmica tem perguntas poderosas para o fechamento.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center flex-shrink-0 text-brand-purple">
                <Zap />
              </div>
              <div>
                <p className="text-xl font-bold mb-2">Praticidade Máxima</p>
                <p className="text-white/60">Roteiro completo: materiais, tempo e passo a passo.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PREVIEW INTERNO */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">

          <h2 className="text-center text-4xl font-bold mb-12">
            Veja como o material funciona por dentro
          </h2>

          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">

            {/* VIDEO */}
            <div className="flex-1">
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-black">

                {!isPreviewPlaying && (
                  <div
                    onClick={handlePlayPreview}
                    className="absolute inset-0 z-20 bg-black/50 flex items-center justify-center cursor-pointer"
                  >
                    <div className="w-20 h-20 rounded-full bg-brand-purple flex items-center justify-center text-white hover:scale-110 transition">
                      <Play size={30} fill="white" />
                    </div>
                  </div>
                )}

                <video
                  ref={previewVideoRef}
                  className="w-full h-full object-cover"
                  loop
                  muted={!isPreviewPlaying}
                  controls={isPreviewPlaying}
                  playsInline
                >
                  <source src="/video.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            {/* FEATURES */}
            <div className="flex-1 grid grid-cols-2 gap-4">
              {[
                { label: "Objetivo", icon: Target },
                { label: "Tempo", icon: Clock },
                { label: "Participantes", icon: Users },
                { label: "Materiais", icon: LayoutIcon },
                { label: "Passo a passo", icon: BookOpen },
                { label: "Debriefing", icon: MessageSquare }
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-gray-100 flex flex-col items-center text-center"
                >
                  <item.icon
                    className="text-brand-purple mb-2"
                    size={24}
                  />

                  <span className="font-semibold">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- PRICING SECTION --- */}
      <section id="pricing" className="py-24 bg-brand-gray">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Invista no seu desenvolvimento profissional e na sua equipe.">
            Escolha seu acesso
          </SectionTitle>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Essential */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-10 rounded-3xl bg-white border border-slate-200 shadow-sm relative overflow-hidden"
            >
              <div className="mb-8">
                <p className="text-brand-purple font-bold uppercase tracking-widest text-xs mb-2">Plano Inicial</p>
                <h3 className="text-3xl font-display font-bold">Pacote Essencial (Básico)</h3>
              </div>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-slate-600">
                  <Check className="text-brand-mint w-5 h-5" /> 200 Dinâmicas para RH em PDF
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <Check className="text-brand-mint w-5 h-5" /> Entrega Imediata por Email
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <Check className="text-brand-mint w-5 h-5" /> Acesso Vitalício
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <Check className="text-brand-mint w-5 h-5" /> Versão Mobile/Tablet
                </li>
              </ul>
              
              <div className="mb-10">
                <p className="text-slate-400 line-through text-lg">R$ 99,90</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold">R$</span>
                  <span className="text-6xl font-extrabold font-display">14</span>
                  <span className="text-xl text-slate-500">,90</span>
                </div>
              </div>
              
              <button
                onClick={() => setShowUpsellPopup(true)}
                className="w-full py-4 rounded-xl border-2 border-brand-purple text-brand-purple font-bold hover:bg-brand-purple hover:text-white transition-all"
              >
                Quero o pacote essencial
              </button>
            </motion.div>
            
            {/* Premium */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-10 rounded-3xl bg-brand-deep text-white border border-brand-purple shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-6 right-6 bg-brand-mint text-brand-deep font-bold px-4 py-1 rounded-full text-xs uppercase tracking-tighter">
                Mais Escolhido
              </div>
              
              <div className="mb-8">
                <p className="text-brand-mint font-bold uppercase tracking-widest text-xs mb-2">Completo</p>
                <h3 className="text-3xl font-display font-bold">Pacote Premium (Avançado)</h3>
              </div>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-white/80">
                  <Gem className="text-brand-mint w-5 h-5" /> Tudo do pacote essencial
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <Plus className="text-brand-purple w-5 h-5" /> Plano de 30 dias de aplicação
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <Plus className="text-brand-purple w-5 h-5" /> Checklist do facilitador
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <Plus className="text-brand-purple w-5 h-5" /> Modelo de avaliação pós-dinâmica
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <Plus className="text-brand-purple w-5 h-5" /> 50 Perguntas poderosas (Debrief)
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <Plus className="text-brand-purple w-5 h-5" /> Versão otimizada para impressão
                </li>
              </ul>
              
              <div className="mb-10">
                <p className="text-white/40 line-through text-lg">R$ 119,90</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-brand-mint">R$</span>
                  <span className="text-6xl font-extrabold font-display">23</span>
                  <span className="text-xl text-brand-mint/60">,90</span>
                </div>
              </div>
              
              <button className="w-full py-4 rounded-xl bg-brand-purple hover:bg-brand-purple/90 text-white font-bold transition-all shadow-xl shadow-brand-purple/30">
                <a href="https://pay.wiapy.com/wgVzLVnBEV">Quero o pacote premium</a>
              </button>
              
              <p className="text-center mt-4 text-xs text-white/40">Pagamento único • Sem mensalidades</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- BONUS SECTION --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Conteúdos extras exclusivos para quem garantir o Pacote Premium hoje.">
            Bônus Exclusivos
          </SectionTitle>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: "Plano de 30 dias", desc: "Um calendário completo para aplicar dinâmicas estrategicamente no seu RH durante o primeiro mês." },
              { title: "Checklist do Facilitador", desc: "Nunca esqueça nada! Um guia de bolso para conferir antes de entrar na sala de treinamento." },
              { title: "Modelo de Avaliação", desc: "Saiba se a dinâmica funcionou com um formulário de feedback pronto para enviar aos participantes." },
              { title: "Perguntas Poderosas", desc: "Um banco de dados com 50 perguntas para encerrar qualquer atividade com chave de ouro." },
              { title: "Versão para Impressão", desc: "Otimizamos o layout para que você possa imprimir em preto e branco economizando 70% de tinta." }
            ].map((bonus, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-brand-gray/30 border border-slate-100 relative overflow-hidden"
              >
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-brand-mint/10 rounded-full flex items-center justify-center">
                  <Star size={20} className="text-brand-mint translate-x-2 translate-y-2" />
                </div>
                <h4 className="text-xl font-bold mb-3 font-display">Bônus {i + 1}: {bonus.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{bonus.desc}</p>
              </motion.div>
            ))}
            <div className="p-8 rounded-2xl bg-brand-purple text-white flex flex-col items-center justify-center text-center gap-4">
              <Gem size={40} className="text-brand-mint" />
              <p className="font-bold">Garantir todos os bônus agora!</p>
              <a href="#pricing" className="text-xs uppercase tracking-widest underline opacity-70 hover:opacity-100 transition-opacity">Ver preços</a>
            </div>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="O que dizem os profissionais que já aplicam o material.">
            Quem aprova e recomenda
          </SectionTitle>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { 
                name: "Mariana Silva", 
                role: "Analista de RH Sênior", 
                text: "Usei em um treinamento de integração e a equipe participou muito mais do que eu esperava. O material é muito organizado.",
                img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
              },
              { 
                name: "Ricardo Mendes", 
                role: "Gestor de Equipes", 
                text: "Economizei muito tempo planejando o onboarding da minha equipe. Foi útil para as reuniões de sexta e para tirar a equipe da rotina.",
                img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              },
              { 
                name: "Ana Claudia", 
                role: "Consultora de T&D", 
                text: "O debriefing no final de cada dinâmica é o grande diferencial. Gera discussões profundas e aprendizado real para o grupo.",
                img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
              }
            ].map((t, i) => (
              <div key={i} className="p-8 rounded-2xl bg-brand-gray/30 border border-slate-100 flex flex-col gap-6">
                <div className="flex gap-1 text-brand-mint">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-700 italic font-medium leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                  <div>
                    <p className="font-bold text-slate-900 leading-none">{t.name}</p>
                    <p className="text-xs text-slate-500 mt-1">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- GUARANTEE SECTION --- */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto rounded-3xl p-12 bg-brand-mint/5 border-2 border-brand-mint/20 flex flex-col md:flex-row items-center gap-12 text-center md:text-left relative">
            <div className="relative group">
              <div className="absolute inset-0 bg-brand-mint/20 rounded-full blur-2xl group-hover:bg-brand-mint/30 transition-all" />
              <ShieldCheck size={120} className="text-brand-mint relative z-10 animate-bounce" />
            </div>
            <div>
              <h2 className="text-3xl font-bold font-display text-brand-deep mb-4">Teste sem risco por 7 dias</h2>
              <p className="text-lg text-slate-600 mb-6">
                Se o material não fizer sentido para você, basta solicitar o reembolso. Sem burocracia, sem perguntas. Nosso compromisso é com a sua satisfação e o seu resultado.
              </p>
              <p className="text-sm font-semibold text-brand-mint uppercase tracking-wide">Sua satisfação ou seu dinheiro de volta.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-4 max-w-3xl">
          <SectionTitle subtitle="Dúvidas comuns sobre o material digital.">
            Perguntas Frequentes
          </SectionTitle>
          
          <div className="bg-white rounded-3xl shadow-sm p-4 md:p-8">
            <AccordionItem 
              question="O material é físico ou digital?" 
              answer="É 100% digital em formato PDF. Você recebe o acesso imediatamente após a confirmação do pagamento diretamente no seu email cadastrado." 
            />
            <AccordionItem 
              question="Preciso ter experiência para aplicar?" 
              answer="Não. Cada dinâmica possui um roteiro detalhado, feito justamente para quem nunca conduziu uma atividade desse tipo antes. É prático e direto ao ponto." 
            />
            <AccordionItem 
              question="Serve para empresas pequenas ou equipes remotas?" 
              answer="Sim! O material traz variações para diferentes tamanhos de grupos e também indica quais dinâmicas funcionam melhor em ambientes online." 
            />
            <AccordionItem 
              question="Os bônus são liberados na hora?" 
              answer="Sim, no Pacote Premium, todo o conteúdo (ebook principal + todos os bônus) é liberado no momento da confirmação da compra." 
            />
            <AccordionItem 
              question="Posso imprimir o material?" 
              answer="Sim, o PDF é otimizado para leitura digital, mas pode ser impresso sem problemas. No Pacote Premium incluímos uma versão 'Eco' otimizada para economia de tinta." 
            />
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-24 gradient-hero text-white relative">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Pare de improvisar dinâmicas no seu RH</h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-light">
            Tenha um guia completo pronto para aplicar sempre que precisar ganhar tempo e conduzir atividades com mais segurança.
          </p>
          <a 
            href="#pricing" 
            className="inline-flex items-center gap-3 bg-brand-mint hover:bg-brand-mint/90 text-brand-deep px-12 py-5 rounded-2xl font-bold text-xl transition-all shadow-2xl shadow-brand-mint/20 hover:scale-105 active:scale-95"
          >
            Quero acessar as 200 dinâmicas agora
          </a>
          <p className="mt-8 text-white/50 text-sm">Acesso imediato • Pagamento seguro • Garantia de 7 dias</p>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 bg-slate-900 border-t border-white/5 text-center text-white/40 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <div className="text-left">
               <p className="text-white font-bold text-lg font-display">RH Moderno</p>
               <p className="max-w-xs mt-2">Transformando a gestão de pessoas através de ferramentas práticas e dinâmicas.</p>
            </div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Políticas</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors">Contato</a>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5">
            <p>© 2026 RH Moderno. Todos os direitos reservados. Este é um produto digital independente.</p>
          </div>
        </div>
      </footer>

      {/* --- MOBILE FIXED CTA --- */}
      <AnimatePresence>
        {showMobileCta && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 p-4 z-50 md:hidden bg-white/10 backdrop-blur-xl border-t border-white/10"
          >
            <a 
              href="#pricing" 
              className="w-full flex items-center justify-between px-6 py-4 bg-brand-purple text-white rounded-2xl font-bold shadow-2xl"
            >
              <span>Acessar 200 Dinâmicas</span>
              <div className="flex flex-col items-end leading-none">
                <p className="text-[10px] opacity-60 line-through">R$ 99,90</p>
                <p className="text-lg">R$ 14,90</p>
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
  {showUpsellPopup && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        <button
          onClick={() => setShowUpsellPopup(false)}
          className="absolute top-4 right-4 z-10 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition"
        >
          <X size={20} />
        </button>

        <div className="bg-brand-deep text-white p-8 text-center">
          <p className="inline-flex items-center gap-2 bg-brand-mint text-brand-deep px-4 py-1 rounded-full text-xs font-bold uppercase mb-4">
            Oferta recomendada
          </p>

          <h3 className="text-3xl font-bold font-display mb-3">
            Espere! O Premium vale muito mais a pena
          </h3>

          <p className="text-white/70">
            Por uma pequena diferença, você desbloqueia todos os bônus e leva o pacote completo.
          </p>
        </div>

        <div className="p-8">
          <div className="rounded-2xl bg-brand-gray p-5 mb-6">
            <p className="text-sm text-slate-500 mb-2">
              Você estava escolhendo:
            </p>

            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-slate-700">Pacote Essencial</span>
              <span className="font-bold text-slate-500">R$ 14,90</span>
            </div>

            <div className="h-px bg-slate-200 my-4" />

            <p className="text-sm text-slate-500 mb-2">
              Upgrade recomendado:
            </p>

            <div className="flex items-center justify-between">
              <span className="font-bold text-brand-purple">Pacote Premium</span>
              <span className="font-extrabold text-brand-purple text-xl">R$ 23,90</span>
            </div>

            <p className="mt-3 text-sm text-slate-600">
              Diferença de apenas <strong>R$ 9,00</strong> para receber todos os bônus.
            </p>
          </div>

          <ul className="space-y-3 mb-8 text-sm text-slate-700">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-brand-mint w-5 h-5 flex-shrink-0" />
              Plano de 30 dias de aplicação
            </li>

            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-brand-mint w-5 h-5 flex-shrink-0" />
              Checklist completo do facilitador
            </li>

            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-brand-mint w-5 h-5 flex-shrink-0" />
              Modelo de avaliação pós-dinâmica
            </li>

            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-brand-mint w-5 h-5 flex-shrink-0" />
              50 perguntas poderosas para debriefing
            </li>
          </ul>

          <div className="space-y-3">
            <a
              href="https://pay.wiapy.com/wgVzLVnBEV"
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-brand-purple hover:bg-brand-purple/90 text-white font-bold transition shadow-xl shadow-brand-purple/20"
            >
              Sim, quero o Premium
              <ArrowRight size={20} />
            </a>

            <a
              href="https://pay.wiapy.com/3l7DieETM2"
              className="w-full block text-center py-3 rounded-xl text-slate-500 hover:text-slate-800 font-medium transition"
            >
              Não, quero continuar com o básico
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </div>
  );
}

const Plus = ({ className, size = 20 }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

const HeartPulse = ({ className, size = 20 }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
  </svg>
);

const Fingerprint = ({ className, size = 20 }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M2 12a10 10 0 0 1 18-6" />
    <path d="M5 15a7 7 0 0 1 10-10" />
    <path d="M10 11.5a2 2 0 1 0 4 0" />
    <path d="M8 15a5 5 0 0 1 7.96-4" />
    <path d="M7 19a9 9 0 0 1 12.4-7.4" />
    <path d="M7 19c-1 0-2-1-2-2a2 2 0 0 1 2-2" />
    <path d="M10 15c0 1-1 2-2 2" />
    <path d="M15 15c0 2-1 3-3 3" />
    <path d="M22 12c0 1-1 2-2 2" />
  </svg>
);

