import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { GlassCard } from '../components/GlassCard';
import { Trophy, Medal, Award } from 'lucide-react';
import { motion } from 'framer-motion';

interface LeaderboardUser {
    userId: string;
    name: string;
    totalEmissions: number;
    totalOffsets: number;
    netEmissions: number;
}

export default function Leaderboard() {
    const [users, setUsers] = useState<LeaderboardUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const res = await api.get('/leaderboard/global?limit=50');
                setUsers(res.data);
            } catch (err: any) {
                console.error(err);
                setError('Failed to fetch leaderboard data.');
            } finally {
                setLoading(false);
            }
        };
        fetchLeaderboard();
    }, []);

    const getRankBadge = (index: number) => {
        if (index === 0) return <Trophy className="w-6 h-6 text-yellow-500" />;
        if (index === 1) return <Medal className="w-6 h-6 text-gray-400" />;
        if (index === 2) return <Medal className="w-6 h-6 text-amber-700" />;
        return <span className="w-6 text-center text-gray-500 font-bold">{index + 1}</span>;
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto space-y-6"
        >
            <header className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
                        <Award className="w-8 h-8 text-primary-500" />
                        Global Leaderboard
                    </h1>
                    <p className="text-gray-500 mt-1">See how you rank against the top eco-warriors.</p>
                </div>
            </header>

            <GlassCard className="overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-gray-500">Loading standings...</div>
                ) : error ? (
                    <div className="p-12 text-center text-red-500">{error}</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-100 bg-gray-50/50">
                                    <th className="py-4 px-6 text-sm font-semibold text-gray-600 w-24">Rank</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-gray-600">User</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-gray-600 text-right">Net Emissions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.length === 0 ? (
                                    <tr>
                                        <td colSpan={3} className="py-8 text-center text-gray-500">No data available yet.</td>
                                    </tr>
                                ) : (
                                    users.map((user, index) => (
                                        <motion.tr
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            key={user.userId || index}
                                            className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                                        >
                                            <td className="py-4 px-6">
                                                <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                                                    {getRankBadge(index)}
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 font-medium text-gray-900 flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-200 to-accent text-primary-800 flex items-center justify-center font-bold text-sm">
                                                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                                </div>
                                                {user.name || 'Anonymous'}
                                            </td>
                                            <td className="py-4 px-6 text-right font-bold text-primary-600">
                                                {Math.round(user.netEmissions)} <span className="text-xs font-medium text-gray-400">kg CO2e</span>
                                            </td>
                                        </motion.tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </GlassCard>
        </motion.div>
    );
}
