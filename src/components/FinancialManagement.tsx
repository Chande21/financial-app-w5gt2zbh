import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Filter, 
  Download, 
  Upload,
  TrendingUp,
  TrendingDown,
  Calendar,
  Search,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';

const transactions = [
  {
    id: 1,
    date: '2024-01-15',
    description: 'Pagamento de Salários - Janeiro 2024',
    category: 'Recursos Humanos',
    type: 'despesa',
    amount: 450000,
    status: 'concluído',
    reference: 'SAL-2024-001',
    department: 'Administração'
  },
  {
    id: 2,
    date: '2024-01-14',
    description: 'Receita de Taxas Municipais',
    category: 'Receitas Próprias',
    type: 'receita',
    amount: 125000,
    status: 'concluído',
    reference: 'REC-2024-045',
    department: 'Finanças'
  },
  {
    id: 3,
    date: '2024-01-13',
    description: 'Aquisição de Material de Escritório',
    category: 'Despesas Operacionais',
    type: 'despesa',
    amount: 25000,
    status: 'pendente',
    reference: 'MAT-2024-012',
    department: 'Logística'
  },
  {
    id: 4,
    date: '2024-01-12',
    description: 'Transferência do Orçamento do Estado',
    category: 'Transferências',
    type: 'receita',
    amount: 200000,
    status: 'concluído',
    reference: 'TRF-2024-003',
    department: 'Finanças'
  },
  {
    id: 5,
    date: '2024-01-11',
    description: 'Pagamento de Fornecedores',
    category: 'Despesas Operacionais',
    type: 'despesa',
    amount: 75000,
    status: 'concluído',
    reference: 'FOR-2024-028',
    department: 'Compras'
  }
];

export const FinancialManagement: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewTransaction, setShowNewTransaction] = useState(false);

  const filteredTransactions = transactions.filter(transaction => {
    const matchesFilter = selectedFilter === 'todos' || transaction.type === selectedFilter;
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.reference.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalReceitas = transactions
    .filter(t => t.type === 'receita' && t.status === 'concluído')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalDespesas = transactions
    .filter(t => t.type === 'despesa' && t.status === 'concluído')
    .reduce((sum, t) => sum + t.amount, 0);

  const saldoAtual = totalReceitas - totalDespesas;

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
            Gestão Financeira
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">
            Controle completo das receitas, despesas e fluxo de caixa
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowNewTransaction(true)}
          className="flex items-center space-x-2 bg-lime-accent text-dark-base px-6 py-3 rounded-xl font-medium hover:shadow-glow transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Nova Transação</span>
        </motion.button>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gradient-to-br from-lime-accent/10 to-lime-accent/5 border border-lime-accent/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-lime-accent/20 rounded-full">
              <TrendingUp className="w-6 h-6 text-lime-accent" />
            </div>
            <span className="text-sm text-lime-accent font-medium">+12.5%</span>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            MT {totalReceitas.toLocaleString()}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Total de Receitas
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-br from-red-400/10 to-red-400/5 border border-red-400/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-400/20 rounded-full">
              <TrendingDown className="w-6 h-6 text-red-400" />
            </div>
            <span className="text-sm text-red-400 font-medium">-3.2%</span>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            MT {totalDespesas.toLocaleString()}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Total de Despesas
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gradient-to-br from-blue-400/10 to-blue-400/5 border border-blue-400/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-400/20 rounded-full">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <span className="text-sm text-blue-400 font-medium">+8.7%</span>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            MT {saldoAtual.toLocaleString()}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Saldo Atual
          </p>
        </motion.div>
      </div>

      {/* Filters and Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
              <input
                type="text"
                placeholder="Pesquisar transações..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl pl-10 pr-4 py-2 text-sm text-light-text dark:text-dark-text placeholder-light-text-secondary dark:placeholder-dark-text-secondary focus:outline-none focus:border-lime-accent/50 transition-colors duration-300 w-64"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-2">
              {['todos', 'receita', 'despesa'].map((filter) => (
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

          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border px-4 py-2 rounded-xl hover:bg-lime-accent/10 transition-colors duration-300"
            >
              <Upload className="w-4 h-4" />
              <span className="text-sm">Importar</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border px-4 py-2 rounded-xl hover:bg-lime-accent/10 transition-colors duration-300"
            >
              <Download className="w-4 h-4" />
              <span className="text-sm">Exportar</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Transactions Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl overflow-hidden transition-colors duration-300"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-light-glass dark:bg-dark-glass">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Data</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Descrição</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Categoria</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Tipo</th>
                <th className="text-right p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Valor</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Status</th>
                <th className="text-center p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction, index) => (
                <motion.tr
                  key={transaction.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                  className="border-t border-light-border dark:border-dark-border hover:bg-light-glass dark:hover:bg-dark-glass transition-colors"
                >
                  <td className="p-4 text-sm text-light-text dark:text-dark-text">
                    {new Date(transaction.date).toLocaleDateString('pt-PT')}
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="text-sm font-medium text-light-text dark:text-dark-text">
                        {transaction.description}
                      </p>
                      <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                        {transaction.reference} • {transaction.department}
                      </p>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-light-text dark:text-dark-text">
                    {transaction.category}
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      transaction.type === 'receita'
                        ? 'bg-lime-accent/20 text-lime-accent'
                        : 'bg-red-400/20 text-red-400'
                    }`}>
                      {transaction.type === 'receita' ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <span className={`font-bold ${
                      transaction.type === 'receita' ? 'text-lime-accent' : 'text-light-text dark:text-dark-text'
                    }`}>
                      {transaction.type === 'receita' ? '+' : '-'}MT {transaction.amount.toLocaleString()}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      transaction.status === 'concluído'
                        ? 'bg-lime-accent/20 text-lime-accent'
                        : 'bg-yellow-400/20 text-yellow-400'
                    }`}>
                      {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-light-text-secondary dark:text-dark-text-secondary hover:text-lime-accent transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-light-text-secondary dark:text-dark-text-secondary hover:text-blue-400 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 text-light-text-secondary dark:text-dark-text-secondary hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* New Transaction Modal */}
      {showNewTransaction && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowNewTransaction(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">
              Nova Transação
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                  Tipo
                </label>
                <select className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50">
                  <option>Receita</option>
                  <option>Despesa</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                  Descrição
                </label>
                <input
                  type="text"
                  className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
                  placeholder="Descrição da transação..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                  Valor (MT)
                </label>
                <input
                  type="number"
                  className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
                  placeholder="0.00"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNewTransaction(false)}
                  className="flex-1 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border px-4 py-2 rounded-xl text-light-text dark:text-dark-text hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
                >
                  Cancelar
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 bg-lime-accent text-dark-base px-4 py-2 rounded-xl font-medium hover:shadow-glow transition-all"
                >
                  Criar Transação
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};