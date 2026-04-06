import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Download,
  Users,
  DollarSign
} from 'lucide-react';

const contracts = [
  {
    id: 1,
    title: 'Fornecimento de Material de Escritório',
    contractor: 'Papelaria Central Lda.',
    value: 125000,
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    status: 'ativo',
    category: 'Fornecimento',
    progress: 45,
    nextPayment: '2024-02-15',
    manager: 'Ana Silva'
  },
  {
    id: 2,
    title: 'Serviços de Limpeza e Manutenção',
    contractor: 'CleanTech Services',
    value: 280000,
    startDate: '2024-01-15',
    endDate: '2024-07-15',
    status: 'ativo',
    category: 'Serviços',
    progress: 65,
    nextPayment: '2024-02-01',
    manager: 'Carlos Mendes'
  },
  {
    id: 3,
    title: 'Consultoria em Sistemas de Informação',
    contractor: 'TechConsult Moçambique',
    value: 450000,
    startDate: '2023-10-01',
    endDate: '2024-03-31',
    status: 'expirando',
    category: 'Consultoria',
    progress: 85,
    nextPayment: '2024-02-10',
    manager: 'João Santos'
  },
  {
    id: 4,
    title: 'Obras de Reabilitação do Edifício',
    contractor: 'Construções Maputo Lda.',
    value: 850000,
    startDate: '2024-02-01',
    endDate: '2024-08-31',
    status: 'pendente',
    category: 'Obras',
    progress: 0,
    nextPayment: '2024-02-20',
    manager: 'Maria Costa'
  },
  {
    id: 5,
    title: 'Fornecimento de Equipamentos Informáticos',
    contractor: 'InfoTech Solutions',
    value: 320000,
    startDate: '2023-11-01',
    endDate: '2024-01-31',
    status: 'concluído',
    category: 'Equipamentos',
    progress: 100,
    nextPayment: null,
    manager: 'Pedro Nunes'
  }
];

const statusColors = {
  ativo: 'bg-lime-accent/20 text-lime-accent',
  pendente: 'bg-yellow-400/20 text-yellow-400',
  expirando: 'bg-red-400/20 text-red-400',
  concluído: 'bg-blue-400/20 text-blue-400'
};

const statusIcons = {
  ativo: CheckCircle,
  pendente: Clock,
  expirando: AlertTriangle,
  concluído: CheckCircle
};

export const ContractManagement: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContracts = contracts.filter(contract => {
    const matchesFilter = selectedFilter === 'todos' || contract.status === selectedFilter;
    const matchesSearch = contract.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.contractor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalValue = contracts.reduce((sum, contract) => sum + contract.value, 0);
  const activeContracts = contracts.filter(c => c.status === 'ativo').length;
  const expiringContracts = contracts.filter(c => c.status === 'expirando').length;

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
            Gestão de Contratos
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">
            Controle completo do ciclo de vida dos contratos e fornecedores
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-lime-accent text-dark-base px-6 py-3 rounded-xl font-medium hover:shadow-glow transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Contrato</span>
        </motion.button>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gradient-to-br from-blue-400/10 to-blue-400/5 border border-blue-400/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-400/20 rounded-full">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            {contracts.length}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Total de Contratos
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-br from-lime-accent/10 to-lime-accent/5 border border-lime-accent/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-lime-accent/20 rounded-full">
              <CheckCircle className="w-6 h-6 text-lime-accent" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            {activeContracts}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Contratos Ativos
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gradient-to-br from-red-400/10 to-red-400/5 border border-red-400/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-400/20 rounded-full">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            {expiringContracts}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            A Expirar
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gradient-to-br from-purple-400/10 to-purple-400/5 border border-purple-400/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-400/20 rounded-full">
              <DollarSign className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            MT {(totalValue / 1000000).toFixed(1)}M
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Valor Total
          </p>
        </motion.div>
      </div>

      {/* Filters and Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
              <input
                type="text"
                placeholder="Pesquisar contratos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl pl-10 pr-4 py-2 text-sm text-light-text dark:text-dark-text placeholder-light-text-secondary dark:placeholder-dark-text-secondary focus:outline-none focus:border-lime-accent/50 transition-colors duration-300 w-64"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-2">
              {['todos', 'ativo', 'pendente', 'expirando', 'concluído'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedFilter === filter
                      ? 'bg-lime-accent text-dark-base'
                      : 'bg-light-glass dark:bg-dark-glass text-light-text dark:text-dark-text hover:bg-lime-accent/10'
                  }`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Contracts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredContracts.map((contract, index) => {
          const StatusIcon = statusIcons[contract.status as keyof typeof statusIcons];
          
          return (
            <motion.div
              key={contract.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 hover:border-lime-accent/30 transition-all hover:shadow-glow duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial mb-2">
                    {contract.title}
                  </h3>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-1">
                    {contract.contractor}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
                    <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      {contract.manager}
                    </span>
                  </div>
                </div>
                <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${statusColors[contract.status as keyof typeof statusColors]}`}>
                  <StatusIcon className="w-3 h-3" />
                  <span>{contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}</span>
                </div>
              </div>

              {/* Contract Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-1">Valor</p>
                  <p className="text-lg font-bold text-lime-accent">
                    MT {contract.value.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-1">Categoria</p>
                  <p className="text-sm text-light-text dark:text-dark-text font-medium">
                    {contract.category}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-1">Início</p>
                  <p className="text-sm text-light-text dark:text-dark-text">
                    {new Date(contract.startDate).toLocaleDateString('pt-PT')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mb-1">Fim</p>
                  <p className="text-sm text-light-text dark:text-dark-text">
                    {new Date(contract.endDate).toLocaleDateString('pt-PT')}
                  </p>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Progresso</span>
                  <span className="text-sm font-medium text-light-text dark:text-dark-text">{contract.progress}%</span>
                </div>
                <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${contract.progress}%` }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                    className="h-2 bg-lime-accent rounded-full"
                  />
                </div>
              </div>

              {/* Next Payment */}
              {contract.nextPayment && (
                <div className="mb-4 p-3 bg-light-glass dark:bg-dark-glass rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-lime-accent" />
                    <span className="text-sm text-light-text dark:text-dark-text">
                      Próximo pagamento: {new Date(contract.nextPayment).toLocaleDateString('pt-PT')}
                    </span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-light-border dark:border-dark-border">
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 text-light-text-secondary dark:text-dark-text-secondary hover:text-lime-accent transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 text-light-text-secondary dark:text-dark-text-secondary hover:text-blue-400 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 text-light-text-secondary dark:text-dark-text-secondary hover:text-purple-400 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </motion.button>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-lime-accent hover:text-lime-accent/80 text-sm font-medium"
                >
                  Ver Detalhes
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};