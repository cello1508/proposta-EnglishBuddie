/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import KanbanScope from './components/KanbanScope';
import { 
  Target, 
  Lightbulb, 
  ListChecks, 
  Layers, 
  Calendar, 
  Clock, 
  DollarSign, 
  XCircle, 
  Key, 
  ArrowRightCircle,
  CheckCircle2,
  Rocket
} from 'lucide-react';

const FadeIn: React.FC<{ children: React.ReactNode, delay?: number, className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory bg-black text-zinc-300 font-sans selection:bg-white/30">
      {/* HEADER */}
      <header className="absolute top-0 left-0 right-0 p-6 flex justify-center z-50">
        <div className="font-display text-2xl font-bold tracking-tighter text-white flex items-center gap-1">
          MGT<span className="text-zinc-500">Inc</span>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center px-6 py-24 overflow-hidden max-w-7xl mx-auto gap-12 pt-32">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="flex-1 text-center lg:text-left z-10 flex flex-col items-center lg:items-start">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-zinc-300 text-sm font-medium tracking-wide uppercase mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Proposta de Desenvolvimento de Produto
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white leading-[1.05] mb-6">
              Construindo o <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                English Buddie
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-10">
              Da concepção à escala global: engenharia de produto para transformar o ensino de inglês infantil.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <a href="#contexto" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-zinc-950 font-bold hover:bg-zinc-200 transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:-translate-y-0.5">
              Ver Proposta Executiva <ArrowRightCircle className="ml-2 w-5 h-5" />
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.5} className="flex-1 w-full max-w-md lg:max-w-full relative z-10 flex justify-center lg:justify-end">
          <div className="relative w-full aspect-square max-w-[500px] rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.15)] bg-zinc-900/50">
            <video 
              src="https://baserow-backend-production20240528124524339000000001.s3.amazonaws.com/user_files/Oodftz0eRCOwMw6n9DKmgu3FiOkQG45v_2ee3951028b1a584b6ea95b6e4771a917b144bf9ab5adef7d5ed2886b4c0c3ff.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </FadeIn>
      </section>

      {/* 1. CONTEXTO & 2. OBJETIVO */}
      <section id="contexto" className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-800/50">
        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-6 h-6 text-blue-400" />
              <h2 className="font-display text-3xl font-bold text-white">1. Contexto do Projeto</h2>
            </div>
            <p className="text-lg text-zinc-400 leading-relaxed bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/50">
              Este projeto tem como objetivo desenvolver o <strong>English Buddie</strong>, um aplicativo de ensino de inglês voltado para crianças, com foco em aprendizado interativo, gamificação e acompanhamento de progresso em tempo real.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              <h2 className="font-display text-3xl font-bold text-white">2. Objetivo do Aplicativo</h2>
            </div>
            <ul className="space-y-4 bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/50">
              <li className="flex items-start gap-3 text-zinc-400"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" /> Ensinar inglês para crianças de forma lúdica e afetiva.</li>
              <li className="flex items-start gap-3 text-zinc-400"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" /> Aumentar drasticamente a retenção no aprendizado.</li>
              <li className="flex items-start gap-3 text-zinc-400"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" /> Permitir que os pais acompanhem a evolução detalhada.</li>
              <li className="flex items-start gap-3 text-zinc-400"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" /> Criar um ambiente escalável e seguro de ensino digital.</li>
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* VISÃO DO PRODUTO & ROADMAP */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <FadeIn>
          <div className="p-10 md:p-16 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent border border-indigo-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <Lightbulb className="w-8 h-8 text-amber-400" />
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Visão do Produto & Roadmap</h2>
            </div>
            
            <p className="text-xl text-zinc-300 mb-12 max-w-3xl leading-relaxed relative z-10">
              O <strong>English Buddie</strong> não é apenas um aplicativo, é o início de um ecossistema educacional. Abaixo está o roadmap estratégico estruturado do MVP até a escala global:
            </p>

            <div className="space-y-6 relative z-10">
              {[
                {
                  phase: "Fase 1 — MVP Funcional (3 meses)",
                  desc: "Validar engajamento. App funcional (iOS/Android/Web), mascote animado, módulos básicos (cores, animais, números, cumprimentos), microaulas lúdicas, reforço positivo e painel simples para pais. Faixa etária: 1–5 anos."
                },
                {
                  phase: "Fase 2 — Produto Educacional Completo",
                  desc: "Expansão para 1–9 anos, histórias interativas, jogos pedagógicos avançados, sistema de progressão, relatórios para pais."
                },
                {
                  phase: "Fase 3 — Inteligência e Personalização",
                  desc: "IA educacional adaptativa, reconhecimento de voz infantil, ajuste automático de ritmo e conteúdo, gamificação avançada."
                },
                {
                  phase: "Fase 4 — Ecossistema Educacional",
                  desc: "Plataforma para escolas, painel para educadores, parcerias institucionais, versão multilíngue, expansão internacional."
                },
                {
                  phase: "Fase 5 — Escala Global",
                  desc: "Consolidação como plataforma líder de ensino infantil, licenciamento de marca, expansão de IP (personagens) para outras mídias."
                }
              ].map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-start gap-4 bg-black/40 p-6 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-colors">
                  <div className="bg-indigo-500/10 text-indigo-300 font-bold px-4 py-2 rounded-xl text-sm shrink-0 whitespace-nowrap">
                    {item.phase.split(" — ")[0]}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-2">{item.phase.split(" — ")[1] || item.phase.split(" — ")[0]}</h4>
                    <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 3. ESCOPO (KANBAN) */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-800/50">
        <FadeIn>
          <div className="flex items-center gap-3 mb-6">
            <ListChecks className="w-6 h-6 text-blue-400" />
            <h2 className="font-display text-3xl font-bold text-white">3. Escopo do Projeto (Interativo)</h2>
          </div>
          <p className="text-zinc-400 mb-8">
            Arraste os cards abaixo para organizar o que entra no MVP e o que fica para o futuro. 
            Isso nos ajuda a alinhar prioridades.
          </p>
          
          <KanbanScope />
        </FadeIn>
      </section>

      {/* 4. ESTRUTURA TÉCNICA */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-800/50">
        <FadeIn>
          <div className="flex items-center gap-3 mb-6">
            <Layers className="w-6 h-6 text-purple-400" />
            <h2 className="font-display text-3xl font-bold text-white">4. Estrutura Técnica</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-zinc-900/40 p-6 rounded-3xl border border-zinc-800/50">
              <strong className="block text-white mb-2 text-lg">Frontend Mobile</strong>
              <span className="text-zinc-400 text-sm leading-relaxed">Desenvolvimento multiplataforma de alta performance (iOS e Android) com animações fluidas.</span>
            </div>
            <div className="bg-zinc-900/40 p-6 rounded-3xl border border-zinc-800/50">
              <strong className="block text-white mb-2 text-lg">Backend & Nuvem</strong>
              <span className="text-zinc-400 text-sm leading-relaxed">Arquitetura serverless escalável, API REST/GraphQL e armazenamento seguro de mídias.</span>
            </div>
            <div className="bg-zinc-900/40 p-6 rounded-3xl border border-zinc-800/50">
              <strong className="block text-white mb-2 text-lg">Banco de Dados</strong>
              <span className="text-zinc-400 text-sm leading-relaxed">Estrutura NoSQL em tempo real, preparada para alto volume de usuários simultâneos.</span>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 5. ETAPAS & 6. PRAZOS */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-800/50">
        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn>
            <div className="flex items-center gap-3 mb-8">
              <Calendar className="w-6 h-6 text-orange-400" />
              <h2 className="font-display text-3xl font-bold text-white">5. Etapas do Desenvolvimento</h2>
            </div>
            <div className="space-y-4">
              {[
                { phase: "Fase 1", title: "Planejamento e arquitetura" },
                { phase: "Fase 2", title: "Design de interface (UX/UI)" },
                { phase: "Fase 3", title: "Desenvolvimento do aplicativo" },
                { phase: "Fase 4", title: "Integrações e testes" },
                { phase: "Fase 5", title: "Publicação nas lojas" }
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-4 bg-zinc-900/40 p-4 rounded-2xl border border-zinc-800/50">
                  <div className="bg-orange-500/10 text-orange-400 font-bold px-3 py-1 rounded-lg text-sm">{step.phase}</div>
                  <div className="text-zinc-300 font-medium">{step.title}</div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex items-center gap-3 mb-8">
              <Clock className="w-6 h-6 text-sky-400" />
              <h2 className="font-display text-3xl font-bold text-white">6. Prazo Estimado</h2>
            </div>
            <div className="bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/50">
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                  <span className="text-zinc-400">Planejamento e design</span>
                  <span className="text-white font-medium">2 a 3 semanas</span>
                </div>
                <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                  <span className="text-zinc-400">Desenvolvimento</span>
                  <span className="text-white font-medium">8 a 12 semanas</span>
                </div>
                <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                  <span className="text-zinc-400">Testes e ajustes</span>
                  <span className="text-white font-medium">2 a 3 semanas</span>
                </div>
                <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                  <span className="text-zinc-400">Produção de Animações (Buddy)</span>
                  <span className="text-white font-medium">4 a 6 semanas <span className="text-zinc-500 text-sm font-normal">(em paralelo)</span></span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-zinc-300 font-bold text-lg">Tempo total estimado</span>
                  <span className="text-zinc-300 font-bold text-lg">3 a 4 meses</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 7. INVESTIMENTO */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-800/50">
        <FadeIn>
          <div className="flex items-center gap-3 mb-8 justify-center">
            <DollarSign className="w-8 h-8 text-emerald-400" />
            <h2 className="font-display text-4xl font-bold text-white">7. Investimento</h2>
          </div>
          <p className="text-center text-zinc-400 mb-12 max-w-2xl mx-auto">
            Modelos de parceria focados em viabilizar a construção do produto com alinhamento de longo prazo.
          </p>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div className="max-w-4xl mx-auto bg-zinc-900/40 border border-zinc-800/50 rounded-3xl p-8 mb-6 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5" />
            <h3 className="text-zinc-400 font-medium mb-2 uppercase tracking-widest text-sm">Valor de Mercado do Projeto</h3>
            <div className="font-display text-5xl font-bold text-zinc-500 mb-4 line-through decoration-zinc-500/50 decoration-4">
              R$ 120.000
            </div>
            <p className="text-zinc-300 max-w-2xl mx-auto text-sm">
              Este é o custo padrão de mercado para desenvolver uma plataforma com este nível de complexidade, design premium e arquitetura escalável. No entanto, acreditamos no potencial do projeto e propomos os seguintes modelos de parceria:
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-zinc-900/20 border border-zinc-800/50 rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h4 className="text-white font-bold text-lg flex items-center justify-center sm:justify-start gap-2">
                <Rocket className="w-5 h-5 text-indigo-400" />
                Produção de Vídeos (HeyGen AI)
              </h4>
              <p className="text-zinc-400 text-sm mt-1">Geração de vídeos do mascote em 4K via IA (Plano Pro), com edição terceirizada.</p>
            </div>
            <div className="text-center sm:text-right shrink-0">
              <div className="text-white font-bold text-xl">US$ 79/mês <span className="text-zinc-500 text-sm font-normal">+ R$ 40-50/vídeo</span></div>
              <div className="text-zinc-500 text-sm">Custo operacional (SaaS + Mão de obra)</div>
            </div>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FadeIn delay={0.1}>
            <div className="bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/50 hover:border-white/20 transition-colors relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[50px] rounded-full pointer-events-none" />
              <div className="text-white text-sm font-bold tracking-widest uppercase mb-2">Opção 1</div>
              <h3 className="font-display text-2xl font-bold text-white mb-6">Tech Partner (Custo Reduzido)</h3>
              <div className="font-display text-4xl font-extrabold text-white mb-2">R$ 38.675</div>
              <div className="text-white font-bold text-lg mb-2">+ 20% de participação (1 ano)</div>
              <p className="text-zinc-400 text-sm mb-8">Foco exclusivo no desenvolvimento tecnológico e suporte contínuo para novas features durante o período.</p>
              
              <div className="space-y-3 mt-auto">
                <div className="text-sm text-zinc-500 uppercase tracking-wider font-bold mb-4">Forma de Pagamento</div>
                <div className="flex justify-between text-zinc-300 text-sm"><span className="text-zinc-400">Início do projeto</span> <span>40%</span></div>
                <div className="flex justify-between text-zinc-300 text-sm"><span className="text-zinc-400">Fase intermediária</span> <span>30%</span></div>
                <div className="flex justify-between text-zinc-300 text-sm"><span className="text-zinc-400">Entrega final</span> <span>30%</span></div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 p-8 rounded-3xl border border-blue-500/30 hover:border-blue-400/50 transition-colors relative overflow-hidden h-full flex flex-col shadow-[0_0_30px_rgba(59,130,246,0.1)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-[50px] rounded-full pointer-events-none" />
              <div className="text-blue-400 text-sm font-bold tracking-widest uppercase mb-2 flex items-center gap-2">
                Opção 2 <span className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full text-xs">Recomendada</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-6">Parceiro Estratégico (Tech + Lançamento)</h3>
              <div className="font-display text-4xl font-extrabold text-white mb-2">R$ 60.000</div>
              <div className="text-blue-300 font-bold text-lg mb-2">+ 15% de participação</div>
              <p className="text-zinc-400 text-sm mb-8">Desenvolvimento completo + Estratégia de Go-to-Market. Assumimos a gestão de tráfego, ASO (App Store Optimization), analytics avançado e estratégia de aquisição no lançamento.</p>
              
              <div className="space-y-3 mt-auto">
                <div className="text-sm text-blue-500/70 uppercase tracking-wider font-bold mb-4">Forma de Pagamento</div>
                <div className="flex justify-between text-zinc-300 text-sm"><span className="text-zinc-400">Início do projeto</span> <span>40%</span></div>
                <div className="flex justify-between text-zinc-300 text-sm"><span className="text-zinc-400">Fase intermediária</span> <span>30%</span></div>
                <div className="flex justify-between text-zinc-300 text-sm"><span className="text-zinc-400">Entrega final</span> <span>30%</span></div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/50 hover:border-white/20 transition-colors relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[50px] rounded-full pointer-events-none" />
              <div className="text-white text-sm font-bold tracking-widest uppercase mb-2">Opção 3</div>
              <h3 className="font-display text-2xl font-bold text-white mb-6">Desenvolvimento Tradicional</h3>
              <div className="font-display text-4xl font-extrabold text-white mb-2">R$ 85.000</div>
              <div className="text-zinc-400 font-bold text-lg mb-2">Sem participação nos lucros</div>
              <p className="text-zinc-400 text-sm mb-8">Modelo tradicional. Suporte e novas features após o lançamento são orçados e cobrados separadamente.</p>
              
              <div className="space-y-3 mt-auto">
                <div className="text-sm text-zinc-500 uppercase tracking-wider font-bold mb-4">Forma de Pagamento</div>
                <div className="flex justify-between text-zinc-300 text-sm"><span className="text-zinc-400">Início do projeto</span> <span>40%</span></div>
                <div className="flex justify-between text-zinc-300 text-sm"><span className="text-zinc-400">Fase intermediária</span> <span>30%</span></div>
                <div className="flex justify-between text-zinc-300 text-sm"><span className="text-zinc-400">Entrega final</span> <span>30%</span></div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 8. STACK E CUSTOS OPERACIONAIS */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-800/50">
        <FadeIn>
          <div className="flex items-center gap-3 mb-8">
            <Layers className="w-6 h-6 text-indigo-400" />
            <h2 className="font-display text-3xl font-bold text-white">8. Stack e Custos Operacionais</h2>
          </div>
          <p className="text-zinc-400 mb-8 max-w-3xl">
            Transparência total sobre as tecnologias utilizadas e os custos de infraestrutura que o projeto terá ao longo do tempo, desde o dia zero até a escala.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-zinc-800/50 bg-zinc-900/20">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="border-b border-zinc-800/50 bg-zinc-900/50">
                  <th className="p-4 text-sm font-medium text-zinc-400 w-1/4">Categoria</th>
                  <th className="p-4 text-sm font-medium text-zinc-400 w-1/3">Tecnologia/Serviço</th>
                  <th className="p-4 text-sm font-medium text-zinc-400">Detalhes / Observações</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-zinc-800/50">
                {/* STACK */}
                <tr className="bg-zinc-900/80"><td colSpan={3} className="p-4 font-bold text-white text-xs tracking-widest uppercase">Stack Recomendada</td></tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">App (iOS/Android)</td>
                  <td className="p-4 text-zinc-400">React Native / Expo</td>
                  <td className="p-4 text-zinc-500">StoreKit 2, RevenueCat, Firebase Analytics, Crashlytics</td>
                </tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Backend</td>
                  <td className="p-4 text-zinc-400">Firebase / Supabase</td>
                  <td className="p-4 text-zinc-500">Auth + Database + Storage + Edge Functions</td>
                </tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Pagamento</td>
                  <td className="p-4 text-zinc-400">In-App Purchase</td>
                  <td className="p-4 text-zinc-500">RevenueCat como camada de controle de assinaturas</td>
                </tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Web (Landing Page)</td>
                  <td className="p-4 text-zinc-400">React / Next.js</td>
                  <td className="p-4 text-zinc-500">Hospedagem Vercel, Domínio .com/.com.br</td>
                </tr>

                {/* CUSTO INICIAL */}
                <tr className="bg-zinc-900/80"><td colSpan={3} className="p-4 font-bold text-white text-xs tracking-widest uppercase mt-4">Custo Inicial (One-Time / Anual)</td></tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Apple Developer</td>
                  <td className="p-4 text-zinc-400">~R$ 500/ano</td>
                  <td className="p-4 text-zinc-500">US$ 99/ano (Obrigatório para App Store)</td>
                </tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Google Play</td>
                  <td className="p-4 text-zinc-400">~R$ 130 (Taxa única)</td>
                  <td className="p-4 text-zinc-500">US$ 25 one-time (Obrigatório para Play Store)</td>
                </tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Domínio</td>
                  <td className="p-4 text-zinc-400">~R$ 70/ano</td>
                  <td className="p-4 text-zinc-500">Registro do .com ou .com.br</td>
                </tr>

                {/* CUSTO MENSAL */}
                <tr className="bg-zinc-900/80"><td colSpan={3} className="p-4 font-bold text-white text-xs tracking-widest uppercase mt-4">Custo Mensal de Manutenção</td></tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Geração de Vídeo (IA)</td>
                  <td className="p-4 text-zinc-400">HeyGen (Plano Pro)</td>
                  <td className="p-4 text-zinc-500">US$ 79/mês (~R$ 400/mês) para geração em 4K + R$ 40-50/vídeo (edição)</td>
                </tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Backend (BaaS)</td>
                  <td className="p-4 text-zinc-400">Gratuito na fase inicial</td>
                  <td className="p-4 text-zinc-500">Escala para ~R$ 150 a R$ 500/mês ao atingir 5k-20k usuários ativos</td>
                </tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">RevenueCat</td>
                  <td className="p-4 text-zinc-400">Gratuito até US$ 2.500/mês</td>
                  <td className="p-4 text-zinc-500">1% da receita após ultrapassar o limite gratuito</td>
                </tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Email Profissional</td>
                  <td className="p-4 text-zinc-400">~R$ 35/mês</td>
                  <td className="p-4 text-zinc-500">Google Workspace (contato@englishbuddie.com)</td>
                </tr>

                {/* CUSTO INVISÍVEL */}
                <tr className="bg-zinc-900/80"><td colSpan={3} className="p-4 font-bold text-white text-xs tracking-widest uppercase mt-4">Custo Invisível (O que realmente pesa)</td></tr>
                <tr className="hover:bg-zinc-900/40 transition-colors">
                  <td className="p-4 text-zinc-300">Taxas das Lojas (Apple/Google)</td>
                  <td className="p-4 text-zinc-400">15% a 30% da receita</td>
                  <td className="p-4 text-zinc-500">Ex: Faturamento de R$ 30.000 → A loja retém de R$ 4.500 a R$ 9.000 na fonte.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </FadeIn>
      </section>

      {/* 9. NÃO INCLUSO & 10. PROPRIEDADE */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-800/50">
        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <XCircle className="w-6 h-6 text-red-400" />
              <h2 className="font-display text-3xl font-bold text-white">9. O que não está incluso</h2>
            </div>
            <p className="text-zinc-400 mb-6">Para garantir o foco e a entrega no prazo, os seguintes itens não fazem parte deste escopo inicial (podendo virar novos projetos):</p>
            <ul className="space-y-4 bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/50">
              <li className="flex items-start gap-3 text-zinc-300"><div className="w-1.5 h-1.5 rounded-full bg-red-400/50 mt-2 shrink-0" /> Manutenção contínua após a entrega.</li>
              <li className="flex items-start gap-3 text-zinc-300"><div className="w-1.5 h-1.5 rounded-full bg-red-400/50 mt-2 shrink-0" /> Novas funcionalidades solicitadas após aprovação do escopo.</li>
              <li className="flex items-start gap-3 text-zinc-300"><div className="w-1.5 h-1.5 rounded-full bg-red-400/50 mt-2 shrink-0" /> Marketing do aplicativo e aquisição de usuários.</li>
              <li className="flex items-start gap-3 text-zinc-300"><div className="w-1.5 h-1.5 rounded-full bg-red-400/50 mt-2 shrink-0" /> Custos de infraestrutura (servidores, APIs de terceiros) e taxas das lojas (Apple/Google).</li>
            </ul>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex items-center gap-3 mb-6">
              <Key className="w-6 h-6 text-amber-400" />
              <h2 className="font-display text-3xl font-bold text-white">10. Propriedade e Entrega</h2>
            </div>
            <p className="text-zinc-400 mb-6">Transparência total sobre os ativos do projeto. Após o pagamento integral, o cliente recebe:</p>
            <ul className="space-y-4 bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/50">
              <li className="flex items-start gap-3 text-zinc-300"><div className="w-1.5 h-1.5 rounded-full bg-amber-400/50 mt-2 shrink-0" /> Acesso total e propriedade do código-fonte.</li>
              <li className="flex items-start gap-3 text-zinc-300"><div className="w-1.5 h-1.5 rounded-full bg-amber-400/50 mt-2 shrink-0" /> Acesso administrativo às contas de publicação (App Store Connect e Google Play Console).</li>
              <li className="flex items-start gap-3 text-zinc-300"><div className="w-1.5 h-1.5 rounded-full bg-amber-400/50 mt-2 shrink-0" /> Documentação básica do sistema e arquitetura.</li>
              <li className="flex items-start gap-3 text-zinc-300"><div className="w-1.5 h-1.5 rounded-full bg-amber-400/50 mt-2 shrink-0" /> Transferência de todos os assets visuais criados.</li>
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* 11. PRÓXIMOS PASSOS */}
      <section className="py-32 px-6 max-w-4xl mx-auto text-center">
        <FadeIn>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-8">11. Próximos Passos</h2>
          
          <div className="bg-blue-500/10 border border-blue-500/30 p-6 md:p-8 rounded-3xl mb-10 text-left flex flex-col sm:flex-row gap-4 sm:gap-6 items-start shadow-[0_0_30px_rgba(59,130,246,0.1)]">
            <Clock className="w-8 h-8 text-blue-400 shrink-0 mt-1" />
            <div>
              <h4 className="text-white font-bold text-xl mb-2">Prazo para Retorno: 12/03/2026 (Quinta-feira)</h4>
              <p className="text-zinc-300 leading-relaxed">
                Para garantirmos a alocação da nossa equipe de engenharia e não atrasarmos o cronograma, precisamos de um retorno até esta data. Caso contrário, a MGT precisará liberar a agenda e seguir com outros projetos que estão na fila de espera.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900/40 p-8 md:p-12 rounded-[2.5rem] border border-zinc-800/50 text-left mb-10">
            <h3 className="text-xl font-bold text-white mb-8">O que precisamos definir neste retorno:</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-white/10 text-zinc-300 flex items-center justify-center font-bold shrink-0 mt-0.5">1</div>
                <div>
                  <div className="text-lg text-white font-medium">Alinhamento de Expectativas</div>
                  <div className="text-zinc-400 text-sm mt-1">Confirmar se os valores, prazos e escopo apresentados estão dentro do esperado.</div>
                </div>
              </div>
              <div className="w-0.5 h-6 bg-zinc-800 ml-4" />
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-white/10 text-zinc-300 flex items-center justify-center font-bold shrink-0 mt-0.5">2</div>
                <div>
                  <div className="text-lg text-white font-medium">Condição de Pagamento</div>
                  <div className="text-zinc-400 text-sm mt-1">Escolher a opção de parceria (1, 2 ou 3) e confirmar o formato de pagamento.</div>
                </div>
              </div>
              <div className="w-0.5 h-6 bg-zinc-800 ml-4" />
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold shrink-0 mt-0.5 shadow-[0_0_15px_rgba(59,130,246,0.4)]">3</div>
                <div>
                  <div className="text-lg text-white font-bold">Responsabilidade do Contrato</div>
                  <div className="text-zinc-400 text-sm mt-1">Definir qual empresa (MGT ou vocês) irá redigir a primeira versão do contrato de prestação de serviços/partnership.</div>
                </div>
              </div>
            </div>
          </div>
          
          <button className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-blue-500 text-white font-bold text-lg hover:bg-blue-400 transition-all hover:scale-105 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
            Enviar Retorno da Proposta
          </button>
        </FadeIn>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-zinc-800/50 text-center px-6">
        <p className="text-zinc-500 text-sm mb-2">
          <strong className="text-zinc-300">MGTInc</strong> × <strong className="text-zinc-300">English Buddie</strong>
        </p>
        <p className="text-zinc-600 text-sm">
          Engenharia de Produto · mgtinc.acessos@gmail.com
        </p>
      </footer>
    </div>
  );
}
