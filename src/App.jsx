import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Modules from './pages/Modules';
import ModuleDetail from './pages/ModuleDetail';
import Tasks from './pages/Tasks';
import Progress from './pages/Progress';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="modules" element={<Modules />} />
                    <Route path="modules/:id" element={<ModuleDetail />} />
                    <Route path="tasks" element={<Tasks />} />
                    <Route path="progress" element={<Progress />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
