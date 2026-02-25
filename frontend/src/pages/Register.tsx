import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { api } from '../lib/api';
import { useUserStore } from '../stores/useUserStore';

export default function Register() {
    const navigate = useNavigate();
    const setToken = useUserStore((state) => state.setToken);
    const setUser = useUserStore((state) => state.setUser);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await api.post('/auth/register', { name, email, password });
            setToken(res.data.access_token);

            // Fetch profile
            const profileRes = await api.get('/auth/me', {
                headers: { Authorization: `Bearer ${res.data.access_token}` }
            });
            setUser(profileRes.data);

            navigate('/dashboard');
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to register account');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4 relative overflow-hidden">
            {/* Decorative blob */}
            <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-primary-200 rounded-full blur-3xl opacity-50 z-0"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-accent rounded-full blur-3xl opacity-30 z-0"></div>

            <div className="w-full max-w-md glass-card p-8 relative z-10 animate-in fade-in zoom-in-95 duration-500">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Create Account</h2>
                    <p className="text-gray-500 mt-2 text-sm">Join us and start reducing your footprint</p>
                </div>

                {error && <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm">{error}</div>}

                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Jane Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            className="input-field"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            className="input-field"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primary w-full mt-6"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Continue'}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-500">
                    Already have an account? <Link to="/login" className="text-primary-600 font-semibold hover:underline">Sign in</Link>
                </div>
            </div>
        </div>
    );
}
