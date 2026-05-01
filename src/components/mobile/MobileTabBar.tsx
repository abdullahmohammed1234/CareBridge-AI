import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Siren } from 'lucide-react';
import { haptics } from '@/src/lib/haptics';

interface NavItem {
  name: string;
  path: string;
  icon: string;
}

interface MobileTabBarProps {
  navigation: NavItem[];
  NavIcon: React.FC<{ name: string; size?: number; className?: string }>;
}

export function MobileTabBar({ navigation, NavIcon }: MobileTabBarProps) {
  const { t } = useTranslation();
  const location = useLocation();

  const handlePress = () => {
    haptics.light();
  };

  return (
    <nav className="md:hidden fixed bottom-6 left-6 right-6 h-16 bg-white/90 backdrop-blur-xl border border-gray-200/50 px-2 flex items-center justify-around z-50 rounded-[2rem] shadow-2xl shadow-teal-900/10 active:scale-95 transition-transform duration-150">
      {navigation.slice(0, 4).map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={handlePress}
            className={`relative flex flex-col items-center justify-center w-14 h-14 transition-all duration-300 ${
              isActive ? 'text-teal-600' : 'text-gray-400'
            }`}
          >
            {isActive && (
              <motion.div 
                layoutId="activeTab"
                className="absolute inset-0 bg-teal-50 rounded-2xl z-0"
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              />
            )}
            <div className="relative z-10 flex flex-col items-center">
              <NavIcon name={item.icon} size={20} className={isActive ? 'scale-110 transition-transform' : ''} />
              <span className="text-[8px] font-black uppercase tracking-tighter mt-1">{t(item.name.toLowerCase().replace(' ', '_'))}</span>
            </div>
          </Link>
        );
      })}
      {/* Emergency Toggle */}
      <Link 
        to="/emergency"
        onClick={() => {
          haptics.medium();
        }}
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
          location.pathname === '/emergency' ? 'bg-red-500 text-white shadow-lg shadow-red-500/40' : 'bg-gray-100 text-gray-500'
        }`}
      >
        <Siren size={24} />
      </Link>
    </nav>
  );
}
