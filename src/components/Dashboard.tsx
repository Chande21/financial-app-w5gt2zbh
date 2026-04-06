import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Target,
  Activity
} from 'lucide-react';

const stats = [
  {
    title: 'Receitas Totais',
    value: 'MT 2,847,320.00',
    change: '+12.5%',
    trend: 'up',
    icon: TrendingUp,
    color: 'text-lime-accent'
  },
  {
    title: 'Despesas Totais',
    value: 'MT 1,923,450.00',
    change: '-3.2%',
    trend: 'down',
    icon: TrendingDown,
    color: 'text-red-400'
  },
  {
    title: 'Saldo Disponível',
    value: 'MT 923,870.00',
    change: '+8.7%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-blue-400'
  },
  {
    title: 'Utilizadores Ativos',
    value: '247',
    change: '+15.3%',
    trend: 'up',
    icon: Users,
    color: 'text-purple-400'
  }
];

const recentTransactions = [
  {
    id: 1,
    description: 'Pagamento de Salários - Janeiro',
    amount: -450000,
    date: '2024-01-15',
    category: 'Recursos Humanos',
    status: 'completed'
  },
  {
    id: 2,
    description: 'Receita de Taxas Municipais',
    amount: 125000,
    date: '2024-01-14',
    category: 'Receitas',
    status: 'completed'
  },
  {
    id: 3,
    description: 'Aquisição de Material de Escritório',
    amount: -25000,
    date: '2024-01-13',
    category: 'Despesas Operacionais',
    status: 'pending'
  },
  {
    id: 4,
    description: 'Transferência Orçamental',
    amount: 200000,
    date: '2024-01-12',
    category: 'Transferências',
    status: 'completed'
  }
];

const alerts = [
  {
    id: 1,
    type: 'warning',
    message: 'Orçamento de Marketing excedeu 85% do limite mensal',
    time: '2 horas atrás'
  },
  {
    id: 2,
    type: 'info',
    message: 'Relatório mensal gerado automaticamente',
    time: '4 horas atrás'
  },
  {
    id: 3,
    type: 'success',
    message: 'Backup de dados concluído com sucesso',
    time: '6 horas atrás'
  }
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-light-text dark:text-dark-text font-editorial mb-2">
          Dashboard SIGEFA
        </h1>
        <p className="text-light-text-secondary dark:text-dark-text-secondary">
          Visão geral do sistema de gestão financeira integrada
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 hover:border-lime-accent/30 transition-all hover:shadow-glow duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-full bg-light-glass dark:bg-dark-glass ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center space-x-1 text-sm ${
                stat.trend === 'up' ? 'text-lime-accent' : 'text-red-400'
              }`}>
                {stat.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>{stat.change}</span>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
                {stat.value}
              </h3>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                {stat.title}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="lg:col-span-2 bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial">
              Transações Recentes
            </h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-lime-accent hover:text-lime-accent/80 text-sm font-medium"
            >
              Ver todas
            </motion.button>
          </div>
          
          <div className="space-y-4">
            {recentTransactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-lg hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${
                    transaction.amount > 0 ? 'bg-lime-accent/20' : 'bg-red-400/20'
                  }`}>
                    {transaction.amount > 0 ? (
                      <TrendingUp className={`w-4 h-4 text-lime-accent`} />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-light-text dark:text-dark-text">
                      {transaction.description}
                    </p>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      {transaction.category} • {new Date(transaction.date).toLocaleDateString('pt-PT')}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    transaction.amount > 0 ? 'text-lime-accent' : 'text-light-text dark:text-dark-text'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}MT {Math.abs(transaction.amount).toLocaleString()}
                  </p>
                  <div className="flex items-center space-x-1">
                    {transaction.status === 'completed' ? (
                      <CheckCircle className="w-3 h-3 text-lime-accent" />
                    ) : (
                      <Clock className="w-3 h-3 text-yellow-400" />
                    )}
                    <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary capitalize">
                      {transaction.status === 'completed' ? 'Concluído' : 'Pendente'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Alerts & Notifications */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="space-y-6"
        >
          {/* Alerts */}
          <div className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300">
            <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">
              Alertas do Sistema
            </h2>
            <div className="space-y-3">
              {alerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                  className="flex items-start space-x-3 p-3 bg-light-glass dark:bg-dark-glass rounded-lg"
                >
                  <div className={`p-1 rounded-full ${
                    alert.type === 'warning' ? 'bg-yellow-400/20' :
                    alert.type === 'success' ? 'bg-lime-accent/20' : 'bg-blue-400/20'
                  }`}>
                    {alert.type === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                    ) : alert.type === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-lime-accent" />
                    ) : (
                      <Activity className="w-4 h-4 text-blue-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-light-text dark:text-dark-text">
                      {alert.message}
                    </p>
                    <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">
                      {alert.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300">
            <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">
              Ações Rápidas
            </h2>
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center space-x-3 p-3 bg-lime-accent/10 border border-lime-accent/20 rounded-lg hover:bg-lime-accent/20 transition-colors"
              >
                <Target className="w-5 h-5 text-lime-accent" />
                <span className="text-lime-accent font-medium">Nova Transação</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center space-x-3 p-3 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-lg hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
              >
                <FileText className="w-5 h-5 text-light-text dark:text-dark-text" />
                <span className="text-light-text dark:text-dark-text font-medium">Gerar Relatório</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center space-x-3 p-3 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-lg hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
              >
                <Users className="w-5 h-5 text-light-text dark:text-dark-text" />
                <span className="text-light-text dark:text-dark-text font-medium">Gerir Utilizadores</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};