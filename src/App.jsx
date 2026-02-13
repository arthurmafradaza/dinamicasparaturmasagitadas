import React, { useState } from 'react';
import {
  Check,
  BookOpen,
  Users,
  ShieldCheck,
  Clock,
  Zap,
  Brain,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Gift,
  PlayCircle,
  Star,
  FileText,
  Calendar,
  Smile,
  Heart,
  AlertTriangle
} from 'lucide-react';
import heroImage from './assets/hero.webp';

const App = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCheckout = () => {
    window.location.href = 'https://pay.lowify.com.br/checkout?product_id=25cb64';
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@700;800;900&display=swap');
        
        .font-montserrat { font-family: 'Montserrat', sans-serif; }
        .font-inter { font-family: 'Inter', sans-serif; }
        
        /* Animação de Quicar Suave */
        @keyframes subtle-bounce {
          0%, 100% { transform: translateY(-5%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
          50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
        }
        .animate-bouncing-btn {
          animation: subtle-bounce 1.5s infinite;
        }
      `}</style>

      {/* 1. Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center py-3 px-4 text-xs md:text-sm font-bold tracking-wide font-inter">
        🧸 OFERTA ESPECIAL: +2.500 PROFESSORES JÁ TRANSFORMARAM SUAS AULAS!
      </div>

      {/* Cabeçalho removido */}

      {/* 2. Hero Section */}
      <header className="bg-gradient-to-b from-blue-50 to-white pt-12 pb-24 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>
        <div className="absolute top-20 right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* TEXTO EM CIMA */}
            <div className="space-y-6">
              {/* Aviso de Escassez (Substituindo o antigo aviso) */}
              <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 px-4 py-2 rounded-full shadow-sm animate-pulse">
                <Clock className="w-4 h-4 text-red-600" />
                <span className="text-red-600 text-xs font-bold uppercase tracking-wider font-inter">
                  Atenção: Oferta por Tempo Limitado
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-montserrat font-black text-slate-900 leading-tight">
                300 DINÂMICAS PARA APLICAR E <span className="text-blue-600 relative inline-block">NUNCA MAIS IMPROVISE <svg className="absolute w-full h-3 bottom-1 left-0 text-yellow-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" /></svg></span> SUAS AULAS.
              </h1>

              <p className="text-lg md:text-xl text-slate-500 font-inter max-w-2xl mx-auto leading-relaxed">
                Organize sua rotina, economize tempo e entregue aulas envolventes que conquistam a atenção até dos alunos mais difíceis.
              </p>
            </div>

            {/* IMAGEM ABAIXO (Tamanho Real / Auto) */}
            <div className="relative w-full max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group cursor-pointer">
              {/* Removido aspect-[9/16] e max-w-[320px] para permitir tamanho natural/ajustado */}
              <img
                src={heroImage}
                alt="Imagem Hero"
                className="w-full h-auto object-contain"
              />
              {/* Overlay suave */}
              <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>
            </div>

            {/* BOTÃO ABAIXO DA IMAGEM */}
            <div className="flex flex-col items-center gap-3">
              <button
                onClick={() => scrollToSection('oferta')}
                className="w-full md:w-auto bg-green-500 hover:bg-green-600 text-white text-lg md:text-xl px-10 py-5 rounded-xl font-montserrat font-bold shadow-xl shadow-green-500/20 transition transform hover:scale-105 animate-bouncing-btn flex items-center justify-center gap-3"
              >
                QUERO AS DINÂMICAS AGORA
                <Check className="w-6 h-6" />
              </button>

              <p className="text-sm font-bold text-slate-600 bg-blue-50 px-4 py-1 rounded-full">
                +2000 professores aprovaram!
              </p>
            </div>

          </div>
        </div>
      </header>

      {/* 3. O que você vai receber */}
      <section id="beneficios" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-montserrat font-black text-slate-900 mb-4">
              VEJA O QUE VOCÊ <span className="text-blue-600">VAI RECEBER</span>
            </h2>
            <p className="text-slate-500 font-inter text-lg">Material estruturado, direto ao ponto e pronto para usar.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Card 1 */}
            <div className="bg-blue-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition duration-300 border border-blue-100 flex flex-col md:flex-row gap-6 items-start">
              <div className="bg-white p-4 rounded-xl shrink-0 shadow-sm text-blue-600">
                <Brain className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-xl font-montserrat font-bold text-slate-900 mb-3 flex items-center gap-2">
                  Dinâmicas Pedagógicas
                </h3>
                <ul className="space-y-3 font-inter text-slate-600">
                  <li className="flex items-start gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                    <span><strong>Foco e Atenção:</strong> Recupere o controle em momentos de bagunça.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                    <span><strong>Socialização:</strong> Quebra-gelos divertidos e inclusivos.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                    <span><strong>Volta à Calma:</strong> Atividades de relaxamento pós-recreio.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-orange-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition duration-300 border border-orange-100 flex flex-col md:flex-row gap-6 items-start">
              <div className="bg-white p-4 rounded-xl shrink-0 shadow-sm text-orange-500">
                <Zap className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-xl font-montserrat font-bold text-slate-900 mb-3 flex items-center gap-2">
                  Alta Praticidade
                </h3>
                <ul className="space-y-3 font-inter text-slate-600">
                  <li className="flex items-start gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0"></div>
                    <span><strong>Acesso no Celular:</strong> Formatação perfeita para leitura rápida.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0"></div>
                    <span><strong>Passo a Passo:</strong> Regras simples, sem materiais complexos.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0"></div>
                    <span><strong>Engajamento Real:</strong> Alunos participando ativamente.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bonus - Grid Layout */}
      <section id="bonus" className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <span className="bg-yellow-400 text-slate-900 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-4 inline-block shadow-sm font-inter">
              🎁 Pacote Premium Incluso
            </span>
            <h2 className="text-4xl md:text-5xl font-montserrat font-black text-slate-900 mb-4">
              LEVE TUDO ISSO <span className="text-blue-600">DE GRAÇA</span>
            </h2>
            <p className="text-slate-500 font-inter mt-4">Materiais extras para deixar sua rotina mais leve.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Bonus Card 1 */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 relative group hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <div className="absolute top-4 right-4 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">Grátis</div>
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 text-blue-600">
                <FileText size={24} />
              </div>
              <h4 className="font-montserrat font-bold text-lg text-slate-900 mb-2">Fichas de Avaliação</h4>
              <p className="text-sm text-slate-500 font-inter mb-4">Acompanhe a evolução da turma.</p>
              <p className="text-xs text-slate-400 font-bold line-through">Vendido por: R$ 47,00</p>
            </div>

            {/* Bonus Card 2 */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 relative group hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <div className="absolute top-4 right-4 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">Grátis</div>
              <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-4 text-indigo-600">
                <Calendar size={24} />
              </div>
              <h4 className="font-montserrat font-bold text-lg text-slate-900 mb-2">Planner Semanal</h4>
              <p className="text-sm text-slate-500 font-inter mb-4">Planeje sua semana com facilidade.</p>
              <p className="text-xs text-slate-400 font-bold line-through">Vendido por: R$ 19,00</p>
            </div>

            {/* Bonus Card 3 */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 relative group hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <div className="absolute top-4 right-4 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">Grátis</div>
              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mb-4 text-purple-600">
                <Smile size={24} />
              </div>
              <h4 className="font-montserrat font-bold text-lg text-slate-900 mb-2">Guia de Inclusão</h4>
              <p className="text-sm text-slate-500 font-inter mb-4">Para alunos atípicos (TEA/TDAH).</p>
              <p className="text-xs text-slate-400 font-bold line-through">Vendido por: R$ 57,00</p>
            </div>

            {/* Bonus Card 4 */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 relative group hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <div className="absolute top-4 right-4 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">Grátis</div>
              <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center mb-4 text-yellow-500">
                <Star size={24} />
              </div>
              <h4 className="font-montserrat font-bold text-lg text-slate-900 mb-2">Rastreador de Hábitos</h4>
              <p className="text-sm text-slate-500 font-inter mb-4">Gamifique o bom comportamento.</p>
              <p className="text-xs text-slate-400 font-bold line-through">Vendido por: R$ 39,00</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Ideal para você... */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
        {/* Background Subtle Shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-20"></div>

        <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-montserrat font-black mb-6 leading-tight">
              IDEAL PARA VOCÊ <br />QUE DESEJA...
            </h2>
            <div className="space-y-4 font-inter">
              {[
                "Aulas mais produtivas e menos estressantes",
                "Melhorar a atenção e a colaboração dos alunos",
                "Otimizar seu tempo (e aproveitar o domingo!)",
                "Ter segurança e organização na sala de aula"
              ].map((item, i) => (
                <div key={i} className="flex items-center bg-white/5 p-4 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition">
                  <div className="bg-green-500 rounded-full p-1 mr-4 shrink-0">
                    <Check size={14} className="text-white font-bold" strokeWidth={3} />
                  </div>
                  <span className="font-medium text-lg text-gray-100">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white text-slate-900 p-8 rounded-2xl shadow-2xl transform md:rotate-1 hover:rotate-0 transition duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-gray-200 rounded-full overflow-hidden border-2 border-blue-100">
                <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80&fm=webp" alt="Professora" />
              </div>
              <div>
                <p className="font-montserrat font-bold text-lg">Mariana Costa</p>
                <p className="text-sm text-gray-500 font-inter">Professora do 5º Ano</p>
              </div>
            </div>
            <p className="font-inter text-slate-600 italic leading-relaxed">
              "Eu estava quase desistindo de uma turma agitada. A dinâmica 'Mestre do Silêncio' mudou tudo! Me sinto uma professora muito mais feliz e confiante agora."
            </p>
            <div className="flex text-yellow-400 gap-1 mt-4">
              {[1, 2, 3, 4, 5].map(s => <Star key={s} size={24} fill="currentColor" className="drop-shadow-sm" />)}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Oferta Irresistível (Single Pricing) */}
      <section id="oferta" className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl border border-gray-200 p-1 relative overflow-visible transform hover:scale-[1.02] transition duration-500">
            {/* Badge */}
            <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-6 py-2 rounded-full font-bold font-inter text-xs uppercase tracking-wider shadow-lg">
              ✨ Oferta Limitada
            </div>

            <div className="bg-slate-50 rounded-[1.4rem] p-8 md:p-12 text-center">
              <h3 className="text-2xl font-montserrat font-bold text-slate-900 mb-2">PACOTE COMPLETO</h3>
              <p className="text-slate-500 font-inter mb-6">Tudo o que você precisa em um só lugar</p>

              <div className="flex items-center justify-center gap-3 mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100 inline-flex">
                <span className="text-gray-400 line-through text-lg font-bold">R$ 97,00</span>
                <span className="text-5xl font-montserrat font-black text-blue-600 tracking-tighter">R$ 15,00</span>
              </div>

              <div className="space-y-4 mb-10 text-left bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <li className="flex gap-3 font-inter text-slate-700">
                  <Check className="text-green-500 shrink-0" strokeWidth={3} />
                  <span className="font-bold">300 Dinâmicas para Turmas</span>
                </li>
                <li className="flex gap-3 font-inter text-slate-700">
                  <Check className="text-green-500 shrink-0" strokeWidth={3} />
                  <span>5 Bônus Exclusivos</span>
                </li>
                <li className="flex gap-3 font-inter text-slate-700">
                  <Check className="text-green-500 shrink-0" strokeWidth={3} />
                  <span>Acesso Vitalício + Atualizações</span>
                </li>
                <li className="flex gap-3 font-inter text-slate-700">
                  <Check className="text-green-500 shrink-0" strokeWidth={3} />
                  <span>Garantia de 7 dias</span>
                </li>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xl px-6 py-5 rounded-xl font-montserrat font-bold shadow-xl shadow-blue-600/20 transition transform hover:-translate-y-1 animate-bouncing-btn flex justify-center items-center gap-2"
              >
                QUERO COMPRAR POR R$ 15,00
                <Check className="w-6 h-6" strokeWidth={3} />
              </button>

              <p className="mt-4 text-xs text-gray-400 font-inter">Pagamento único. Acesso imediato.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Accordion Style */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-montserrat font-black text-center text-slate-900 mb-12 uppercase tracking-tight">
            Perguntas <span className="text-blue-600 border-b-4 border-yellow-400">Frequentes</span>
          </h2>

          <div className="space-y-4 font-inter">
            {[
              { q: "COMO RECEBO O ACESSO AO MATERIAL?", a: "Imediatamente após a confirmação do pagamento, você receberá um e-mail com o link para download de todo o material e bônus." },
              { q: "O MATERIAL SERVE PARA RECÉM-FORMADOS?", a: "Com certeza! É a ferramenta ideal para começar sua carreira com segurança e domínio de classe." },
              { q: "QUAIS ÁREAS DA EDUCAÇÃO SÃO ABORDADAS?", a: "O foco é gestão de sala de aula e engajamento, servindo para professores do Ensino Fundamental e Médio de qualquer disciplina." },
              { q: "POR QUANTO TEMPO TENHO ACESSO?", a: "O acesso é vitalício. Você baixa os arquivos e eles são seus para sempre." },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-8 py-6 font-bold flex justify-between items-center focus:outline-none hover:bg-gray-50 text-slate-800"
                >
                  <span className="uppercase text-sm md:text-base tracking-wide">{faq.q}</span>
                  {activeFaq === index ? <ChevronUp className="text-blue-600" /> : <ChevronDown className="text-gray-400" />}
                </button>
                {activeFaq === index && (
                  <div className="px-8 pb-8 pt-2 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Garantia */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <div className="mb-6 inline-block bg-blue-50 p-4 rounded-full">
            <ShieldCheck className="w-16 h-16 text-blue-600 mx-auto" strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl font-montserrat font-black text-slate-900 mb-4 uppercase">Garantia Incondicional</h2>
          <p className="text-gray-600 font-inter text-lg mb-8 leading-relaxed">
            Você tem 7 dias para testar. Se sentir que não agregou às suas aulas, devolvemos 100% do seu dinheiro. Sem burocracia.
          </p>

          <div className="inline-block border-2 border-blue-600 text-blue-700 px-8 py-3 rounded-full font-bold font-montserrat text-sm tracking-widest uppercase hover:bg-blue-50 transition cursor-default">
            Risco Zero Para Você
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800 relative overflow-hidden">
        {/* Footer decorations */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-green-400 to-yellow-400"></div>

        <div className="container mx-auto px-4 text-center font-inter relative z-10">
          <div className="flex justify-center items-center gap-2 mb-6 opacity-80">
            <BookOpen size={24} className="text-white" />
            <span className="font-bold text-xl">EducaDinâmica</span>
          </div>
          <p className="text-slate-400 text-sm mb-2">Dinâmicas para Turmas Agitadas © 2026</p>
          <p className="text-slate-500 text-xs max-w-md mx-auto">
            Todos os direitos reservados. Feito com ❤️ para professores.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default App;
