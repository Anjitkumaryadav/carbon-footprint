import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { useUserStore } from '../stores/useUserStore';
import { CarbonGauge } from '../components/CarbonGauge';
import { GlassCard } from '../components/GlassCard';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { Car, Zap, Coffee, Trash2, TrendingDown, TrendingUp, AlertCircle, Leaf } from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
    TRANSPORT: <Car className="w-6 h-6 text-blue-500" />,
    HOME_ENERGY: <Zap className="w-6 h-6 text-amber-500" />,
    FOOD: <Coffee className="w-6 h-6 text-emerald-500" />,
    WASTE: <Trash2 className="w-6 h-6 text-stone-500" />
};

const CATEGORY_LABELS: Record<string, string> = {
    TRANSPORT: 'Transport',
    HOME_ENERGY: 'Electricity',
    FOOD: 'Food',
    WASTE: 'Waste'
};

const CATEGORY_COLORS: Record<string, string> = {
    TRANSPORT: 'bg-blue-50 border-blue-100',
    HOME_ENERGY: 'bg-amber-50 border-amber-100',
    FOOD: 'bg-emerald-50 border-emerald-100',
    WASTE: 'bg-stone-50 border-stone-100'
};

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Dashboard() {
    const { user } = useUserStore();
    const [dashboardData, setDashboardData] = useState<any>(null);
    const [weeklyData, setWeeklyData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const [dashRes, weekRes] = await Promise.all([
                    api.get('/analytics/dashboard'),
                    api.get('/analytics/weekly-chart')
                ]);
                setDashboardData(dashRes.data);

                // Format weekly data for Recharts
                const formattedWeekly = weekRes.data.days.map((item: any) => ({
                    name: item.date,
                    emissions: item.emissions
                }));
                // Check if empty and pad if needed, backend usually pads 7 days
                setWeeklyData(formattedWeekly);
            } catch (err: any) {
                console.error("Failed to load dashboard data", err);
                setError('Unable to load dashboard data. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
                <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
                <p className="text-gray-500 font-medium animate-pulse">Computing your carbon footprint...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] space-y-4 text-center">
                <AlertCircle className="w-16 h-16 text-red-400 mb-2" />
                <h2 className="text-xl font-semibold text-gray-800">Oops!</h2>
                <p className="text-gray-500">{error}</p>
            </div>
        );
    }

    const target = dashboardData?.monthlyTarget ?? user?.monthlyTarget ?? 1500;
    const current = dashboardData?.currentMonthTotal || 0;
    const comparison = dashboardData?.comparisonToAverage || 0;
    const isGood = comparison <= 0;

    // Safety fallback for categories if undefined
    const categories = ['TRANSPORT', 'HOME_ENERGY', 'FOOD', 'WASTE'];

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-8 pb-12"
        >
            <motion.header variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">
                        Hello {user?.name?.split(' ')[0] || ''}!
                    </h1>
                    <p className="text-gray-500 mt-2 text-lg">Detailed overview of your environmental impact.</p>
                </div>
            </motion.header>

            {/* Category Breakdown (New Specific Data) */}
            <motion.div variants={containerVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {categories.map((category) => {
                    const value = dashboardData?.categoryBreakdown?.[category] || 0;
                    return (
                        <motion.div key={category} variants={itemVariants}>
                            <GlassCard className={`p-5 flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform duration-300 border ${CATEGORY_COLORS[category]}`}>
                                <div className="p-3 bg-white rounded-2xl shadow-sm">
                                    {CATEGORY_ICONS[category]}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{CATEGORY_LABELS[category]}</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1 flex items-baseline gap-1">
                                        {value} <span className="text-sm font-medium text-gray-500">kg CO₂</span>
                                    </p>
                                </div>
                            </GlassCard>
                        </motion.div>
                    );
                })}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Current Target vs Reality */}
                <motion.div variants={itemVariants} className="lg:col-span-1 h-full">
                    <GlassCard className="p-6 flex flex-col h-full relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-bl-full -z-10 opacity-50 group-hover:scale-110 transition-transform duration-500" />

                        <div className="flex justify-between items-start mb-6">
                            <h3 className="font-bold text-gray-800 text-lg">Monthly Target</h3>
                            <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${isGood ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {isGood ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                                {Math.abs(comparison)}% {isGood ? 'below avg' : 'above avg'}
                            </div>
                        </div>

                        <div className="flex-1 flex items-center justify-center">
                            <div className="w-full h-64 -mt-4">
                                <CarbonGauge currentEmissions={current} monthlyTarget={target} />
                            </div>
                        </div>

                        <div className="mt-auto bg-gray-50/80 rounded-xl p-4 border border-gray-100">
                            <p className="text-sm text-gray-600 text-center leading-relaxed">
                                You are <span className={`font-bold ${current <= target ? 'text-emerald-600' : 'text-red-600'}`}>
                                    {current <= target ? 'on track to meet' : 'exceeding'}
                                </span> your <strong className="text-gray-900">{target}kg</strong> goal this month.
                            </p>
                        </div>
                    </GlassCard>
                </motion.div>

                {/* Bar Chart Section */}
                <motion.div variants={itemVariants} className="lg:col-span-2 h-full">
                    <GlassCard className="p-6 flex flex-col h-full min-h-[400px]">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-gray-800 text-lg">Weekly Emissions</h3>
                            <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">Last 7 Days</span>
                        </div>

                        <div className="flex-1 w-full flex items-end">
                            {/* Fixed height container for ResponsiveContainer to calculate reliably */}
                            <div className="w-full h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis
                                            dataKey="name"
                                            stroke="#64748b"
                                            fontSize={13}
                                            tickLine={false}
                                            axisLine={false}
                                            dy={10}
                                        />
                                        <YAxis
                                            stroke="#64748b"
                                            fontSize={13}
                                            tickLine={false}
                                            axisLine={false}
                                            tickFormatter={(val) => `${val}kg`}
                                        />
                                        <Tooltip
                                            cursor={{ fill: '#f1f5f9' }}
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Bar dataKey="emissions" radius={[6, 6, 0, 0]} maxBarSize={50}>
                                            {weeklyData.map((entry, index) => (
                                                <Cell key={`cell-\${index}`} fill={entry.emissions > (target / 30) * 1.5 ? '#f59e0b' : '#10b981'} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>

            {/* Suggestions UI Area */}
            <motion.div variants={itemVariants}>
                <GlassCard className="p-8 border-t-4 border-t-primary-500">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Recommended Reductions</h3>
                            <p className="text-gray-500 text-sm mt-1">AI-powered suggestions based on your recent activities</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {dashboardData?.suggestions?.length > 0 ? (
                            dashboardData.suggestions.map((suggestion: any, index: number) => (
                                <motion.div
                                    variants={itemVariants}
                                    key={index}
                                    className="p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50/50 border border-gray-100 shadow-sm flex items-start flex-col gap-3 hover:shadow-lg hover:border-primary-100 transition-all duration-300 group"
                                >
                                    <div className="flex items-center gap-4 w-full">
                                        <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary-100 transition-all duration-300">
                                            <span className="text-primary-600 font-bold text-xl">💡</span>
                                        </div>
                                        <h4 className="font-bold text-gray-900 leading-tight text-lg group-hover:text-primary-700 transition-colors">{suggestion.title}</h4>
                                    </div>
                                    <p className="text-gray-600 leading-relaxed mt-2">{suggestion.description}</p>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full py-12 flex flex-col items-center justify-center bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
                                <Leaf className="w-12 h-12 text-green-300 mb-3" />
                                <p className="text-gray-500 font-medium text-lg">Log some activities to receive personalized recommendations!</p>
                            </div>
                        )}
                    </div>
                </GlassCard>
            </motion.div>
        </motion.div>
    );
}
