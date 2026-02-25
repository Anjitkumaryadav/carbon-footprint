import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/useUserStore';
import { LogOut, User, Activity, Trophy, Home, PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function MainLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useUserStore();
    const [profileOpen, setProfileOpen] = useState(false);

    // Get user initials
    const initial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navLinks = [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/log-activity', label: 'Log Data', icon: PlusCircle },
        { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    ];

    return (
        <div className="min-h-screen bg-background relative selection:bg-primary-200 font-sans">
            {/* Background Decorative Element */}
            <div className="absolute top-0 left-0 w-full h-96 bg-primary-100 rounded-b-[4rem] flex z-0 -translate-y-[10vh] blur-3xl opacity-60"></div>

            <nav className="relative z-20 bg-white/70 backdrop-blur-md border-b border-white/40 px-6 py-4 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-8">
                    <Link to="/dashboard" className="flex items-center gap-3 text-primary-700 font-bold text-xl tracking-tight">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary-400 to-accent shadow-sm flex items-center justify-center">
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        CarbonTrace
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-2">
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname.startsWith(link.path);
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                                        isActive
                                            ? "bg-primary-50 text-primary-700 shadow-sm"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    )}
                                >
                                    <Icon className="w-4 h-4" />
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                <div className="flex items-center gap-4 relative">
                    <button
                        onClick={() => setProfileOpen(!profileOpen)}
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent text-white font-bold flex items-center justify-center border-2 border-white shadow-sm hover:shadow transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
                    >
                        {initial}
                    </button>

                    <AnimatePresence>
                        {profileOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                                className="absolute right-0 top-12 mt-2 w-48 bg-white/90 backdrop-blur-xl rounded-2xl shadow-glass border border-white/50 overflow-hidden z-50 flex flex-col"
                            >
                                <div className="px-4 py-3 border-b border-gray-100/50 bg-gray-50/50">
                                    <p className="text-sm font-medium text-gray-900 truncate">{user?.name || 'User'}</p>
                                    <p className="text-xs text-gray-500 truncate">{user?.email || 'user@example.com'}</p>
                                </div>
                                <div className="p-2 space-y-1">
                                    <button
                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
                                        onClick={() => { setProfileOpen(false); /* Navigate to profile in future */ }}
                                    >
                                        <User className="w-4 h-4" />
                                        Profile Settings
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Sign out
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </nav>

            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-80px)] overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
}
