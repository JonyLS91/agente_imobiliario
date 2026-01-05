import React, { createContext, useContext, useState } from 'react';
import { modules } from '../data/modules';

const AppContext = createContext();

export function AppProvider({ children }) {
    // --- IN-MEMORY STATE ONLY ---
    // This state resets completely on every page reload.

    // 1. Module Progress
    const [completedModules, setCompletedModules] = useState([]); // Array of IDs

    // 2. Tasks
    const [tasks, setTasks] = useState([
        { id: 1, text: 'Estudar um módulo por 30 minutos', completed: false },
        { id: 2, text: 'Ler 3 anúncios no Idealista e analisar preços', completed: false },
        { id: 3, text: 'Listar 5 contactos da minha rede pessoal (Esfera de Influência)', completed: false },
        { id: 4, text: 'Praticar o pitch de apresentação (frente ao espelho)', completed: false },
        { id: 5, text: 'Ler notícias sobre crédito habitação', completed: false },
    ]);

    // Actions
    const markModuleAsCompleted = (moduleId) => {
        if (!completedModules.includes(moduleId)) {
            setCompletedModules([...completedModules, moduleId]);
        }
    };

    const toggleTask = (taskId) => {
        setTasks(tasks.map(t =>
            t.id === taskId ? { ...t, completed: !t.completed } : t
        ));
    };

    const resetTasks = () => {
        setTasks(tasks.map(t => ({ ...t, completed: false })));
    };

    // Helper Stats
    const stats = {
        modulesCompletedCount: completedModules.length,
        totalModules: modules.length,
        tasksCompletedCount: tasks.filter(t => t.completed).length,
        totalTasks: tasks.length,
        tasksProgress: Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) || 0,
        moduleProgress: Math.round((completedModules.length / modules.length) * 100) || 0,
    };

    return (
        <AppContext.Provider value={{
            completedModules,
            markModuleAsCompleted,
            tasks,
            toggleTask,
            resetTasks,
            stats
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}
