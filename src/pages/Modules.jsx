import React from 'react';
import { modules } from '../data/modules';
import { PlayCircle, Clock, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Modules() {
    const navigate = useNavigate();
    const { completedModules } = useApp();

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-brand-900">Módulos de Formação</h1>
                <p className="text-slate-500 mt-2">O teu caminho para te tornares um especialista, passo a passo.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {modules.map((module) => {
                    const isCompleted = completedModules.includes(module.id);

                    return (
                        <div
                            key={module.id}
                            className={`card group hover:shadow-lg transition-all duration-300 cursor-pointer border-t-4 flex flex-col ${isCompleted ? 'border-t-green-500 bg-green-50/10' : 'border-t-transparent hover:border-t-brand-500'
                                }`}
                            onClick={() => navigate(`/modules/${module.id}`)}
                        >
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-3">
                                    <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${isCompleted ? 'bg-green-100 text-green-700' : 'bg-brand-50 text-brand-700'
                                        }`}>
                                        Módulo {module.id}
                                    </span>
                                    {isCompleted && <CheckCircle size={18} className="text-green-500" />}
                                </div>

                                <h3 className={`font-bold text-lg transition-colors mb-2 ${isCompleted ? 'text-green-900' : 'text-brand-900 group-hover:text-brand-600'
                                    }`}>
                                    {module.title}
                                </h3>

                                <p className="text-slate-500 text-sm line-clamp-3 mb-4">
                                    {module.description}
                                </p>

                                <div className="space-y-2">
                                    {module.topics.slice(0, 2).map((topic, idx) => (
                                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                                            <div className={`w-1.5 h-1.5 rounded-full ${isCompleted ? 'bg-green-300' : 'bg-slate-300'}`}></div>
                                            {topic}
                                        </div>
                                    ))}
                                    {module.topics.length > 2 && (
                                        <div className="text-xs text-brand-500 font-medium pl-3.5">
                                            + {module.topics.length - 2} tópicos
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                                <div className="flex items-center gap-1 text-slate-500">
                                    <PlayCircle size={16} />
                                    <span>{module.videos.length} aulas</span>
                                </div>
                                <span className={`font-medium transition-transform group-hover:translate-x-1 ${isCompleted ? 'text-green-600' : 'text-brand-600'
                                    }`}>
                                    {isCompleted ? 'Rever' : 'Começar'} &rarr;
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
