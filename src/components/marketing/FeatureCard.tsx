import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
  color?: 'teal' | 'blue' | 'purple' | 'orange';
}

export function FeatureCard({ icon, title, description, delay = 0, color = 'teal' }: FeatureCardProps) {
  const colors = {
    teal: 'bg-teal-50 text-teal-600',
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="p-10 bg-white rounded-[40px] border border-gray-100 shadow-sm hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] transition-all duration-500 group relative overflow-hidden"
    >
      <div className={`w-16 h-16 ${colors[color]} rounded-3xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500 relative z-10`}>
        {icon}
      </div>
      <h3 className="text-2xl font-black text-gray-900 mb-4 font-heading relative z-10 tracking-tight group-hover:text-teal-600 transition-colors uppercase">{title}</h3>
      <p className="text-gray-500 font-medium leading-relaxed relative z-10 font-sans">{description}</p>
      
      {/* Decorative background shape */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gray-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0" />
    </motion.div>
  );
}

export function StatsCounter({ value, label, prefix = "", suffix = "", delay = 0 }: { value: string, label: string, prefix?: string, suffix?: string, delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="text-center p-6"
    >
      <h4 className="text-5xl md:text-6xl font-black text-teal-600 font-heading tracking-tighter mb-2">
        {prefix}{value}{suffix}
      </h4>
      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{label}</p>
    </motion.div>
  );
}
