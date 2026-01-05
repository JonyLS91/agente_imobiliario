import React from 'react';
import { Smile, TrendingUp, CheckCircle, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { modules } from '../data/modules';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { stats, completedModules } = useApp();
    const navigate = useNavigate();

    const quote = {
        text: "O sucesso no imobiliário não é sobre vender casas, é sobre construir relacionamentos.",
        author: "Desconhecido"
    };

    // Find next module to start
    const nextModule = modules.find(m => !completedModules.includes(m.id)) || modules[0];
    const allCompleted = completedModules.length === modules.length;

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-brand-900">Bem-vindo, Futuro Agente!</h1>
                <p className="text-slate-500 mt-2">Vamos construir a tua carreira imobiliária, um dia de cada vez.</p>
            </div>

            {/* Motivational Quote */}
            <div className="card bg-gradient-to-br from-brand-50 to-white border-brand-100 transform hover:scale-[1.01] transition-transform duration-300">
                <div className="flex gap-4">
                    <div className="p-3 bg-brand-100 rounded-full h-fit text-brand-600">
                        <Smile size={24} />
                    </div>
                    <div>
                        <p className="text-lg font-medium text-brand-900 italic">"{quote.text}"</p>
                        <p className="text-brand-600 font-medium mt-2 text-sm">— {quote.author}</p>
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-slate-700">Módulos Completos</h3>
                        <BookOpen className="text-brand-500" size={20} />
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-bold text-brand-900">{stats.modulesCompletedCount}</span>
                        <span className="text-slate-400 mb-1">/ {stats.totalModules}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
                        <div className="bg-brand-500 h-full rounded-full" style={{ width: `${stats.moduleProgress}%` }}></div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-slate-700">Tarefas de Hoje</h3>
                        <CheckCircle className="text-green-500" size={20} />
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-bold text-brand-900">{stats.tasksCompletedCount}</span>
                        <span className="text-slate-400 mb-1">/ {stats.totalTasks}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
                        <div className="bg-green-500 h-full rounded-full" style={{ width: `${stats.tasksProgress}%` }}></div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-slate-700">Estado</h3>
                        <TrendingUp className="text-orange-500" size={20} />
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-xl font-bold text-brand-900">
                            {allCompleted ? 'Pronto!' : 'Em Formação'}
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-4">Mantém o foco!</p>
                </div>
            </div>

            {/* Recent Activity / Next Steps */}
            <h2 className="text-xl font-bold text-brand-900 mt-8 mb-4">Próximos Passos</h2>
            <div
                className="card hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-brand-500"
                onClick={() => navigate(`/modules/${nextModule.id}`)}
            >
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="font-bold text-lg text-brand-900">
                            {allCompleted ? 'Revisar Módulos' : `CONTINUAR: ${nextModule.title}`}
                        </h3>
                        <p className="text-slate-500 mt-1">
                            {allCompleted ? 'Parabéns, completaste a formação!' : nextModule.description}
                        </p>
                    </div>
                    <button className="btn-primary">
                        {allCompleted ? 'Rever' : 'Continuar'}
                    </button>
                </div>
            </div>
        </div>
    );
}
