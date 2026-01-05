import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { modules } from '../data/modules';
import { ArrowLeft, Play, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ModuleDetail() {
    const { id } = useParams();
    const module = modules.find(m => m.id === parseInt(id));
    const { completedModules, markModuleAsCompleted } = useApp();

    // Use state only for the active video, which is fine to reset on navigation
    const [activeVideo, setActiveVideo] = useState(module ? module.videos[0] : null);

    if (!module) {
        return <div className="p-8 text-center">Módulo não encontrado. <Link to="/modules" className="text-brand-600 underline">Voltar</Link></div>;
    }

    const isCompleted = completedModules.includes(module.id);

    return (
        <div className="max-w-6xl mx-auto">
            <Link to="/modules" className="inline-flex items-center gap-2 text-slate-500 hover:text-brand-600 mb-6 transition-colors">
                <ArrowLeft size={18} />
                Voltar aos Módulos
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Video Area */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-black rounded-xl overflow-hidden shadow-lg aspect-video">
                        <iframe
                            width="100%"
                            height="100%"
                            src={activeVideo.url}
                            title={activeVideo.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-brand-900 mb-2">{activeVideo.title}</h1>
                        <p className="text-slate-600">{module.description}</p>
                    </div>
                </div>

                {/* Playlist Sidebar */}
                <div className="space-y-6">
                    <div className="card">
                        <h3 className="font-bold text-lg text-brand-900 mb-4 border-b border-slate-100 pb-2">
                            Conteúdo do Módulo
                        </h3>
                        <div className="space-y-2">
                            {module.videos.map((video, idx) => (
                                <button
                                    key={video.id}
                                    onClick={() => setActiveVideo(video)}
                                    className={`w-full text-left p-3 rounded-lg flex items-start gap-3 transition-colors ${activeVideo.id === video.id
                                            ? 'bg-brand-50 border border-brand-200'
                                            : 'hover:bg-slate-50'
                                        }`}
                                >
                                    <div className={`mt-0.5 min-w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${activeVideo.id === video.id ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-600'
                                        }`}>
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <p className={`text-sm font-medium ${activeVideo.id === video.id ? 'text-brand-900' : 'text-slate-700'
                                            }`}>
                                            {video.title}
                                        </p>
                                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                                            <Play size={12} /> Aula em vídeo
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>

                        <div className="mt-8 pt-4 border-t border-slate-100">
                            {isCompleted ? (
                                <div className="w-full bg-green-100 text-green-700 py-2 px-4 rounded-lg flex items-center justify-center gap-2 font-medium">
                                    <CheckCircle2 size={18} />
                                    Módulo Concluído
                                </div>
                            ) : (
                                <button
                                    onClick={() => markModuleAsCompleted(module.id)}
                                    className="w-full btn-primary bg-slate-900 hover:bg-slate-800"
                                >
                                    <CheckCircle2 size={18} />
                                    Marcar Módulo como Concluído
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-800">
                        <p className="font-semibold mb-1">Dica de Estudo:</p>
                        <p>Toma notas dos pontos chave de cada vídeo para reveres mais tarde.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
