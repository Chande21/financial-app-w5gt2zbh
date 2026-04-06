import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  CheckCircle,
  PieChart,
  Calendar,
  Plus
} from 'lucide-react';

const budgetCategories = [
  {
    id: 1,
    name: 'Recursos Humanos',
    allocated: 500000,
    spent: 450000,
    remaining: 50000,
    percentage: 90,
    status: 'warning',
    color: 'bg-yellow-400'
  },
  {
    id: 2,
    name: 'Infraestrutura',
    allocated: 300000,
    spent: 180000,
    remaining: 120000,
    percentage: 60,
    status: 'good',
    color: 'bg-lime-accent'
  },
  {
    id: 3,
    name: 'Operações',
    allocated: 200000,
    spent: 195000,
    remaining: 5000,
    percentage: 97.5,
    status: 'critical',
    color: 'bg-red-400'
  },
  {
    id: 4,
    name: 'Marketing',
    allocated: 100000,
    spent: 65000,
    remaining: 35000,
    percentage: 65,
    status: 'good',
    color: 'bg-blue-400'
  },
  {
    id: 5,
    name: 'Tecnologia',
    allocated: 150000,
    spent: 85000,
    remaining: 65000,
    percentage: 56.7,
    status: 'good',
    color: 'bg-purple-400'
  }
];

const monthlyBudget = [
  { month: 'Jan', planned: 120000, actual: 115000 },
  { month: 'Fev', planned: 125000, actual: 128000 },
  { month: 'Mar', planned: 130000, actual: 125000 },
  { month: 'Abr', planned: 135000, actual: 140000 },
  { month: 'Mai', planned: 140000, actual: 135000 },
  { month: 'Jun', planned: 145000, actual: 150000 }
];

export const BudgetPlanning: React.FC = () => {
  const totalAllocated = budgetCategories.reduce((sum, cat) => sum + cat.allocated, 0);
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
  const totalRemaining = totalAllocated - totalSpent;
  const overallPercentage = (totalSpent / totalAllocated) * 100;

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
            Planeamento Orçamental
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">
            Gestão e controle do orçamento por categorias e períodos
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-lime-accent text-dark-base px-6 py-3 rounded-xl font-medium hover:shadow-glow transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Orçamento</span>
        </motion.button>
      </motion.div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gradient-to-br from-blue-400/10 to-blue-400/5 border border-blue-400/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-400/20 rounded-full">
              <Target className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            MT {totalAllocated.toLocaleString()}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Orçamento Total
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
            <span className="text-sm text-red-400 font-medium">{overallPercentage.toFixed(1)}%</span>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            MT {totalSpent.toLocaleString()}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Total Gasto
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gradient-to-br from-lime-accent/10 to-lime-accent/5 border border-lime-accent/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-lime-accent/20 rounded-full">
              <TrendingUp className="w-6 h-6 text-lime-accent" />
            </div>
            <span className="text-sm text-lime-accent font-medium">{((totalRemaining / totalAllocated) * 100).toFixed(1)}%</span>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            MT {totalRemaining.toLocaleString()}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Disponível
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
              <Calendar className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            6
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Meses Restantes
          </p>
        </motion.div>
      </div>

      {/* Budget Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial">
            Orçamento por Categoria
          </h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-lime-accent rounded-full"></div>
              <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Bom</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Atenção</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Crítico</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {budgetCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
              className="bg-light-glass dark:bg-dark-glass rounded-xl p-6 hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-4 h-4 ${category.color} rounded-full`}></div>
                  <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial">
                    {category.name}
                  </h3>
                  {category.status === 'critical' && (
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                  )}
                  {category.status === 'warning' && (
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  )}
                  {category.status === 'good' && (
                    <CheckCircle className="w-5 h-5 text-lime-accent" />
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {category.percentage.toFixed(1)}% utilizado
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-1">Alocado</p>
                  <p className="text-lg font-bold text-light-text dark:text-dark-text">
                    MT {category.allocated.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-1">Gasto</p>
                  <p className="text-lg font-bold text-red-400">
                    MT {category.spent.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-1">Restante</p>
                  <p className="text-lg font-bold text-lime-accent">
                    MT {category.remaining.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${category.percentage}%` }}
                  transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                  className={`h-3 rounded-full ${
                    category.status === 'critical' ? 'bg-red-400' :
                    category.status === 'warning' ? 'bg-yellow-400' : 'bg-lime-accent'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Monthly Budget Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-6">
          Comparação Mensal: Planeado vs Real
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {monthlyBudget.map((month, index) => (
            <motion.div
              key={month.month}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
              className="bg-light-glass dark:bg-dark-glass rounded-xl p-4 text-center"
            >
              <h3 className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-3">
                {month.month}
              </h3>
              
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">Planeado</p>
                  <p className="text-sm font-bold text-blue-400">
                    {(month.planned / 1000).toFixed(0)}k
                  </p>
                </div>
                
                <div>
                  <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">Real</p>
                  <p className={`text-sm font-bold ${
                    month.actual > month.planned ? 'text-red-400' : 'text-lime-accent'
                  }`}>
                    {(month.actual / 1000).toFixed(0)}k
                  </p>
                </div>
              </div>
              
              {/* Mini bar chart */}
              <div className="mt-3 space-y-1">
                <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
                  <div 
                    className="h-2 bg-blue-400 rounded-full"
                    style={{ width: `${(month.planned / 150000) * 100}%` }}
                  />
                </div>
                <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      month.actual > month.planned ? 'bg-red-400' : 'bg-lime-accent'
                    }`}
                    style={{ width: `${(month.actual / 150000) * 100}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};