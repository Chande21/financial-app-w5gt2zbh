import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  Eye,
  Share,
  Clock
} from 'lucide-react';

const reportTypes = [
  {
    id: 'financial',
    name: 'Relatório Financeiro',
    description: 'Resumo completo das receitas, despesas e saldo',
    icon: BarChart3,
    color: 'bg-lime-accent/20 text-lime-accent',
    lastGenerated: '2024-01-15'
  },
  {
    id: 'budget',
    name: 'Relatório Orçamental',
    description: 'Análise do cumprimento orçamental por categoria',
    icon: PieChart,
    color: 'bg-blue-400/20 text-blue-400',
    lastGenerated: '2024-01-14'
  },
  {
    id: 'contracts',
    name: 'Relatório de Contratos',
    description: 'Estado dos contratos e fornecedores',
    icon: FileText,
    color: 'bg-purple-400/20 text-purple-400',
    lastGenerated: '2024-01-13'
  },
  {
    id: 'performance',
    name: 'Relatório de Performance',
    description: 'Indicadores de desempenho e KPIs',
    icon: TrendingUp,
    color: 'bg-orange-400/20 text-orange-400',
    lastGenerated: '2024-01-12'
  }
];

const recentReports = [
  {
    id: 1,
    name: 'Relatório Financeiro - Janeiro 2024',
    type: 'Financeiro',
    generatedDate: '2024-01-15',
    generatedBy: 'Ana Silva',
    status: 'concluído',
    size: '2.4 MB',
    downloads: 12
  },
  {
    id: 2,
    name: 'Análise Orçamental - Q4 2023',
    type: 'Orçamental',
    generatedDate: '2024-01-10',
    generatedBy: 'Carlos Mendes',
    status: 'concluído',
    size: '1.8 MB',
    downloads: 8
  },
  {
    id: 3,
    name: 'Contratos Ativos - Janeiro 2024',
    type: 'Contratos',
    generatedDate: '2024-01-08',
    generatedBy: 'Maria Costa',
    status: 'processando',
    size: '3.1 MB',
    downloads: 0
  },
  {
    id: 4,
    name: 'KPIs Departamentais - Dezembro 2023',
    type: 'Performance',
    generatedDate: '2024-01-05',
    generatedBy: 'João Santos',
    status: 'concluído',
    size: '1.2 MB',
    downloads: 15
  }
];

export const Reports: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('mensal');
  const [selectedType, setSelectedType] = useState('todos');

  const filteredReports = recentReports.filter(report => {
    if (selectedType === 'todos') return true;
    return report.type.toLowerCase() === selectedType;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-light-text dark:text-dark-text font-editorial mb-2">
          Relatórios e Análises
        </h1>
        <p className="text-light-text-secondary dark:text-dark-text-secondary">
          Gere relatórios detalhados e análises para tomada de decisão
        </p>
      </motion.div>

      {/* Quick Report Generation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportTypes.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 hover:border-lime-accent/30 transition-all hover:shadow-glow duration-300 cursor-pointer"
          >
            <div className={`p-3 rounded-full ${report.color} mb-4 w-fit`}>
              <report.icon className="w-6 h-6" />
            </div>
            
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial mb-2">
              {report.name}
            </h3>
            
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
              {report.description}
            </p>
            
            <div className="flex items-center justify-between text-xs text-light-text-secondary dark:text-dark-text-secondary mb-4">
              <span>Último: {new Date(report.lastGenerated).toLocaleDateString('pt-PT')}</span>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-lime-accent text-dark-base py-2 rounded-lg font-medium hover:shadow-glow transition-all"
            >
              Gerar Relatório
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
              <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Período:</span>
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-lg px-3 py-1 text-sm text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
              >
                <option value="diario">Diário</option>
                <option value="semanal">Semanal</option>
                <option value="mensal">Mensal</option>
                <option value="trimestral">Trimestral</option>
                <option value="anual">Anual</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
              <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Tipo:</span>
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-lg px-3 py-1 text-sm text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
              >
                <option value="todos">Todos</option>
                <option value="financeiro">Financeiro</option>
                <option value="orçamental">Orçamental</option>
                <option value="contratos">Contratos</option>
                <option value="performance">Performance</option>
              </select>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-lime-accent text-dark-base px-4 py-2 rounded-xl font-medium hover:shadow-glow transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Exportar Todos</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Recent Reports */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl transition-colors duration-300"
      >
        <div className="p-6 border-b border-light-border dark:border-dark-border">
          <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial">
            Relatórios Recentes
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-light-glass dark:bg-dark-glass">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Nome</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Tipo</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Gerado em</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Por</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Status</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Tamanho</th>
                <th className="text-center p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Downloads</th>
                <th className="text-center p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report, index) => (
                <motion.tr
                  key={report.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                  className="border-t border-light-border dark:border-dark-border hover:bg-light-glass dark:hover:bg-dark-glass transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-light-glass dark:bg-dark-glass rounded-lg">
                        <FileText className="w-4 h-4 text-light-text dark:text-dark-text" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-light-text dark:text-dark-text">
                          {report.name}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-400/20 text-blue-400">
                      {report.type}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-light-text dark:text-dark-text">
                    {new Date(report.generatedDate).toLocaleDateString('pt-PT')}
                  </td>
                  <td className="p-4 text-sm text-light-text dark:text-dark-text">
                    {report.generatedBy}
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      report.status === 'concluído' 
                        ? 'bg-lime-accent/20 text-lime-accent' 
                        : 'bg-yellow-400/20 text-yellow-400'
                    }`}>
                      {report.status === 'processando' && <Clock className="w-3 h-3 mr-1" />}
                      {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {report.size}
                  </td>
                  <td className="p-4 text-center text-sm text-light-text dark:text-dark-text">
                    {report.downloads}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-light-text-secondary dark:text-dark-text-secondary hover:text-lime-accent transition-colors"
                        disabled={report.status === 'processando'}
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-light-text-secondary dark:text-dark-text-secondary hover:text-blue-400 transition-colors"
                        disabled={report.status === 'processando'}
                      >
                        <Download className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-light-text-secondary dark:text-dark-text-secondary hover:text-purple-400 transition-colors"
                        disabled={report.status === 'processando'}
                      >
                        <Share className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Report Templates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">
          Modelos de Relatório Personalizados
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 bg-light-glass dark:bg-dark-glass rounded-xl border border-light-border dark:border-dark-border hover:border-lime-accent/30 transition-all cursor-pointer"
          >
            <h3 className="font-medium text-light-text dark:text-dark-text mb-2">Relatório Executivo</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-3">
              Resumo executivo com KPIs principais
            </p>
            <button className="text-lime-accent text-sm font-medium hover:text-lime-accent/80">
              Usar Modelo
            </button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 bg-light-glass dark:bg-dark-glass rounded-xl border border-light-border dark:border-dark-border hover:border-lime-accent/30 transition-all cursor-pointer"
          >
            <h3 className="font-medium text-light-text dark:text-dark-text mb-2">Análise Detalhada</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-3">
              Relatório completo com gráficos e tabelas
            </p>
            <button className="text-lime-accent text-sm font-medium hover:text-lime-accent/80">
              Usar Modelo
            </button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-4 bg-light-glass dark:bg-dark-glass rounded-xl border border-light-border dark:border-dark-border hover:border-lime-accent/30 transition-all cursor-pointer"
          >
            <h3 className="font-medium text-light-text dark:text-dark-text mb-2">Prestação de Contas</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-3">
              Formato oficial para prestação de contas
            </p>
            <button className="text-lime-accent text-sm font-medium hover:text-lime-accent/80">
              Usar Modelo
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};