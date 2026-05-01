import React from 'react';
import { useMedications } from '../../hooks/use-medication';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Area, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Cell 
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Target, Calendar, Award } from 'lucide-react';
import { format, subDays, startOfDay } from 'date-fns';

export const AdherenceAnalytics: React.FC = () => {
  const { logs, getAdherenceStats } = useMedications();
  const stats = getAdherenceStats(7);

  // Prepare data for the last 7 days
  const data = Array.from({ length: 7 }).map((_, i) => {
    const day = subDays(new Date(), 6 - i);
    const dayStart = startOfDay(day).getTime();
    const dayEnd = dayStart + 86400000;

    const dayLogs = logs.filter(l => l.scheduledTime >= dayStart && l.scheduledTime < dayEnd);
    const taken = dayLogs.filter(l => l.status === 'taken').length;
    const total = dayLogs.length;

    return {
      name: format(day, 'EEE'),
      fullDate: format(day, 'MMM dd'),
      taken: taken,
      total: total,
      adherence: total > 0 ? Math.round((taken / total) * 100) : 0
    };
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-slate-100 shadow-xl rounded-xl">
          <p className="text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">{data.fullDate}</p>
          <p className="text-sm font-semibold text-slate-800">
            Adherence: <span className="text-teal-600">{data.adherence}%</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {data.taken} of {data.total} doses taken
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="border-slate-100 shadow-sm overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <Target className="w-5 h-5 text-teal-600" />
          Weekly Adherence
        </CardTitle>
        <Badge variant="outline" className="bg-teal-50 text-teal-700 border-teal-100 px-3 py-1">
          {stats.percentage}% Avg
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-3 rounded-2xl bg-teal-50/50 border border-teal-100/50">
            <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1">Doses Taken</p>
            <p className="text-2xl font-bold font-mono text-slate-800">{stats.taken}</p>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50/50 border border-amber-100/50">
            <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-1">Missed</p>
            <p className="text-2xl font-bold font-mono text-slate-800">{stats.missed}</p>
          </div>
          <div className="p-3 rounded-2xl bg-indigo-50/50 border border-indigo-100/50">
            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">Current Streak</p>
            <p className="text-2xl font-bold font-mono text-slate-800 flex items-center gap-2">
              7 <Award className="w-5 h-5 text-indigo-400" />
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50/50 border border-emerald-100/50">
            <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Trend</p>
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <span className="text-xl font-bold text-slate-800">+12%</span>
            </div>
          </div>
        </div>

        <div className="h-[240px] w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 10 }}
                domain={[0, 100]}
                ticks={[0, 50, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="adherence" 
                fill="url(#colorAdherence)" 
                stroke="#0d9488" 
                strokeWidth={3} 
                animationDuration={1500}
              />
              <Bar dataKey="adherence" barSize={30} radius={[6, 6, 0, 0]} >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.adherence === 100 ? '#10b981' : entry.adherence >= 50 ? '#06b6d4' : '#f43f5e'} 
                    fillOpacity={0.15}
                  />
                ))}
              </Bar>
              <defs>
                <linearGradient id="colorAdherence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                </linearGradient>
              </defs>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
