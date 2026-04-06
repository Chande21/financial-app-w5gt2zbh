import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Globe, Search, Download, Upload } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export const TopBar: React.FC = () => {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-glass border-b border-light-border dark:border-dark-border px-8 py-4 flex items-center justify-between sticky top-0 z-50 transition-colors duration-300"
    >
      {/* Left section */}
      <div className="flex items-center space-x-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary" />
          <input
            type="text"
            placeholder="Pesquisar transações, contratos..."
            className="bg-light-glass dark:bg-dark-glass border border-light-border dark:border-dark-border rounded-xl pl-10 pr-4 py-2 text-sm text-light-text dark:text-dark-text placeholder-light-text-secondary dark:placeholder-dark-text-secondary focus:outline-none focus:border-lime-accent/50 transition-colors duration-300 w-80"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center space-x-6">
        {/* Quick Actions */}
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-light-glass dark:bg-dark-glass px-3 py-2 rounded-xl hover:bg-lime-accent/10 transition-colors duration-300"
          >
            <Upload className="w-4 h-4 text-light-text dark:text-dark-text" />
            <span className="text-xs text-light-text dark:text-dark-text">Importar</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-light-glass dark:bg-dark-glass px-3 py-2 rounded-xl hover:bg-lime-accent/10 transition-colors duration-300"
          >
            <Download className="w-4 h-4 text-light-text dark:text-dark-text" />
            <span className="text-xs text-light-text dark:text-dark-text">Exportar</span>
          </motion.button>
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />
        
        {/* Status indicators */}
        <div className="flex items-center space-x-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 bg-light-glass dark:bg-dark-glass px-3 py-2 rounded-full transition-colors duration-300"
          >
            <Globe className="w-4 h-4 text-lime-accent" />
            <span className="text-xs text-light-text dark:text-dark-text">Online</span>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 bg-lime-accent/10 px-3 py-2 rounded-full transition-colors duration-300"
          >
            <div className="w-2 h-2 bg-lime-accent rounded-full animate-pulse" />
            <span className="text-xs text-lime-accent">Backup Ativo</span>
          </motion.div>
        </div>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 bg-light-glass dark:bg-dark-glass rounded-full hover:bg-lime-accent/10 transition-colors duration-300"
        >
          <Bell className="w-5 h-5 text-light-text dark:text-dark-text" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-3 h-3 bg-lime-accent rounded-full"
          />
        </motion.button>

        {/* User avatar */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="w-10 h-10 bg-lime-accent rounded-full flex items-center justify-center cursor-pointer shadow-glow"
        >
          <span className="text-dark-base font-bold text-sm">AD</span>
        </motion.div>
      </div>
    </motion.div>
  );
};