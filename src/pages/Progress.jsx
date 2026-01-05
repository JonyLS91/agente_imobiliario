import React from 'react';
import { TrendingUp, Award, Zap } from 'lucide-react';
import { modules } from '../data/modules';
import { useApp } from '../context/AppContext';

export default function Progress() {
    const { stats, completedModules } = useApp();

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-brand-900">O Teu Progresso</h1>
                <p className="text-slate-500 mt-2">Acompanha a tua evolução rumo ao sucesso.</p>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card bg-gradient-to-br from-brand-500 to-brand-700 text-white border-none">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg"><Award className="text-white" /></div>
                        <h3 className="font-medium text-brand-50">Nível Atual</h3>
                    </div>
                    <p className="text-2xl font-bold">
                        {stats.moduleProgress >= 100 ? 'Agente Pro' : stats.moduleProgress >= 50 ? 'Agente Júnior' : 'Iniciante'}
                    </p>
                    <p className="text-sm text-brand-100 mt-1">
                        {stats.moduleProgress >= 100 ? 'Parabéns!' : 'Continua a estudar'}
                    </p>
                </div>

                <div className="card">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="p-2 bg-orange-100 rounded-lg"><Zap className="text-orange-600" /></div>
                        <h3 className="font-medium text-slate-600">Tarefas Hoje</h3>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{stats.tasksCompletedCount} / {stats.totalTasks}</p>
                    <p className="text-sm text-slate-500 mt-1">Concluídas</p>
                </div>

                <div className="card">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="p-2 bg-blue-100 rounded-lg"><TrendingUp className="text-blue-600" /></div>
                        <h3 className="font-medium text-slate-600">Módulos</h3>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{stats.moduleProgress}%</p>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2">
                        <div className="bg-blue-600 h-full rounded-full" style={{ width: `${stats.moduleProgress}%` }}></div>
                    </div>
                </div>
            </div>

            {/* Detailed Module Status */}
            <h2 className="text-xl font-bold text-brand-900 pt-4">Estado dos Módulos</h2>
            <div className="card overflow-hidden p-0">
                <div className="divide-y divide-slate-100">
                    {modules.map((module, idx) => {
                        const isCompleted = completedModules.includes(module.id);
                        return (
                            <div key={module.id} className="p-4 sm:p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                    ${isCompleted ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}
                  `}>
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <p className={`font-medium ${isCompleted ? 'text-brand-900' : 'text-slate-600'}`}>{module.title}</p>
                                        <p className="text-xs text-slate-400">{module.videos.length} aulas</p>
                                    </div>
                                </div>
                                <div>
                                    {isCompleted ? (
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            Concluído
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                                            Pendente
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
