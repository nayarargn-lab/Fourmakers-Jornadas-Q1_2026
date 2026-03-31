/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  BarChart3, 
  ChevronDown, 
  ChevronUp, 
  Target, 
  Zap, 
  Database, 
  ShieldCheck, 
  Calendar, 
  Map as MapIcon, 
  FileText, 
  TrendingUp, 
  Briefcase, 
  UserCheck, 
  LayoutDashboard,
  CheckCircle2,
  AlertCircle,
  Info
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip as RechartsTooltip,
  Legend
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants & Types ---

const COLORS = {
  bg: '#0A1628',
  verde: '#00D4AA',
  verdeHover: '#00A887',
  azul: '#3B7DD8',
  roxo: '#8B5CF6',
  laranja: '#F59E0B',
  verdeStatus: '#10B981',
  textPrimary: '#FFFFFF',
  textSecondary: '#8896A8',
  cardBg: '#0F2040',
  cardBorder: '#1A3A5C',
  cardVerdeBg: '#0C2218',
  cardAlertaBg: '#1C1200',
};

type TabId = 'capa' | 'ecosystem' | 'dimensions' | 'recruitment' | 'journey' | 'maverick' | 'map' | 'contracts' | 'access' | 'reconhecimento' | '2026' | 'closing';

interface BadgeProps {
  text: string;
  variant?: 'active' | 'experiment' | 'rollout' | 'delivered' | 'ongoing' | 'pillar' | 'fmu';
}

// --- Reusable Components ---

const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animate-pulse bg-slate-800/50 rounded-lg ${className}`} />
);

const Badge: React.FC<BadgeProps> = ({ text, variant = 'active' }) => {
  const variants = {
    active: 'bg-green-900/30 text-[#10B981] border border-green-900/50',
    experiment: 'bg-purple-900/30 text-[#8B5CF6] border border-purple-900/50',
    rollout: 'bg-orange-900/30 text-[#F59E0B] border border-orange-900/50',
    delivered: 'bg-[#10B981] text-white',
    ongoing: 'bg-blue-900/30 text-[#3B7DD8] border border-blue-900/50',
    pillar: 'bg-gray-800 text-white border border-gray-700',
    fmu: 'bg-emerald-900/40 text-emerald-300 border border-emerald-800',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${variants[variant]}`}>
      {text}
    </span>
  );
};

const Card: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  variant?: 'default' | 'verde' | 'alerta' | 'highlight';
  onClick?: () => void;
}> = ({ children, className = '', variant = 'default', onClick }) => {
  const variants = {
    default: `bg-[#0F2040] border-[#1A3A5C]`,
    verde: `bg-[#0C2218] border-[#00D4AA]`,
    alerta: `bg-[#1C1200] border-[#F59E0B]`,
    highlight: `bg-[#0F2040] border-[#00D4AA] shadow-[0_0_15px_rgba(0,212,170,0.1)]`,
  };

  return (
    <motion.div 
      whileHover={{ 
        y: -4, 
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.4)',
        borderColor: variant === 'default' ? '#3B7DD8' : undefined,
        backgroundColor: onClick ? '#142a54' : undefined
      }}
      onClick={onClick}
      className={`p-6 rounded-xl border transition-all duration-300 ${variants[variant]} ${className} ${onClick ? 'cursor-pointer' : ''}`}
    >
      {children}
    </motion.div>
  );
};

const KPI: React.FC<{ 
  value: string; 
  label: string; 
  note?: string; 
  color?: string;
  tooltip?: string;
  history?: string;
}> = ({ value, label, note, color = COLORS.verde, tooltip, history }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <Card className="relative group">
      <div className="flex justify-between items-start">
        <h3 className="text-3xl font-bold" style={{ color }}>{value}</h3>
        {(tooltip || history) && (
          <div className="relative">
            <Info 
              size={16} 
              className="text-slate-500 cursor-help" 
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
            />
            <AnimatePresence>
              {showTooltip && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute right-0 top-6 w-56 p-3 bg-slate-800 text-[11px] rounded-lg shadow-2xl z-50 border border-slate-700"
                >
                  {tooltip && <p className={history ? 'mb-2' : ''}>{tooltip}</p>}
                  {history && (
                    <div className="pt-2 border-t border-slate-700">
                      <p className="text-slate-400 font-bold uppercase text-[9px] mb-1">Dados Históricos</p>
                      <p className="text-[#00D4AA] font-medium">{history}</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
      <p className="text-sm text-slate-300 mt-1 font-medium">{label}</p>
      {note && <p className="text-[10px] text-slate-500 mt-2 italic">{note}</p>}
    </Card>
  );
};

const Accordion: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[#1A3A5C] last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex justify-between items-center text-left hover:text-[#00D4AA] transition-colors"
      >
        <span className="font-semibold tracking-wide uppercase text-xs">{title}</span>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-sm text-slate-400 space-y-2 leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('capa');
  const [journeyProgress, setJourneyProgress] = useState(13);

  useEffect(() => {
    if (activeTab === 'journey') {
      setJourneyProgress(13);
      const timer = setTimeout(() => setJourneyProgress(89), 100);
      return () => clearTimeout(timer);
    }
  }, [activeTab]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'capa': return <CapaTab onNavigate={setActiveTab} />;
      case 'ecosystem': return <EcosystemTab />;
      case 'dimensions': return <DimensionsTab onNavigate={setActiveTab} />;
      case 'recruitment': return <RecruitmentTab />;
      case 'journey': return <JourneyTab progress={journeyProgress} />;
      case 'maverick': return <MaverickTab />;
      case 'map': return <MapTab />;
      case 'contracts': return <ContractsTab />;
      case 'access': return <AccessTab />;
      case 'reconhecimento': return <RecognitionTab />;
      case '2026': return <DeliveriesTab />;
      case 'closing': return <ClosingTab />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A1628] text-white selection:bg-[#00D4AA]/30">
      {/* Header Fixo */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A1628]/80 backdrop-blur-md border-b border-[#1A3A5C]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-[#00D4AA] font-black text-xl tracking-tighter">FOURMAKERS</span>
              <span className="text-white font-light text-xl tracking-tight">Studio Jornadas</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">
              Inteligência operacional e estratégica sobre pessoas e negócios
            </span>
          </div>
          
          <nav className="flex gap-1">
            {(['capa', 'ecosystem', 'dimensions', 'recruitment', 'journey', 'maverick', 'map', 'contracts', 'access', 'reconhecimento', '2026', 'closing'] as const).map((id) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wider transition-all relative ${
                  activeTab === id ? 'text-[#00D4AA]' : 'text-slate-400 hover:text-white'
                }`}
              >
                {id === 'capa' ? 'Capa' : 
                 id === 'ecosystem' ? 'Ecossistema' : 
                 id === 'dimensions' ? '7 Dimensões' : 
                 id === 'recruitment' ? 'Recrutamento' : 
                 id === 'journey' ? 'Minha Jornada' : 
                 id === 'maverick' ? 'Maverick' : 
                 id === 'map' ? 'Mapa de Relacionamento' : 
                 id === 'contracts' ? 'Gestão de Contratos' : 
                 id === 'access' ? 'Gestão de Acesso' : 
                 id === '2026' ? '2026' : 'Fechamento'}
                {activeTab === id && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00D4AA]"
                  />
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-20 max-w-7xl mx-auto px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

// --- Tab Components ---

const CapaTab: React.FC<{ onNavigate: (id: TabId) => void }> = ({ onNavigate }) => {
  return (
    <div className="min-h-[60vh] flex flex-col justify-center space-y-12">
      <section className="max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-7xl font-bold leading-[1.1] tracking-tight"
        >
          Recrutamos. Desenvolvemos. Alocamos.<br />
          Relacionamos. Gerimos.<br />
          <span className="text-slate-400">Tudo conectado, tudo visível.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-2xl text-[#00D4AA] font-medium max-w-3xl"
        >
          O Studio Jornadas une a jornada do colaborador à inteligência sobre negócios — 
          do primeiro contato ao relacionamento estratégico.
        </motion.p>
      </section>
      
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        onClick={() => onNavigate('ecosystem')}
        className="flex items-center gap-2 text-slate-400 hover:text-[#00D4AA] transition-colors uppercase tracking-widest font-bold text-sm"
      >
        Ver Ecossistema <ChevronDown size={20} />
      </motion.button>
    </div>
  );
};

const EcosystemTab: React.FC = () => {
  return (
    <div className="space-y-16">
      <div className="flex flex-col gap-2">
        <Badge text="O Ecossistema" variant="pillar" />
        <h1 className="text-4xl font-bold">Visão Geral do Studio Jornadas</h1>
      </div>

      {/* KPIs Consolidados */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPI 
          value="+1.100" 
          label="Vagas cadastradas na plataforma" 
          history="+15% vs mês anterior"
          tooltip="Total acumulado de vagas abertas desde o início da operação."
        />
        <KPI 
          value="86%" 
          label="Satisfação do time comercial" 
          note="Avaliação de quem abre e acompanha vagas" 
          history="+4% vs Q4 2025"
          tooltip="Média de satisfação coletada via NPS interno."
        />
        <Card variant="highlight" className="flex flex-col justify-center">
          <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">32 colaboradores em experimentação restrita</p>
          <h3 className="text-4xl font-bold text-[#00D4AA]">+585%</h3>
          <p className="text-sm text-slate-300 font-medium">de aderência ao perfil de atuação</p>
        </Card>
        <KPI 
          value="255" 
          label="Skills adicionadas ao Perfil 360" 
          color={COLORS.azul} 
          history="+42 novas esta semana"
          tooltip="Habilidades técnicas e comportamentais mapeadas nos colaboradores."
        />
        <KPI 
          value="185" 
          label="Encontros comerciais registrados" 
          color={COLORS.roxo} 
          history="Crescimento de 22% no Maverick"
          tooltip="Total de reuniões documentadas no CRM Maverick."
        />
        <KPI 
          value="62" 
          label="Contratos ativos gerenciados" 
          color={COLORS.laranja} 
          history="Estável vs mês anterior"
          tooltip="Contratos vigentes monitorados pela plataforma."
        />
      </section>

      {/* As Duas Frentes */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card variant="verde" className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#00D4AA]/10 rounded-lg text-[#00D4AA]">
              <Users size={24} />
            </div>
            <h2 className="text-xl font-bold uppercase tracking-tight">Jornada do Colaborador</h2>
          </div>
          <p className="text-slate-400 text-sm">Estrutura, visibilidade e desenvolvimento das pessoas</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {['Recrutamento', 'Gestão de Alocados', 'Minha Jornada', 'Gestão de Acesso'].map(m => (
              <span key={m} className="px-2 py-1 bg-[#00D4AA]/5 border border-[#00D4AA]/20 rounded text-[10px] text-[#00D4AA] font-semibold uppercase">
                {m}
              </span>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col gap-4 border-[#3B7DD8]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#3B7DD8]/10 rounded-lg text-[#3B7DD8]">
              <BarChart3 size={24} />
            </div>
            <h2 className="text-xl font-bold uppercase tracking-tight">Inteligência sobre Negócios</h2>
          </div>
          <p className="text-slate-400 text-sm">Relacionamento, contexto e inteligência comercial acionável</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {['Maverick', 'Mapa de Relacionamento', 'Gestão de Contratos'].map(m => (
              <span key={m} className="px-2 py-1 bg-[#3B7DD8]/5 border border-[#3B7DD8]/20 rounded text-[10px] text-[#3B7DD8] font-semibold uppercase">
                {m}
              </span>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
};

const DimensionsTab: React.FC<{ onNavigate: (id: TabId) => void }> = ({ onNavigate }) => {
  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-2">
        <Badge text="Estratégia" variant="pillar" />
        <h1 className="text-4xl font-bold">As 7 Dimensões Organizacionais</h1>
        <p className="text-slate-400">O Jornadas responde ao desafio da complexidade organizacional</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Atração & integração de talentos', tab: 'recruitment' },
          { label: 'Gestão estratégica de pessoas', tab: 'journey' },
          { label: 'Produtividade & performance', tab: 'journey' },
          { label: 'Cultura & engajamento', tab: '2026' },
          { label: 'Liderança & soft skills', tab: 'journey' },
          { label: 'Gestão de terceiros', tab: 'contracts' },
          { label: 'Diversidade & estrutura', tab: '2026' },
        ].map((dim, i) => (
          <Card 
            key={i} 
            variant="highlight" 
            onClick={() => onNavigate(dim.tab as TabId)}
            className="flex items-center justify-between group"
          >
            <span className="text-sm font-semibold">{dim.label}</span>
            <CheckCircle2 size={16} className="text-[#00D4AA] opacity-0 group-hover:opacity-100 transition-opacity" />
          </Card>
        ))}
      </div>
    </div>
  );
};

const RecruitmentTab: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '', job: '', date: '' });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const candidatesData = [
    { name: 'Ana Silva', email: 'ana@email.com', job: 'Dev React Sr', code: 'V-001', status: 'Entrevista', date: '20/03/2026', jobStatus: 'Ativa' },
    { name: 'Bruno Costa', email: 'bruno@email.com', job: 'UX Designer', code: 'V-042', status: 'Triagem', date: '21/03/2026', jobStatus: 'Ativa' },
    { name: 'Carla Dias', email: 'carla@email.com', job: 'Product Manager', code: 'V-089', status: 'Finalista', date: '18/03/2026', jobStatus: 'Ativa' },
    { name: 'Diego Lima', email: 'diego@email.com', job: 'Dev Java Pl', code: 'V-112', status: 'Teste Técnico', date: '22/03/2026', jobStatus: 'Ativa' },
    { name: 'Elena Rocha', email: 'elena@email.com', job: 'Dev React Sr', code: 'V-001', status: 'Triagem', date: '23/03/2026', jobStatus: 'Ativa' },
    { name: 'Fabio Melo', email: 'fabio@email.com', job: 'UX Designer', code: 'V-042', status: 'Entrevista', date: '24/03/2026', jobStatus: 'Ativa' },
  ];

  const filteredData = useMemo(() => {
    return candidatesData.filter(item => {
      const matchStatus = filters.status === '' || item.status === filters.status;
      const matchJob = filters.job === '' || item.job.toLowerCase().includes(filters.job.toLowerCase());
      const matchDate = filters.date === '' || item.date === filters.date;
      return matchStatus && matchJob && matchDate;
    });
  }, [filters]);

  if (isLoading) {
    return (
      <div className="space-y-12">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-4 w-96" />
        </div>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-40 w-full" />)}
        </section>
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-32 w-full" />)}
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <Skeleton className="h-8 w-32 mb-6" />
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
          </div>
          <Skeleton className="h-[500px] w-full" />
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-2">
        <Badge text="Ativo" variant="active" />
        <h1 className="text-4xl font-bold">Recrutamento</h1>
        <p className="text-slate-400">Visibilidade, rastreabilidade e escala no processo de atração de talentos</p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex flex-col gap-4">
          <Target className="text-[#00D4AA]" size={32} />
          <h3 className="font-bold uppercase text-sm tracking-widest">Visibilidade Total</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Funil centralizado com etapas claras, SLA por vaga, alertas automáticos e rastreabilidade completa — da abertura à contratação.
          </p>
        </Card>
        <Card className="flex flex-col gap-4">
          <Zap className="text-[#3B7DD8]" size={32} />
          <h3 className="font-bold uppercase text-sm tracking-widest">Eficiência Operacional</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Automação de triagem e match reduzem o trabalho manual do recrutador, permitindo foco na experiência do candidato e qualidade da contratação.
          </p>
        </Card>
        <Card className="flex flex-col gap-4">
          <BarChart3 className="text-[#8B5CF6]" size={32} />
          <h3 className="font-bold uppercase text-sm tracking-widest">Decisão por Dados</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Dashboards de performance, tempo médio de contratação, gargalos do recrutamento, motivos de perda e origem dos candidatos.
          </p>
        </Card>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPI value="+1.100" label="Vagas cadastradas" />
        <KPI value="75.772" label="Candidatos via LinkedIn" color={COLORS.azul} />
        <KPI value="411" label="Vagas ativas no funil" color={COLORS.roxo} />
        <KPI value="35" label="Em entrevista com cliente" color={COLORS.laranja} />
        <KPI value="2,05 dias" label="Tempo médio de início" color={COLORS.azul} />
        <KPI value="86%" label="Satisfação comercial" tooltip="Avaliação de quem abre e acompanha vagas" />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h2 className="text-xl font-bold mb-6">Funcionalidades</h2>
          <Accordion title="Gestão de Vagas">
            <ul className="list-disc pl-4 space-y-1">
              <li>Criar, editar e cancelar vagas</li>
              <li>Informar motivo de cancelamento e perda de vaga</li>
              <li>Definir número de posições por vaga</li>
              <li>Marcar vaga como urgente ou banco de talentos</li>
              <li>SLA por etapa com alertas automáticos</li>
              <li>Histórico de movimentação e log de alterações</li>
              <li>Visualizar candidatos, quantidade e recrutador responsável</li>
              <li>Movimentação manual no Kanban</li>
              <li>Gestão de vagas de banco de talentos</li>
            </ul>
          </Accordion>
          <Accordion title="Banco de Talentos e Candidatos">
            <ul className="list-disc pl-4 space-y-1">
              <li>Cadastro de candidatos com upload de CV</li>
              <li>Importação via LinkedIn</li>
              <li>Origem: indicação, LinkedIn, banco de talentos</li>
              <li>Histórico: pretensões salariais, modelo de trabalho, processos seletivos</li>
              <li>Perfil 360 do candidato integrado com atualização rápida</li>
              <li>Aumento da visibilidade do candidato para todo o ecossistema</li>
              <li>Situação, observações e vagas vinculadas</li>
              <li>Dados pessoais persistentes em "Meus Dados" (auto-preenchimento)</li>
              <li>Conformidade nativa com LGPD e gestão de consentimento</li>
            </ul>
          </Accordion>
          <Accordion title="Motor de Match">
            <ul className="list-disc pl-4 space-y-1">
              <li>Match por habilidades, senioridade, experiência, idioma e modelo de trabalho</li>
              <li>Match determinístico (legado)</li>
              <li>Match com Inteligência Artificial (novo)</li>
              <li>Comparação lado a lado entre os dois modelos</li>
              <li>Explicação do raciocínio do match</li>
              <li>Feedback do recrutador sobre a qualidade do match</li>
            </ul>
          </Accordion>
          <Accordion title="Dashboards e Métricas">
            <ul className="list-disc pl-4 space-y-1">
              <li>Vagas em andamento, canceladas, perdidas e contratações</li>
              <li>Tempo médio de contratação</li>
              <li>Gargalos do recrutamento por etapa</li>
              <li>Candidatos por origem</li>
              <li>Novos candidatos por período</li>
              <li>Performance de recrutadores</li>
              <li>SLA de vagas e motivos de perda</li>
            </ul>
          </Accordion>
        </div>

        <div className="space-y-8">
          <Card variant="highlight" className="relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <Badge text="Em Experimentação" variant="experiment" />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <Database className="text-[#00D4AA]" size={24} />
              <h3 className="text-lg font-bold uppercase tracking-tight">Match com Inteligência Artificial</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              O novo motor de IA conecta candidatos às vagas com base em skills, senioridade, experiência, idioma e modelo de trabalho. 
              Calcula aderência, explica o raciocínio e aprende com o feedback do recrutador — transforma busca manual em curadoria inteligente. 
              Roda em paralelo ao match determinístico, com comparação lado a lado.
            </p>
          </Card>

          <Card className="space-y-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <Badge text="FMU · Acesso Restrito a Gestores" variant="fmu" />
                <h3 className="text-lg font-bold">Acompanhamento de Candidaturas</h3>
                <p className="text-xs text-slate-400">Visão consolidada para gestores em tempo real</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-[#00D4AA]">{filteredData.length}</span>
                <p className="text-[10px] text-slate-500 uppercase font-bold">Candidaturas</p>
              </div>
            </div>

            {/* Filtros */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-slate-500">Status</label>
                <select 
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                  className="w-full bg-[#0A1628] border border-[#1A3A5C] rounded px-2 py-1.5 text-[10px] text-slate-300 focus:outline-none focus:border-[#00D4AA]"
                >
                  <option value="">Todos os Status</option>
                  <option value="Triagem">Triagem</option>
                  <option value="Entrevista">Entrevista</option>
                  <option value="Teste Técnico">Teste Técnico</option>
                  <option value="Finalista">Finalista</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-slate-500">Vaga</label>
                <input 
                  type="text"
                  placeholder="Filtrar por vaga..."
                  value={filters.job}
                  onChange={(e) => setFilters({...filters, job: e.target.value})}
                  className="w-full bg-[#0A1628] border border-[#1A3A5C] rounded px-2 py-1.5 text-[10px] text-slate-300 focus:outline-none focus:border-[#00D4AA]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-slate-500">Data</label>
                <input 
                  type="text"
                  placeholder="DD/MM/AAAA"
                  value={filters.date}
                  onChange={(e) => setFilters({...filters, date: e.target.value})}
                  className="w-full bg-[#0A1628] border border-[#1A3A5C] rounded px-2 py-1.5 text-[10px] text-slate-300 focus:outline-none focus:border-[#00D4AA]"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-[10px] text-left zebra-striping">
                <thead>
                  <tr className="border-b border-[#1A3A5C] text-slate-500 uppercase tracking-wider">
                    <th className="py-3 px-2">Nome</th>
                    <th className="py-3 px-2">Vaga</th>
                    <th className="py-3 px-2">Status Cand.</th>
                    <th className="py-3 px-2">Data</th>
                    <th className="py-3 px-2">Status Vaga</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  {filteredData.length > 0 ? filteredData.map((row, i) => (
                    <tr key={i} className="border-b border-[#1A3A5C]/30 last:border-0">
                      <td className="py-3 px-2">
                        <div className="font-bold">{row.name}</div>
                        <div className="text-slate-500">{row.email}</div>
                      </td>
                      <td className="py-3 px-2">
                        <div className="font-bold">{row.job}</div>
                        <div className="text-slate-500">{row.code}</div>
                      </td>
                      <td className="py-3 px-2">
                        <span className="px-2 py-0.5 bg-slate-800 rounded-full border border-slate-700">{row.status}</span>
                      </td>
                      <td className="py-3 px-2">{row.date}</td>
                      <td className="py-3 px-2">
                        <span className="text-[#00D4AA] font-bold">{row.jobStatus}</span>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-slate-500 italic">Nenhum candidato encontrado com os filtros aplicados.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

const JourneyTab: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="space-y-12">
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Badge text="Em Experimentação" variant="experiment" />
        <Badge text="Disponível em App e Web" variant="pillar" />
      </div>
      <h1 className="text-4xl font-bold">Minha Jornada</h1>
      <p className="text-slate-400">O produto estratégico do Studio Jornadas — motor que alimenta todo o ecossistema</p>
    </div>

    <Card className="bg-gradient-to-br from-[#0F2040] to-[#0A1628] border-[#3B7DD8]/30">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
        {[
          'O que se espera do colaborador?',
          'O que ele já tem?',
          'O que ele precisa desenvolver?',
          'Ele quer seguir essa carreira?',
          'Ele evolui?',
          'Está pronto para o próximo passo?',
        ].map((q, i) => (
          <div key={i} className="p-4 border border-[#1A3A5C] rounded-lg bg-[#0A1628]/50">
            <p className="text-sm font-bold text-white italic">"{q}"</p>
          </div>
        ))}
      </div>
    </Card>

    <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="space-y-4">
        <div className="p-3 bg-[#00D4AA]/10 rounded-lg w-fit text-[#00D4AA]"><Target size={24} /></div>
        <h3 className="font-bold uppercase text-sm tracking-widest">Transparência</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          O colaborador vê exatamente o que é esperado do seu perfil e onde está em relação a isso. Sem subjetividade, sem achismo.
        </p>
      </div>
      <div className="space-y-4">
        <div className="p-3 bg-[#3B7DD8]/10 rounded-lg w-fit text-[#3B7DD8]"><Users size={24} /></div>
        <h3 className="font-bold uppercase text-sm tracking-widest">Protagonismo</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          As skills são adicionadas pelas próprias pessoas ao Perfil 360. O colaborador é autor da própria trajetória.
        </p>
      </div>
      <div className="space-y-4">
        <div className="p-3 bg-[#8B5CF6]/10 rounded-lg w-fit text-[#8B5CF6]"><TrendingUp size={24} /></div>
        <h3 className="font-bold uppercase text-sm tracking-widest">Assertividade no Match</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          A atualização constante do Perfil 360 alimenta o motor de IA, garantindo que o colaborador seja conectado às melhores oportunidades internas com precisão cirúrgica.
        </p>
      </div>
    </section>

    <Card variant="highlight" className="py-12">
      <div className="flex flex-col items-center text-center gap-6">
        <div className="space-y-1">
          <h3 className="text-7xl font-black text-[#00D4AA] tracking-tighter">+{progress}%</h3>
          <p className="text-lg font-bold text-slate-300">de aumento médio de aderência ao perfil de atuação</p>
        </div>
        
        <div className="w-full max-w-2xl space-y-2">
          <div className="flex justify-between text-[10px] uppercase font-bold text-slate-500">
            <span>De 13%</span>
            <span>Para 89%</span>
          </div>
          <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <motion.div 
              initial={{ width: '13%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-[#3B7DD8] to-[#00D4AA]"
            />
          </div>
        </div>

        <p className="text-xs text-slate-500 max-w-lg">
          32 colaboradores em fase de experimentação restrita, sem divulgação ampla. Potencial em escala ainda não realizado.
        </p>
      </div>
    </Card>

    <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <KPI value="255" label="Skills adicionadas" color={COLORS.verde} note="Pelas próprias pessoas" />
      <KPI value="47" label="Querem desenvolver" color={COLORS.azul} />
      <KPI value="34" label="Skills no PDI" color={COLORS.roxo} />
      <KPI value="4" label="Sem interesse" color="#64748b" tooltip="Autonomia — o colaborador escolhe seu caminho" />
    </section>

    <section className="py-12">
      <h2 className="text-xl font-bold mb-10 text-center uppercase tracking-widest">Como alimenta o ecossistema</h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
        {[
          'Minha Jornada', 'Perfil 360', 'Match/Recrutamento', 'PDI', 'Alocação', 'Reconhecimento'
        ].map((step, i, arr) => (
          <React.Fragment key={step}>
            <div className="px-6 py-3 bg-[#0F2040] border border-[#1A3A5C] rounded-lg text-xs font-bold text-white shadow-lg">
              {step}
            </div>
            {i < arr.length - 1 && (
              <motion.div 
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="hidden md:block px-4 text-[#00D4AA]"
              >
                →
              </motion.div>
            )}
            {i < arr.length - 1 && (
              <div className="md:hidden text-[#00D4AA] py-2">↓</div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>

    <section className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
      {[
        'Trilha visual por perfil de atuação',
        'Mapeamento: possui · quer desenvolver · sem interesse',
        'Atualização automática do Perfil 360',
        'PDI gerado a partir de gaps reais do perfil',
        'Visão do gestor sobre a equipe',
        'Histórico de evolução ao longo do tempo',
        'Match de vagas atualizado em tempo real',
        'Assertividade preditiva para próximas oportunidades',
        'Base para alocação e formação de equipes',
      ].map((func, i) => (
        <div key={i} className="flex items-center gap-3 py-3 border-b border-[#1A3A5C]/30">
          <CheckCircle2 size={16} className="text-[#00D4AA]" />
          <span className="text-sm text-slate-300">{func}</span>
        </div>
      ))}
    </section>
  </div>
);

const MaverickTab: React.FC = () => {
  const donutData = [
    { name: 'Estratégico', value: 2, color: COLORS.verde },
    { name: 'Expansão', value: 1, color: COLORS.azul },
    { name: 'Objetivo não definido', value: 191, color: '#1A3A5C' },
  ];

  const barData = [
    { name: 'H. Produtos Foursys', value: 100 },
    { name: 'Outsourcing /Alocação de Talentos', value: 15 },
  ];

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <Badge text="1 Semana de Rollout" variant="rollout" />
          <Badge text="Nasceu no App · Disponível na Web" variant="pillar" />
        </div>
        <h1 className="text-4xl font-bold">Maverick — CRM Comercial</h1>
        <p className="text-slate-400">Inteligência sobre atividade e relacionamento comercial — acabou de ser ativada</p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPI value="185" label="Encontros realizados registrados" color={COLORS.verde} />
        <KPI value="36" label="Clientes com interação no período" color={COLORS.azul} />
        <KPI value="86" label="Gestores impactados" color={COLORS.roxo} />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="space-y-6">
          <h3 className="text-lg font-bold">O que significa Gestores Impactados</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Gestores com agenda realizada e/ou agendada no período. Não mede só com quem você falou — mede seu relacionamento.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-[#0A1628] rounded border border-[#1A3A5C]">
              <p className="text-[#00D4AA] font-bold text-xs mb-1">📍 CAPILARIDADE</p>
              <p className="text-[10px] text-slate-500">Quantas pessoas dentro do cliente você realmente alcança</p>
            </div>
            <div className="p-4 bg-[#0A1628] rounded border border-[#1A3A5C]">
              <p className="text-[#F59E0B] font-bold text-xs mb-1">⚠️ DEPENDÊNCIA</p>
              <p className="text-[10px] text-slate-500">Em quais contas o relacionamento está concentrado</p>
            </div>
            <div className="p-4 bg-[#0A1628] rounded border border-[#1A3A5C]">
              <p className="text-[#3B7DD8] font-bold text-xs mb-1">📈 EXPANSÃO</p>
              <p className="text-[10px] text-slate-500">Se você abre relacionamento novo</p>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Atividade Comercial</h4>
            <ul className="space-y-3">
              <li className="text-xs">
                <p className="font-bold">Nº de agendas realizadas</p>
                <p className="text-slate-500">"O time comercial está ativo?"</p>
              </li>
              <li className="text-xs">
                <p className="font-bold">Nº de agendas por cliente</p>
                <p className="text-slate-500">"A cobertura está distribuída?"</p>
              </li>
            </ul>
          </Card>
          <Card className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Qualidade e Governança</h4>
            <ul className="space-y-3">
              <li className="text-xs">
                <p className="font-bold text-[#F59E0B]">167 agendas sem ata</p>
                <p className="text-slate-500">"As reuniões são documentadas?"</p>
              </li>
              <li className="text-xs">
                <p className="font-bold text-[#F59E0B]">25 ações em atraso</p>
                <p className="text-slate-500">"As reuniões geram consequência?"</p>
              </li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-[400px] flex flex-col">
          <h3 className="text-lg font-bold mb-2">Dedicação por Objetivo</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0F2040', border: '1px solid #1A3A5C', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff', fontSize: '12px' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-500 mt-4 italic">
            Com objetivo definido em apenas 3 agendas, o Maverick já revela um gap de governança: o time está ativo, mas ainda sem classificação estratégica.
          </p>
        </Card>

        <Card className="h-[400px] flex flex-col">
          <h3 className="text-lg font-bold mb-2">Foco por Categoria</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ left: 20, right: 40 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={120} stroke="#8896A8" fontSize={10} />
                <RechartsTooltip 
                  cursor={{ fill: '#1A3A5C' }}
                  contentStyle={{ backgroundColor: '#0F2040', border: '1px solid #1A3A5C', borderRadius: '8px' }}
                />
                <Bar dataKey="value" fill={COLORS.verde} radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-500 mt-4 italic">
            Mostra se o comercial vende o que a empresa quer vender — alinhamento entre estratégia e execução.
          </p>
        </Card>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card variant="highlight" className="relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <Badge text="Em Andamento" variant="ongoing" />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="text-[#3B7DD8]" size={24} />
            <h3 className="text-lg font-bold uppercase tracking-tight">Níveis Estratégicos Acessados</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Vai mostrar com quais níveis hierárquicos do cliente a Foursys se relaciona: C-Level · Diretores · Gerentes · Coordenadores · Operacional. 
            Responde a pergunta mais importante: somos fornecedor ou parceiro estratégico?
          </p>
        </Card>

        <Card variant="alerta" className="flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="text-[#F59E0B]" size={20} />
            <h4 className="font-bold text-[#F59E0B] uppercase text-xs">Nota de Contexto</h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            O Maverick completou 1 semana de rollout. Os dados já revelam gaps que antes eram invisíveis: 191 agendas sem objetivo definido, 167 sem ata registrada, 25 ações em atraso. 
            A inteligência comercial começa a ser construída a partir de agora.
          </p>
        </Card>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
        {[
          'Agenda e registro de reuniões com objetivo',
          'Histórico de interações por conta e stakeholder',
          'Próximos passos e ações com responsável e prazo',
          'Upload de arquivos e materiais da conta',
          'Integração Teams/Outlook',
          'Classificação estratégica de contas',
          'Foco por categoria de serviço',
          'Dedicação por objetivo de agenda',
          'Cockpit e painel comercial para liderança',
          'Base de dados para o Mapa de Relacionamento',
        ].map((func, i) => (
          <div key={i} className="flex items-center gap-3 py-3 border-b border-[#1A3A5C]/30">
            <CheckCircle2 size={16} className="text-[#00D4AA]" />
            <span className="text-sm text-slate-300">{func}</span>
          </div>
        ))}
      </section>
    </div>
  );
};

const MapTab: React.FC = () => (
  <div className="space-y-12">
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Badge text="Em Experimentação" variant="experiment" />
        <Badge text="Disponível em App e Web" variant="pillar" />
      </div>
      <h1 className="text-4xl font-bold">Mapa de Relacionamento</h1>
      <p className="text-slate-400">Inteligência relacional acionável — não é organograma, é visão estratégica da conta</p>
    </div>

    <Card className="bg-gradient-to-r from-[#0F2040] to-[#0A1628] border-[#00D4AA]/30">
      <p className="text-lg text-slate-200 leading-relaxed italic">
        "O Mapa de Relacionamento transforma o relacionamento comercial de algo subjetivo e distribuído em uma visão estruturada da conta, capaz de revelar influência, risco, cobertura, contexto e oportunidades de expansão."
      </p>
    </Card>

    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { icon: <LayoutDashboard />, title: 'Visibilidade Real', desc: 'Quem decide, quem influencia, quem patrocina. Reduz dependência de percepção individual.' },
        { icon: <ShieldCheck />, title: 'Redução de Risco', desc: 'Identifica lacunas e distribui melhor a presença dentro do cliente, sem reféns.' },
        { icon: <TrendingUp />, title: 'Capacidade de Expansão', desc: 'Conecta iniciativas e dores aos stakeholders certos para upsell e cross-sell.' },
        { icon: <Calendar />, title: 'Priorização de Agendas', desc: 'Com quem falar e por que falar — evita agenda social sem consequência de negócio.' },
        { icon: <Database />, title: 'Memória Institucional', desc: 'O relacionamento deixa de estar na cabeça do comercial e vira patrimônio da empresa.' },
        { icon: <Zap />, title: 'Operação e Estratégia', desc: 'Conecta pessoas a iniciativas e dores, com valor executivo ao módulo.' },
      ].map((item, i) => (
        <Card key={i} className="flex flex-col gap-4">
          <div className="text-[#00D4AA]">{item.icon}</div>
          <h3 className="font-bold uppercase text-xs tracking-widest">{item.title}</h3>
          <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
        </Card>
      ))}
    </section>

    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="space-y-4">
        <h2 className="text-xl font-bold mb-6">Dores que resolve</h2>
        {[
          { t: 'Falta de clareza sobre influência', d: 'Dificuldade em identificar quem realmente toma as decisões finais na conta.' },
          { t: 'Relacionamento pulverizado', d: 'Dados espalhados em WhatsApp, e-mails e memória individual.' },
          { t: 'Dependência excessiva', d: 'Risco alto quando o relacionamento depende de apenas um contato no cliente.' },
          { t: 'Dificuldade de identificar lacunas', d: 'Áreas inteiras do cliente onde a empresa não tem presença.' },
          { t: 'Baixa conexão dor-solução', d: 'Perda de oportunidades por não saber qual stakeholder tem qual dor.' },
          { t: 'Falta de visão executiva', d: 'Dificuldade em explicar a saúde da conta para a liderança rapidamente.' },
          { t: 'Pouca memória institucional', d: 'Perda de histórico quando um comercial sai da empresa.' },
          { t: 'Atuação comercial reativa', d: 'Falta de proatividade por não conhecer o contexto estratégico da conta.' },
        ].map((item, i) => (
          <Accordion key={i} title={`${i + 1}. ${item.t}`}>
            {item.d}
          </Accordion>
        ))}
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-4">
          <Card className="space-y-4">
            <h3 className="text-sm font-bold text-[#00D4AA] uppercase tracking-widest">Estrutura da Conta</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Visualização por departamentos com C-level no 1º nível</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Expansão de hierarquia: líderes e subordinados</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Classificação: Decisor · Influenciador · Sponsor · Operacional</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Lacunas com estratégia de aproximação</li>
            </ul>
          </Card>
          <Card className="space-y-4">
            <h3 className="text-sm font-bold text-[#3B7DD8] uppercase tracking-widest">Contexto Estratégico</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Iniciativas estratégicas com status e área</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Dores e oportunidades (impacto e prioridade)</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Propostas de valor ligadas às dores</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Histórico cronológico por stakeholder</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} /> Conexão com Maverick para camada analítica</li>
            </ul>
          </Card>
          <Card className="border-[#8B5CF6]/30 bg-[#8B5CF6]/5">
            <div className="flex items-center gap-2 mb-3">
              <Badge text="Conectado ao Maverick" variant="experiment" />
            </div>
            <h3 className="text-sm font-bold mb-3">Camada Analítica</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>· Cobertura de relacionamento por conta</li>
              <li>· Impacto em níveis estratégicos (em andamento)</li>
              <li>· Concentração em níveis críticos</li>
              <li>· Distribuição por área do cliente</li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  </div>
);

const ContractsTab: React.FC = () => {
  const barData = [
    { name: 'Fornecedores', value: 74, color: COLORS.verde },
    { name: 'Parcerias', value: 17, color: COLORS.azul },
    { name: 'Clientes', value: 8, color: COLORS.roxo },
    { name: 'Alianças', value: 5, color: COLORS.laranja },
  ];

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-2">
        <Badge text="Ativo" variant="active" />
        <h1 className="text-4xl font-bold">Gestão de Contratos</h1>
        <p className="text-slate-400">Risco que era invisível. Agora é gerenciável.</p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPI value="104" label="Contratos registrados" color={COLORS.textPrimary} />
        <KPI value="62" label="Contratos ativos" color={COLORS.verde} />
        <Card variant="alerta" className="flex flex-col justify-center">
          <div className="flex justify-between items-start">
            <h3 className="text-3xl font-bold text-[#F59E0B]">41</h3>
            <AlertCircle className="text-[#F59E0B]" size={24} />
          </div>
          <p className="text-sm text-slate-300 mt-1 font-medium">Vencem em 2026</p>
        </Card>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-[400px] flex flex-col">
          <h3 className="text-lg font-bold mb-6">Distribuição por Tipo</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ left: 20, right: 40 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} stroke="#8896A8" fontSize={10} />
                <RechartsTooltip 
                  cursor={{ fill: '#1A3A5C' }}
                  contentStyle={{ backgroundColor: '#0F2040', border: '1px solid #1A3A5C', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="space-y-6">
          <Card variant="alerta" className="p-8">
            <h3 className="text-xl font-bold text-[#F59E0B] mb-4 flex items-center gap-2">
              <AlertCircle size={24} /> Alerta Estratégico
            </h3>
            <p className="text-slate-200 leading-relaxed">
              41 contratos vencem em 2026.
              Ter essa informação consolidada, acessível e monitorável
              é o primeiro passo para uma gestão contratual proativa —
              sem surpresas, sem lacunas de informação.
            </p>
          </Card>

          <Card className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Valor Gerado</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-[#00D4AA]" /> Centralização de todos os contratos</li>
              <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-[#00D4AA]" /> Rastreabilidade por parceiro ou cliente</li>
              <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-[#00D4AA]" /> Antecipação de risco estratégica</li>
              <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-[#00D4AA]" /> Governança por unidade de negócio</li>
              <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-[#00D4AA]" /> Histórico de aditivos e renovações</li>
            </ul>
          </Card>
        </div>
      </section>
    </div>
  );
};

const AccessTab: React.FC = () => (
  <div className="space-y-12">
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Badge text="Ativo — Pilar Estruturante" variant="pillar" />
        <Badge text="App e Web" variant="pillar" />
      </div>
      <h1 className="text-4xl font-bold">Gestão de Acesso</h1>
      <p className="text-slate-400">Governança de acesso à plataforma — quem vê o quê, quem faz o quê</p>
    </div>

    <Card className="bg-gradient-to-br from-[#0F2040] to-[#0A1628] border-[#1A3A5C]">
      <p className="text-lg text-slate-200 leading-relaxed">
        "Define precisamente quem pode acessar os módulos, o que pode visualizar e executar. Camada de governança que garante que a informação certa chegue à pessoa certa, sem exposição indevida ou bloqueio desnecessário."
      </p>
    </Card>

    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        { icon: <ShieldCheck />, title: 'Governança', desc: 'Controle total sobre o acesso aos módulos e níveis de permissão.' },
        { icon: <LayoutDashboard />, title: 'Visibilidade', desc: 'A liderança sabe quem tem acesso a quê em tempo real.' },
        { icon: <Database />, title: 'Proteção da Informação', desc: 'Acesso baseado em perfil, papel e necessidade.' },
        { icon: <Zap />, title: 'Autonomia com Limite', desc: 'Os times operam dentro das fronteiras organizacionais definidas.' },
      ].map((item, i) => (
        <Card key={i} className="flex items-start gap-4">
          <div className="p-3 bg-slate-800 rounded-lg text-[#00D4AA]">{item.icon}</div>
          <div>
            <h3 className="font-bold uppercase text-xs tracking-widest mb-1">{item.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        </Card>
      ))}
    </section>
  </div>
);

const RecognitionTab: React.FC = () => (
  <div className="space-y-12">
    <div className="flex flex-col gap-2">
      <Badge text="Entregue em 2026" variant="delivered" />
      <h1 className="text-4xl font-bold">Mural de Reconhecimento</h1>
      <p className="text-slate-400">Reconhecimento livre. Estruturado por IA. Permanente no Perfil 360.</p>
    </div>

    <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <Card variant="highlight" className="p-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#00D4AA] mb-4">Proposta de Valor Central</h3>
          <p className="text-2xl font-light leading-relaxed">
            "O colaborador reconhece o impacto de uma pessoa ou equipe com suas próprias palavras — 
            <span className="text-[#00D4AA] font-medium"> sem formulário, sem burocracia</span>. 
            A IA estrutura o texto na metodologia STAR e registra essa contribuição de forma permanente no Perfil 360 do profissional reconhecido."
          </p>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Para o Colaborador</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3"><CheckCircle2 size={16} className="text-[#00D4AA] mt-1 shrink-0" /> Visibilidade real do impacto do seu trabalho</li>
              <li className="flex items-start gap-3"><CheckCircle2 size={16} className="text-[#00D4AA] mt-1 shrink-0" /> Reputação profissional construída com evidência</li>
              <li className="flex items-start gap-3"><CheckCircle2 size={16} className="text-[#00D4AA] mt-1 shrink-0" /> Histórico comportamental no Perfil 360</li>
              <li className="flex items-start gap-3"><CheckCircle2 size={16} className="text-[#00D4AA] mt-1 shrink-0" /> Pertencimento e reconhecimento pela equipe</li>
            </ul>
          </Card>

          <Card className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Para a Organização</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3"><CheckCircle2 size={16} className="text-[#00D4AA] mt-1 shrink-0" /> Cultura de valorização e colaboração</li>
              <li className="flex items-start gap-3"><CheckCircle2 size={16} className="text-[#00D4AA] mt-1 shrink-0" /> Dados comportamentais para gestão de pessoas</li>
              <li className="flex items-start gap-3"><CheckCircle2 size={16} className="text-[#00D4AA] mt-1 shrink-0" /> Identificação de talentos, influenciadores e potenciais líderes</li>
              <li className="flex items-start gap-3"><CheckCircle2 size={16} className="text-[#00D4AA] mt-1 shrink-0" /> Reconhecimento que fortalece — não que obriga</li>
            </ul>
          </Card>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 px-2">Como funciona</h3>
        
        <div className="relative space-y-4">
          <div className="absolute left-6 top-8 bottom-8 w-px bg-[#1A3A5C]" />
          
          {[
            { 
              step: "1. LIVRE", 
              desc: "O colaborador escreve o reconhecimento com suas próprias palavras",
              icon: <FileText size={20} className="text-[#00D4AA]" />
            },
            { 
              step: "2. ESTRUTURADO POR IA", 
              desc: "A IA organiza o texto na metodologia STAR — Situação, Tarefa, Ação e Resultado",
              icon: <Zap size={20} className="text-[#00D4AA]" />
            },
            { 
              step: "3. PERMANENTE", 
              desc: "O registro entra no Perfil 360 do profissional reconhecido — visível, rastreável e histórico",
              icon: <Database size={20} className="text-[#00D4AA]" />
            }
          ].map((item, idx) => (
            <Card key={idx} className="relative z-10 flex gap-4 items-start p-4">
              <div className="w-12 h-12 rounded-xl bg-[#0C2218] border border-[#00D4AA]/30 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-xs mb-1">{item.step}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const DeliveriesTab: React.FC = () => (
  <div className="space-y-12">
    <div className="flex flex-col gap-2">
      <h1 className="text-4xl font-bold">O que construímos e ativamos em 2026</h1>
      <p className="text-slate-400">Entregas realizadas neste ano</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { t: 'Jornada do Candidato', d: 'Experiência estruturada para o candidato acompanhar seu processo seletivo.', v: 'delivered' },
        { t: 'Acompanhamento FMU', d: 'Visão consolidada de candidaturas para gestores do cliente FMU.', v: 'delivered' },
        { t: 'Mapa de Relacionamento', d: 'Inteligência relacional acionável sobre contas. Expandido para App e Web.', v: 'experiment' },
        { t: 'Minha Jornada — App', d: 'Minha Jornada nasceu na Web e chegou ao App em 2026.', v: 'delivered' },
        { t: 'Maverick — Web', d: 'Maverick nasceu no App e chegou à Web em 2026.', v: 'delivered' },
        { t: 'Gestão de Acesso', d: 'Controle centralizado disponível em App e Web.', v: 'delivered' },
        { t: 'Mural de Reconhecimento', d: 'Reconhecimento conectado a competências e comportamentos.', v: 'delivered' },
      ].map((item, i) => (
        <Card key={i} className="flex flex-col gap-4 relative pt-12">
          <div className="absolute top-4 left-6">
            <Badge text={item.v === 'delivered' ? 'Entregue em 2026' : 'Em Experimentação'} variant={item.v as any} />
          </div>
          <h3 className="text-lg font-bold">{item.t}</h3>
          <p className="text-xs text-slate-400 leading-relaxed">{item.d}</p>
        </Card>
      ))}
    </div>
  </div>
);

const ClosingTab: React.FC = () => (
  <div className="min-h-[70vh] flex flex-col justify-center items-center text-center space-y-16">
    <section className="max-w-4xl">
      <motion.h1 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="text-6xl font-bold leading-tight tracking-tight"
      >
        Recrutamos. Desenvolvemos. Alocamos.<br />
        Relacionamos. Gerimos.<br />
        <span className="text-[#00D4AA]">Tudo conectado, tudo visível.</span>
      </motion.h1>
    </section>

    <div className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-5 gap-4">
      {[
        { label: 'Vagas cadastradas', value: '+1.100', color: COLORS.verde },
        { label: 'Satisfação comercial', value: '86%', color: COLORS.azul },
        { label: 'Aderência ao perfil', value: '+585%', color: COLORS.roxo },
        { label: 'Interações comerciais', value: '185', color: COLORS.laranja },
        { label: 'Contratos ativos', value: '62', color: COLORS.verdeStatus },
      ].map((stat, i) => (
        <div key={i} className="p-6 bg-[#0F2040] border border-[#1A3A5C] rounded-xl">
          <p className="text-2xl font-black mb-1" style={{ color: stat.color }}>{stat.value}</p>
          <p className="text-[9px] uppercase font-bold text-slate-500 tracking-widest">{stat.label}</p>
        </div>
      ))}
    </div>

    <div className="flex items-center gap-4 opacity-50">
      <div className="flex items-center gap-2">
        <span className="text-[#00D4AA] font-black text-sm tracking-tighter">FOURMAKERS</span>
        <span className="text-white font-light text-sm tracking-tight">Studio Jornadas</span>
      </div>
      <div className="w-px h-4 bg-slate-700" />
      <span className="text-[9px] text-slate-400 uppercase tracking-widest font-medium">2026</span>
    </div>
  </div>
);

