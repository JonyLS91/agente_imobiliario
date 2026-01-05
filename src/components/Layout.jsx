import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, CheckSquare, TrendingUp, Menu, X } from 'lucide-react';

export default function Layout() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const navItems = [
        { to: "/", icon: LayoutDashboard, label: "Dashboard" },
        { to: "/modules", icon: BookOpen, label: "Aprender" },
        { to: "/tasks", icon: CheckSquare, label: "Tarefas" },
        { to: "/progress", icon: TrendingUp, label: "Progresso" },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 bg-brand-900 text-white fixed h-full z-10 transition-all duration-300">
                <div className="p-6">
                    <h1 className="text-2xl font-bold tracking-tight">Imobiliário Pro</h1>
                    <p className="text-brand-100 text-xs mt-1 opacity-70">Formação Agente Portugal</p>
                </div>
                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${isActive ? 'bg-brand-600 text-white shadow-md' : 'text-brand-100 hover:bg-brand-800'
                                }`
                            }
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
                <div className="p-6 border-t border-brand-800">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center font-bold text-white">
                            FA
                        </div>
                        <div>
                            <p className="font-medium text-sm">Futuro Agente</p>
                            <p className="text-xs text-brand-100">Iniciante</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed w-full bg-brand-900 text-white z-20 px-4 py-3 flex items-center justify-between shadow-md">
                <h1 className="font-bold text-lg">Imobiliário Pro</h1>
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 bg-brand-900 z-10 md:hidden pt-16 px-4 pb-6 animate-in slide-in-from-top-10 duration-200">
                    <nav className="flex flex-col space-y-2">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-4 rounded-lg text-lg ${isActive ? 'bg-brand-600 text-white' : 'text-brand-100'
                                    }`
                                }
                            >
                                <item.icon size={24} />
                                <span className="font-medium">{item.label}</span>
                            </NavLink>
                        ))}
                    </nav>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 transition-all duration-300">
                <Outlet />
            </main>
        </div>
    );
}
