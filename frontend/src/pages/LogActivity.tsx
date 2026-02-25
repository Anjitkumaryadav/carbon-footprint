import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { GlassCard } from '../components/GlassCard';
import { Car, Zap, Droplets, Leaf, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CATEGORIES = [
    { id: 'TRANSPORT', label: 'Transportation', icon: Car, color: 'text-blue-500', bg: 'bg-blue-100' },
    { id: 'HOME_ENERGY', label: 'Energy Usage', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100' },
    { id: 'FOOD', label: 'Diet & Food', icon: Leaf, color: 'text-green-500', bg: 'bg-green-100' },
    { id: 'WASTE', label: 'Waste & Recycling', icon: Droplets, color: 'text-purple-500', bg: 'bg-purple-100' },
];

const SUBCATEGORIES: Record<string, { id: string, label: string }[]> = {
    TRANSPORT: [
        { id: 'CAR_PETROL', label: 'Car (Petrol)' },
        { id: 'CAR_DIESEL', label: 'Car (Diesel)' },
        { id: 'CAR_EV', label: 'Car (Electric)' },
        { id: 'BUS', label: 'Bus' },
        { id: 'TRAIN', label: 'Train' },
        { id: 'FLIGHT', label: 'Flight' },
    ],
    HOME_ENERGY: [
        { id: 'ELECTRICITY', label: 'Electricity' },
        { id: 'NATURAL_GAS', label: 'Natural Gas' },
    ],
    FOOD: [
        { id: 'HEAVY_MEAT', label: 'Heavy Meat' },
        { id: 'AVERAGE_MEAT', label: 'Average Meat' },
        { id: 'VEGETARIAN', label: 'Vegetarian' },
        { id: 'VEGAN', label: 'Vegan' },
    ],
    WASTE: [
        { id: 'LANDFILL', label: 'Landfill' },
        { id: 'RECYCLING', label: 'Recycling' },
        { id: 'COMPOST', label: 'Compost' },
    ],
};

export default function LogActivity() {
    const navigate = useNavigate();
    const [category, setCategory] = useState(CATEGORIES[0].id);
    const [subCategory, setSubCategory] = useState(SUBCATEGORIES[CATEGORIES[0].id][0].id);
    const [value, setValue] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/activities', {
                category,
                subCategory: subCategory,
                value: parseFloat(value),
                date: new Date(date).toISOString()
            });
            setSuccess(true);
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to log activity');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto space-y-6"
        >
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Log Activity</h1>
                <p className="text-gray-500 mt-1">Track your daily actions and see your footprint change.</p>
            </header>

            <GlassCard className="p-6 md:p-8">
                {success ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                            <Leaf className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">Activity Logged!</h3>
                        <p className="text-gray-500 mt-2">Your carbon footprint has been updated.</p>
                        <p className="text-primary-600 font-medium mt-4 animate-pulse">Redirecting to Dashboard...</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm border border-red-200">{error}</div>}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">Activity Category</label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {CATEGORIES.map(cat => (
                                    <button
                                        type="button"
                                        key={cat.id}
                                        onClick={() => {
                                            setCategory(cat.id);
                                            setSubCategory(SUBCATEGORIES[cat.id][0].id);
                                        }}
                                        className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${category === cat.id ? 'border-primary-500 bg-primary-50' : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'}`}
                                    >
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${cat.bg} ${cat.color}`}>
                                            <cat.icon className="w-5 h-5" />
                                        </div>
                                        <span className={`text-xs font-semibold ${category === cat.id ? 'text-primary-700' : 'text-gray-500'}`}>{cat.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Specific Action</label>
                                <select
                                    className="input-field cursor-pointer"
                                    value={subCategory}
                                    onChange={(e) => setSubCategory(e.target.value)}
                                    required
                                >
                                    {SUBCATEGORIES[category].map(sub => (
                                        <option key={sub.id} value={sub.id}>
                                            {sub.label}
                                        </option>
                                    ))}
                                </select>
                                <p className="text-xs text-gray-400 mt-1">Select the action that best matches your activity</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Amount / Value</label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.1"
                                        className="input-field pr-16"
                                        placeholder="0"
                                        value={value}
                                        onChange={(e) => setValue(e.target.value)}
                                        required
                                    />
                                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 font-medium">
                                        {category === 'TRANSPORT' ? 'km' : category === 'ENERGY' ? 'kWh' : 'units'}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                            <input
                                type="date"
                                className="input-field"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-primary w-full py-3 mt-4 text-lg font-semibold flex items-center justify-center gap-2"
                            disabled={loading}
                        >
                            {loading ? 'Recording...' : 'Log Footprint'}
                            {!loading && <ChevronRight className="w-5 h-5" />}
                        </button>
                    </form>
                )}
            </GlassCard>
        </motion.div>
    );
}
