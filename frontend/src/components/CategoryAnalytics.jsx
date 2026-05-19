import React from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, AreaChart, Area } from 'recharts';
import { useTheme } from '../context/ThemeContext';
import { Target, Activity } from 'lucide-react';

const CategoryAnalytics = ({ metrics = {} }) => {
  const { theme } = useTheme();
  
  const chartData = Object.entries(metrics).map(([name, value]) => ({
    subject: name,
    value: value,
    fullMark: 100,
  }));

  if (chartData.length === 0) return null;

  const isLight = theme === 'light';
  const labelColor = isLight ? "#64748b" : "#94a3b8";
  const accentColor = isLight ? "#0891b2" : "#00f2ff";
  const gridColor = isLight ? "rgba(0,0,0,0.03)" : "rgba(255,255,255,0.03)";
  
  const COLORS = isLight 
    ? ['#0891b2', '#2563eb', '#7c3aed', '#db2777', '#e11d48', '#d97706']
    : ['#00f2ff', '#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Radar Chart */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="glass-panel p-12 rounded-saas border border-saas-border h-[550px] shadow-saas relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-saas-accent/5 blur-[100px] -mr-32 -mt-32 pointer-events-none" />
        
        <div className="flex items-center justify-between mb-12">
           <div>
             <h3 className="text-3xl font-black text-saas-text tracking-tighter">Skill Web</h3>
             <p className="text-saas-muted text-sm font-medium mt-1 uppercase tracking-widest">AI Balance Distribution</p>
           </div>
           <div className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center border-saas-border/50">
             <Target className="text-saas-accent" size={24} />
           </div>
        </div>

        <ResponsiveContainer width="100%" height="75%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid stroke={gridColor} />
            <PolarAngleAxis dataKey="subject" tick={{ fill: labelColor, fontSize: 10, fontWeight: 900, textTransform: 'uppercase' }} />
            <Radar
              name="Saturation"
              dataKey="value"
              stroke={accentColor}
              fill={accentColor}
              fillOpacity={0.15}
              strokeWidth={3}
            />
          </RadarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Bar Chart */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="glass-panel p-12 rounded-saas border border-saas-border h-[550px] shadow-saas relative overflow-hidden group"
      >
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-saas-accent-blue/5 blur-[100px] -ml-32 -mb-32 pointer-events-none" />
        
        <div className="flex items-center justify-between mb-12">
           <div>
             <h3 className="text-3xl font-black text-saas-text tracking-tighter">Alignment Index</h3>
             <p className="text-saas-muted text-sm font-medium mt-1 uppercase tracking-widest">Role Vector Probability</p>
           </div>
           <div className="w-12 h-12 glass-card rounded-2xl flex items-center justify-center border-saas-border/50">
             <Activity className="text-saas-accent-blue" size={24} />
           </div>
        </div>

        <ResponsiveContainer width="100%" height="75%">
          <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
            <XAxis type="number" hide />
            <YAxis 
              dataKey="subject" 
              type="category" 
              tick={{ fill: labelColor, fontSize: 10, fontWeight: 900 }} 
              width={120}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{ fill: isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)' }}
              contentStyle={{ 
                backgroundColor: isLight ? 'rgba(255,255,255,0.95)' : 'rgba(15,23,42,0.95)', 
                border: '1px solid var(--border-main)', 
                borderRadius: '24px',
                padding: '20px',
                boxShadow: 'var(--shadow-main)',
                backdropFilter: 'blur(10px)'
              }}
              itemStyle={{ color: accentColor, fontWeight: '900', fontSize: '14px' }}
            />
            <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={24}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default CategoryAnalytics;
