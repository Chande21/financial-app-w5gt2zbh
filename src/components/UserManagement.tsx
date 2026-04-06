import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Plus, 
  Search, 
  Filter,
  Shield,
  Edit,
  Trash2,
  Eye,
  UserCheck,
  UserX,
  Settings,
  Mail,
  Phone
} from 'lucide-react';

const users = [
  {
    id: 1,
    name: 'Ana Silva',
    email: 'ana.silva@sigefa.gov.mz',
    phone: '+258 84 123 4567',
    role: 'Administrador',
    department: 'Finanças',
    status: 'ativo',
    lastLogin: '2024-01-15 14:30',
    permissions: ['read', 'write', 'delete', 'admin'],
    avatar: 'AS'
  },
  {
    id: 2,
    name: 'Carlos Mendes',
    email: 'carlos.mendes@sigefa.gov.mz',
    phone: '+258 84 234 5678',
    role: 'Gestor Financeiro',
    department: 'Finanças',
    status: 'ativo',
    lastLogin: '2024-01-15 09:15',
    permissions: ['read', 'write'],
    avatar: 'CM'
  },
  {
    id: 3,
    name: 'Maria Costa',
    email: 'maria.costa@sigefa.gov.mz',
    phone: '+258 84 345 6789',
    role: 'Analista',
    department: 'Contratos',
    status: 'ativo',
    lastLogin: '2024-01-14 16:45',
    permissions: ['read', 'write'],
    avatar: 'MC'
  },
  {
    id: 4,
    name: 'João Santos',
    email: 'joao.santos@sigefa.gov.mz',
    phone: '+258 84 456 7890',
    role: 'Consultor',
    department: 'TI',
    status: 'inativo',
    lastLogin: '2024-01-10 11:20',
    permissions: ['read'],
    avatar: 'JS'
  },
  {
    id: 5,
    name: 'Pedro Nunes',
    email: 'pedro.nunes@sigefa.gov.mz',
    phone: '+258 84 567 8901',
    role: 'Auditor',
    department: 'Auditoria',
    status: 'ativo',
    lastLogin: '2024-01-15 08:30',
    permissions: ['read', 'audit'],
    avatar: 'PN'
  }
];

const roles = [
  {
    name: 'Administrador',
    description: 'Acesso completo ao sistema',
    permissions: ['read', 'write', 'delete', 'admin', 'audit'],
    color: 'bg-red-400/20 text-red-400'
  },
  {
    name: 'Gestor Financeiro',
    description: 'Gestão de transações e orçamentos',
    permissions: ['read', 'write', 'financial'],
    color: 'bg-lime-accent/20 text-lime-accent'
  },
  {
    name: 'Analista',
    description: 'Análise e relatórios',
    permissions: ['read', 'write', 'reports'],
    color: 'bg-blue-400/20 text-blue-400'
  },
  {
    name: 'Auditor',
    description: 'Auditoria e conformidade',
    permissions: ['read', 'audit'],
    color: 'bg-purple-400/20 text-purple-400'
  },
  {
    name: 'Consultor',
    description: 'Acesso limitado para consulta',
    permissions: ['read'],
    color: 'bg-yellow-400/20 text-yellow-400'
  }
];

export const UserManagement: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewUser, setShowNewUser] = useState(false);

  const filteredUsers = users.filter(user => {
    const matchesFilter = selectedFilter === 'todos' || user.status === selectedFilter;
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.department.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const activeUsers = users.filter(u => u.status === 'ativo').length;
  const totalUsers = users.length;
  const adminUsers = users.filter(u => u.role === 'Administrador').length;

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
            Gestão de Utilizadores
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">
            Controle de acesso, permissões e gestão de utilizadores do sistema
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowNewUser(true)}
          className="flex items-center space-x-2 bg-lime-accent text-dark-base px-6 py-3 rounded-xl font-medium hover:shadow-glow transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Utilizador</span>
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
              <Users className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            {totalUsers}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Total de Utilizadores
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
              <UserCheck className="w-6 h-6 text-lime-accent" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            {activeUsers}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Utilizadores Ativos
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
              <Shield className="w-6 h-6 text-red-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            {adminUsers}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Administradores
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
              <Settings className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-1">
            {roles.length}
          </h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Perfis de Acesso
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
                placeholder="Pesquisar utilizadores..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl pl-10 pr-4 py-2 text-sm text-light-text dark:text-dark-text placeholder-light-text-secondary dark:placeholder-dark-text-secondary focus:outline-none focus:border-lime-accent/50 transition-colors duration-300 w-64"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-2">
              {['todos', 'ativo', 'inativo'].map((filter) => (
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

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl overflow-hidden transition-colors duration-300"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-light-glass dark:bg-dark-glass">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Utilizador</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Contacto</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Perfil</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Departamento</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Status</th>
                <th className="text-left p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Último Acesso</th>
                <th className="text-center p-4 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, index) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                  className="border-t border-light-border dark:border-dark-border hover:bg-light-glass dark:hover:bg-dark-glass transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-lime-accent rounded-full flex items-center justify-center">
                        <span className="text-dark-base font-bold text-sm">{user.avatar}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-light-text dark:text-dark-text">
                          {user.name}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-3 h-3 text-light-text-secondary dark:text-dark-text-secondary" />
                        <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                          {user.email}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-3 h-3 text-light-text-secondary dark:text-dark-text-secondary" />
                        <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                          {user.phone}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      roles.find(r => r.name === user.role)?.color || 'bg-gray-400/20 text-gray-400'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-light-text dark:text-dark-text">
                    {user.department}
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'ativo'
                        ? 'bg-lime-accent/20 text-lime-accent'
                        : 'bg-red-400/20 text-red-400'
                    }`}>
                      {user.status === 'ativo' ? (
                        <UserCheck className="w-3 h-3 mr-1" />
                      ) : (
                        <UserX className="w-3 h-3 mr-1" />
                      )}
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {user.lastLogin}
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

      {/* Roles and Permissions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300"
      >
        <h2 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-6">
          Perfis de Acesso e Permissões
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role, index) => (
            <motion.div
              key={role.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
              className="bg-light-glass dark:bg-dark-glass rounded-xl p-6 hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text font-editorial">
                  {role.name}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${role.color}`}>
                  {users.filter(u => u.role === role.name).length} usuários
                </span>
              </div>

              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                {role.description}
              </p>

              <div className="space-y-2">
                <p className="text-xs font-medium text-light-text dark:text-dark-text mb-2">Permissões:</p>
                <div className="flex flex-wrap gap-1">
                  {role.permissions.map((permission) => (
                    <span
                      key={permission}
                      className="px-2 py-1 bg-light-border dark:bg-dark-border rounded text-xs text-light-text dark:text-dark-text"
                    >
                      {permission}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* New User Modal */}
      {showNewUser && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowNewUser(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-light-text dark:text-dark-text font-editorial mb-4">
              Novo Utilizador
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
                  placeholder="Nome do utilizador..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
                  placeholder="email@sigefa.gov.mz"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                  Perfil de Acesso
                </label>
                <select className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50">
                  {roles.map((role) => (
                    <option key={role.name} value={role.name}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNewUser(false)}
                  className="flex-1 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border px-4 py-2 rounded-xl text-light-text dark:text-dark-text hover:bg-light-border/20 dark:hover:bg-dark-border/20 transition-colors"
                >
                  Cancelar
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 bg-lime-accent text-dark-base px-4 py-2 rounded-xl font-medium hover:shadow-glow transition-all"
                >
                  Criar Utilizador
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};