import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Shield, 
  Database, 
  Bell,
  Globe,
  Palette,
  Download,
  Upload,
  Key,
  Users,
  FileText,
  Zap,
  Save,
  RefreshCw
} from 'lucide-react';

const settingsCategories = [
  {
    id: 'general',
    name: 'Geral',
    icon: SettingsIcon,
    color: 'text-blue-400'
  },
  {
    id: 'security',
    name: 'Segurança',
    icon: Shield,
    color: 'text-red-400'
  },
  {
    id: 'database',
    name: 'Base de Dados',
    icon: Database,
    color: 'text-lime-accent'
  },
  {
    id: 'notifications',
    name: 'Notificações',
    icon: Bell,
    color: 'text-yellow-400'
  },
  {
    id: 'integrations',
    name: 'Integrações',
    icon: Zap,
    color: 'text-purple-400'
  }
];

export const Settings: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('general');
  const [settings, setSettings] = useState({
    // General Settings
    organizationName: 'Governo de Moçambique',
    systemLanguage: 'pt',
    timezone: 'Africa/Maputo',
    currency: 'MZN',
    dateFormat: 'dd/mm/yyyy',
    
    // Security Settings
    passwordPolicy: 'strong',
    sessionTimeout: 30,
    twoFactorAuth: true,
    auditLogging: true,
    
    // Database Settings
    autoBackup: true,
    backupFrequency: 'daily',
    retentionPeriod: 90,
    
    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    systemAlerts: true,
    reportNotifications: true,
    
    // Integration Settings
    bankingAPI: false,
    mpesaIntegration: true,
    erpIntegration: false
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Nome da Organização
          </label>
          <input
            type="text"
            value={settings.organizationName}
            onChange={(e) => handleSettingChange('organizationName', e.target.value)}
            className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Idioma do Sistema
          </label>
          <select
            value={settings.systemLanguage}
            onChange={(e) => handleSettingChange('systemLanguage', e.target.value)}
            className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
          >
            <option value="pt">Português</option>
            <option value="en">English</option>
            <option value="fr">Français</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Fuso Horário
          </label>
          <select
            value={settings.timezone}
            onChange={(e) => handleSettingChange('timezone', e.target.value)}
            className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
          >
            <option value="Africa/Maputo">África/Maputo</option>
            <option value="UTC">UTC</option>
            <option value="Europe/Lisbon">Europa/Lisboa</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Moeda Padrão
          </label>
          <select
            value={settings.currency}
            onChange={(e) => handleSettingChange('currency', e.target.value)}
            className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
          >
            <option value="MZN">Metical (MZN)</option>
            <option value="USD">Dólar Americano (USD)</option>
            <option value="EUR">Euro (EUR)</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Política de Senhas
          </label>
          <select
            value={settings.passwordPolicy}
            onChange={(e) => handleSettingChange('passwordPolicy', e.target.value)}
            className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
          >
            <option value="basic">Básica</option>
            <option value="medium">Média</option>
            <option value="strong">Forte</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Timeout de Sessão (minutos)
          </label>
          <input
            type="number"
            value={settings.sessionTimeout}
            onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
            className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
          />
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl">
          <div>
            <h3 className="font-medium text-light-text dark:text-dark-text">Autenticação de Dois Fatores</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Adiciona uma camada extra de segurança
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.twoFactorAuth}
              onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-light-border dark:bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-accent"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl">
          <div>
            <h3 className="font-medium text-light-text dark:text-dark-text">Log de Auditoria</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Registra todas as ações dos utilizadores
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.auditLogging}
              onChange={(e) => handleSettingChange('auditLogging', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-light-border dark:bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-accent"></div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderDatabaseSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Frequência de Backup
          </label>
          <select
            value={settings.backupFrequency}
            onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
            className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
          >
            <option value="hourly">A cada hora</option>
            <option value="daily">Diário</option>
            <option value="weekly">Semanal</option>
            <option value="monthly">Mensal</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Período de Retenção (dias)
          </label>
          <input
            type="number"
            value={settings.retentionPeriod}
            onChange={(e) => handleSettingChange('retentionPeriod', parseInt(e.target.value))}
            className="w-full bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl px-3 py-2 text-light-text dark:text-dark-text focus:outline-none focus:border-lime-accent/50"
          />
        </div>
      </div>
      
      <div className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl">
        <div>
          <h3 className="font-medium text-light-text dark:text-dark-text">Backup Automático</h3>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Executa backups automaticamente
          </p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={settings.autoBackup}
            onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-light-border dark:bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-accent"></div>
        </label>
      </div>
      
      <div className="flex space-x-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-lime-accent text-dark-base px-4 py-2 rounded-xl font-medium hover:shadow-glow transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Fazer Backup Agora</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center space-x-2 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border px-4 py-2 rounded-xl hover:bg-lime-accent/10 transition-colors"
        >
          <Upload className="w-4 h-4" />
          <span>Restaurar Backup</span>
        </motion.button>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl">
          <div>
            <h3 className="font-medium text-light-text dark:text-dark-text">Notificações por Email</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Receber alertas e relatórios por email
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-light-border dark:bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-accent"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl">
          <div>
            <h3 className="font-medium text-light-text dark:text-dark-text">Notificações SMS</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Alertas críticos via SMS
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.smsNotifications}
              onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-light-border dark:bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-accent"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl">
          <div>
            <h3 className="font-medium text-light-text dark:text-dark-text">Alertas do Sistema</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Notificações sobre o estado do sistema
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.systemAlerts}
              onChange={(e) => handleSettingChange('systemAlerts', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-light-border dark:bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-accent"></div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderIntegrationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl">
          <div>
            <h3 className="font-medium text-light-text dark:text-dark-text">API Bancária</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Integração com sistemas bancários
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.bankingAPI}
              onChange={(e) => handleSettingChange('bankingAPI', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-light-border dark:bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-accent"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl">
          <div>
            <h3 className="font-medium text-light-text dark:text-dark-text">Integração M-Pesa</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Pagamentos via M-Pesa
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.mpesaIntegration}
              onChange={(e) => handleSettingChange('mpesaIntegration', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-light-border dark:bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-accent"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between p-4 bg-light-glass dark:bg-dark-glass rounded-xl">
          <div>
            <h3 className="font-medium text-light-text dark:text-dark-text">Sistema ERP</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
              Integração com ERP externo
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.erpIntegration}
              onChange={(e) => handleSettingChange('erpIntegration', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-light-border dark:bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-accent"></div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeCategory) {
      case 'general':
        return renderGeneralSettings();
      case 'security':
        return renderSecuritySettings();
      case 'database':
        return renderDatabaseSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'integrations':
        return renderIntegrationSettings();
      default:
        return renderGeneralSettings();
    }
  };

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
            Configurações do Sistema
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">
            Personalize e configure o SIGEFA de acordo com suas necessidades
          </p>
        </div>
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border px-4 py-2 rounded-xl hover:bg-lime-accent/10 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Restaurar Padrões</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-lime-accent text-dark-base px-6 py-2 rounded-xl font-medium hover:shadow-glow transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Alterações</span>
          </motion.button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Settings Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-4 transition-colors duration-300">
            <nav className="space-y-2">
              {settingsCategories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${
                    activeCategory === category.id
                      ? 'bg-lime-accent/10 text-lime-accent border border-lime-accent/20'
                      : 'text-light-text dark:text-dark-text hover:bg-light-glass dark:hover:bg-dark-glass'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <category.icon className={`w-5 h-5 ${
                    activeCategory === category.id ? 'text-lime-accent' : category.color
                  }`} />
                  <span className="font-medium">{category.name}</span>
                </motion.button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Settings Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="bg-light-surface/50 dark:bg-dark-surface/50 backdrop-blur-sm border border-light-border dark:border-dark-border rounded-xl p-6 transition-colors duration-300">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-light-text dark:text-dark-text font-editorial mb-2">
                {settingsCategories.find(cat => cat.id === activeCategory)?.name}
              </h2>
              <p className="text-light-text-secondary dark:text-dark-text-secondary">
                Configure as opções desta categoria
              </p>
            </div>
            
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};