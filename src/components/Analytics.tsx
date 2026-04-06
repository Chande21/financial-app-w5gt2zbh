import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  AlertTriangle,
  Zap,
  BarChart3,
  PieChart,
  Activity,
  Lightbulb
} from 'lucide-react';

const aiInsights = [
  {
    id: 1,
    type: 'prediction',
    title: 'Previsão de Fluxo de Caixa',
    description: 'Com base nos padrões históricos, prevê-se um déficit de MT 45.000 em Março 2024',
    confidence: 87,
    impact: 'high',
    recommendation: 'Considere reduzir despesas não essenciais ou buscar receitas adicionais',
    icon: TrendingDown,
    color: 'text-red-400'
  },
  {
    id: 2,
    type: 'anomaly',
    title: 'Anomalia Detectada',
    description: 'Despesas com material de escritório aumentaram 340% comparado ao mês anterior',
    confidence: 95,
    impact: 'medium',
    recommendation: 'Verificar se houve compras em duplicado ou erro de classificação',
    icon: AlertTriangle,
    color: 'text-yellow-400'
  },
  {
    id: 3,
    type: 'opportunity',
    title: 'Oportunidade de Economia',
    description: 'Contratos de fornecedores podem ser renegociados para economizar até MT 25.000/mês',
    confidence: 78,
    impact: 'high',
    recommendation: 'Iniciar processo de renegociação com os 3 principais fornecedores',
    icon: Lightbulb,
    color: 'text-lime-accent'
  },
  {
    id: 4,
    type: 'trend',
    title: 'Tendência Positiva',
    description: 'Receitas próprias cresceram consistentemente 8% ao mês nos últimos 6 meses',
    confidence: 92,
    impact: 'positive',
    recommendation: 'Manter estratégias atuais e considerar expansão das fontes de receita',
    icon: TrendingUp,
    color: 'text-lime-accent'
  }
];

const kpis = [
  {
    name: 'Eficiência Orçamental',
    value: 87,
    target: 90,
    trend: 'up',
    description: 'Percentual de execução dentro do orçamento previsto'
  },
  {
    name: 'Liquidez Financeira',
    value: 2.3,
    target: 2.0,
    trend: 'up',
    description: 'Capacidade de honrar compromissos de curto prazo'
  },
  {
    name: 'ROI de Projetos',
    value: 15.2,
    target: 12.0,
    trend: 'up',
    description: 'Retorno sobre investimento em projetos estratégicos'
  },
  {
    name: 'Tempo de Processamento',
    value: 3.2,
    target: 2.5,
    trend: 'down',
    description: 'Dias médios para processar transações'
  }
];

const predictiveModels = [
  {
    name: 'Previsão de Receitas',
    accuracy: 89,
    lastUpdate: '2024-01-15',
    status: 'ativo',
    description: 'Modelo que prevê receitas mensais com base em dados históricos'
  },
  {
    name: 'Detecção de Fraudes',
    accuracy: 94,
    lastUpdate: '2024-01-14',
    status: 'ativo',
    description: 'Identifica transações suspeitas e padrões anômalos'
  },
  {
    name: 'Otimização Orçamental',
    accuracy: 82,
    lastUpdate: '2024-01-13',
    status: 'treinando',
    description: 'Sugere alocações orçamentais otimizadas por departamento'
  },
  {
    name: 'Análise de Risco',
    accuracy: 91,
    lastUpdate: '2024-01-12',
    status: 'ativo',
    description: 'Avalia riscos financeiros e operacionais em tempo real'
  }
];

export const Analytics: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl font-bold text-light-text dark:text-dark-text font-editorial mb-2">
            Analytics & Inteligência Artificial
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">
            Insights inteligentes e análises preditivas para decisões estratégicas
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <select 
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-4 py-2 text-sm text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
          >
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
            <option value="90d">Últimos 90 dias</option>
            <option value="1y">Último ano</option>
          </select>
        </div>
      </motion.div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-gradient-to-br from-lime-accent/5 to-lime-accent/10 border border-lime-accent/20 rounded-xl p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-lime-accent/20 rounded-full">
            <Brain className="w-6 h-6 text-lime-accent" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial">
              Insights de IA
            </h2>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Análises automáticas e recomendações inteligentes
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {aiInsights.map((insight, index) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
              className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 hover:border-lime-accent/30 transition-all"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-2 rounded-full bg-light-glass dark:bg-dark-glass ${insight.color}`}>
                  <insight.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-light-text dark:text-dark-text">
                      {insight.title}
                    </h3>
                    <span className="text-xs bg-light-glass dark:bg-dark-glass px-2 py-1 rounded-full text-light-text-secondary dark:text-dark-text-secondary">
                      {insight.confidence}% confiança
                    </span>
                  </div>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-3">
                    {insight.description}
                  </p>
                  <div className="p-3 bg-light-glass dark:bg-dark-glass rounded-lg">
                    <p className="text-sm text-light-text dark:text-dark-text">
                      <strong>Recomendação:</strong> {insight.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* KPIs Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-6">
          Indicadores de Performance (KPIs)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map((kpi, index) => (
            <motion.div
              key={kpi.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
              className="bg-light-glass dark:bg-dark-glass rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-full ${
                  kpi.trend === 'up' ? 'bg-lime-accent/20' : 'bg-red-400/20'
                }`}>
                  {kpi.trend === 'up' ? (
                    <TrendingUp className={`w-4 h-4 ${
                      kpi.trend === 'up' ? 'text-lime-accent' : 'text-red-400'
                    }`} />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-400" />
                  )}
                </div>
                <span className={`text-xs font-medium ${
                  kpi.trend === 'up' ? 'text-lime-accent' : 'text-red-400'
                }`}>
                  {kpi.trend === 'up' ? '↗' : '↘'}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
                {kpi.value}{kpi.name.includes('Tempo') ? 'd' : kpi.name.includes('ROI') ? '%' : ''}
              </h3>
              
              <p className="text-sm font-medium text-light-text dark:text-dark-text mb-2">
                {kpi.name}
              </p>
              
              <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-3">
                {kpi.description}
              </p>

              <div className="flex items-center justify-between text-xs">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">
                  Meta: {kpi.target}{kpi.name.includes('Tempo') ? 'd' : kpi.name.includes('ROI') ? '%' : ''}
                </span>
                <span className={`font-medium ${
                  kpi.value >= kpi.target ? 'text-lime-accent' : 'text-red-400'
                }`}>
                  {kpi.value >= kpi.target ? 'Atingida' : 'Abaixo'}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2 mt-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((kpi.value / kpi.target) * 100, 100)}%` }}
                  transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                  className={`h-2 rounded-full ${
                    kpi.value >= kpi.target ? 'bg-lime-accent' : 'bg-red-400'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Predictive Models */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial">
            Modelos Preditivos
          </h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-lime-accent text-dark-base px-4 py-2 rounded-xl font-medium hover:shadow-glow transition-all"
          >
            <Zap className="w-4 h-4" />
            <span>Treinar Modelos</span>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {predictiveModels.map((model, index) => (
            <motion.div
              key={model.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
              className="bg-light-glass dark:bg-dark-glass rounded-xl p-6 hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial">
                  {model.name}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  model.status === 'ativo' 
                    ? 'bg-lime-accent/20 text-lime-accent'
                    : 'bg-yellow-400/20 text-yellow-400'
                }`}>
                  {model.status.charAt(0).toUpperCase() + model.status.slice(1)}
                </span>
              </div>

              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                {model.description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Precisão</span>
                  <span className="text-sm font-bold text-lime-accent">{model.accuracy}%</span>
                </div>
                
                <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${model.accuracy}%` }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                    className="h-2 bg-lime-accent rounded-full"
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-light-text-secondary dark:text-dark-text-secondary">
                  <span>Última atualização: {new Date(model.lastUpdate).toLocaleDateString('pt-PT')}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-lime-accent hover:text-lime-accent/80 font-medium"
                  >
                    Ver Detalhes
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Advanced Analytics Tools */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-6">
          Ferramentas de Análise Avançada
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-light-glass dark:bg-dark-glass rounded-xl border border-light-border dark:border-dark-border hover:border-lime-accent/30 transition-all cursor-pointer"
          >
            <div className="p-3 bg-blue-400/20 rounded-full w-fit mb-4">
              <BarChart3 className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial mb-2">
              Análise de Tendências
            </h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
              Identifique padrões e tendências nos dados financeiros
            </p>
            <button className="text-lime-accent text-sm font-medium hover:text-lime-accent/80">
              Iniciar Análise →
            </button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-light-glass dark:bg-dark-glass rounded-xl border border-light-border dark:border-dark-border hover:border-lime-accent/30 transition-all cursor-pointer"
          >
            <div className="p-3 bg-purple-400/20 rounded-full w-fit mb-4">
              <PieChart className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial mb-2">
              Segmentação Inteligente
            </h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
              Agrupe e analise dados por diferentes critérios
            </p>
            <button className="text-lime-accent text-sm font-medium hover:text-lime-accent/80">
              Configurar →
            </button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 bg-light-glass dark:bg-dark-glass rounded-xl border border-light-border dark:border-dark-border hover:border-lime-accent/30 transition-all cursor-pointer"
          >
            <div className="p-3 bg-orange-400/20 rounded-full w-fit mb-4">
              <Activity className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial mb-2">
              Monitoramento em Tempo Real
            </h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
              Acompanhe métricas críticas em tempo real
            </p>
            <button className="text-lime-accent text-sm font-medium hover:text-lime-accent/80">
              Ativar →
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};