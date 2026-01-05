import React from 'react';
import { CheckSquare, Calendar, RefreshCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Tasks() {
    const { tasks, toggleTask, resetTasks, stats } = useApp();

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-brand-900">Tarefas Diárias</h1>
                    <p className="text-slate-500 mt-2">A consistência é o segredo do sucesso no imobiliário.</p>
                </div>
                <div className="text-right hidden sm:block">
                    <p className="text-sm text-slate-400 flex items-center gap-2 justify-end">
                        <Calendar size={16} />
                        {new Date().toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </p>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="card mb-8 bg-brand-900 text-white border-none">
                <div className="flex justify-between items-end mb-2">
                    <span className="font-medium">O teu progresso hoje</span>
                    <span className="text-2xl font-bold">{stats.tasksProgress}%</span>
                </div>
                <div className="w-full bg-brand-800 h-3 rounded-full overflow-hidden">
                    <div
                        className="bg-green-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${stats.tasksProgress}%` }}
                    ></div>
                </div>
                <p className="text-brand-200 text-sm mt-3">
                    {stats.tasksProgress === 100 ? 'Parabéns! Dia produtivo!' : 'Continua assim, estás quase lá.'}
                </p>
            </div>

            {/* Task List */}
            <div className="space-y-4">
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        onClick={() => toggleTask(task.id)}
                        className={`card cursor-pointer transition-all duration-200 flex items-center gap-4 ${task.completed ? 'bg-slate-50 border-slate-200' : 'hover:border-brand-300 hover:shadow-md'
                            }`}
                    >
                        <div className={`
              w-6 h-6 rounded border-2 flex items-center justify-center transition-colors
              ${task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 text-transparent'}
            `}>
                            <CheckSquare size={16} />
                        </div>
                        <span className={`text-lg ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                            {task.text}
                        </span>
                    </div>
                ))}
            </div>

            <button
                onClick={resetTasks}
                className="mt-8 flex items-center gap-2 text-slate-400 hover:text-brand-600 transition-colors mx-auto text-sm"
            >
                <RefreshCcw size={14} />
                Reiniciar tarefas (Simulação de novo dia)
            </button>
        </div>
    );
}
