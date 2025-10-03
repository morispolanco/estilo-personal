
import React, { useState } from 'react';

const AdminPage: React.FC = () => {
    const [adImageUrl, setAdImageUrl] = useState('https://picsum.photos/300/600');
    const [adLink, setAdLink] = useState('#');

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold text-brand-primary mb-6 border-b pb-3">Panel de Administración</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Main Content Area */}
                <div className="flex-grow">
                    <h2 className="text-xl font-semibold text-brand-dark mb-4">Gestión de Contenido</h2>
                    <div className="bg-gray-50 p-8 rounded-lg text-center">
                        <p className="text-gray-500">El contenido principal de la aplicación se gestionaría aquí.</p>
                        <p className="text-sm mt-2 text-gray-400">(Área de marcador de posición)</p>
                    </div>
                </div>

                {/* Sidebar for Advertising */}
                <aside className="w-full md:w-1/3 lg:w-1/4">
                    <div className="bg-gray-100 p-4 rounded-lg border">
                        <h3 className="text-lg font-semibold text-brand-dark mb-4">Publicidad Lateral</h3>
                        
                        <div className="space-y-4 mb-6">
                            <div>
                                <label htmlFor="ad-image-url" className="block text-sm font-medium text-gray-700">URL de la Imagen del Anuncio</label>
                                <input 
                                    type="text" 
                                    id="ad-image-url"
                                    value={adImageUrl}
                                    onChange={(e) => setAdImageUrl(e.target.value)}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                                    placeholder="https://ejemplo.com/imagen.jpg"
                                />
                            </div>
                             <div>
                                <label htmlFor="ad-link" className="block text-sm font-medium text-gray-700">Enlace del Anuncio</label>
                                <input 
                                    type="text" 
                                    id="ad-link"
                                    value={adLink}
                                    onChange={(e) => setAdLink(e.target.value)}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                                    placeholder="https://ejemplo.com"
                                />
                            </div>
                        </div>

                        <h4 className="text-md font-semibold text-gray-800 mb-2">Vista Previa del Anuncio</h4>
                        <div className="border-2 border-dashed border-gray-300 p-2 rounded-md">
                           {adImageUrl ? (
                                <a href={adLink} target="_blank" rel="noopener noreferrer">
                                    <img 
                                        src={adImageUrl} 
                                        alt="Previsualización del anuncio" 
                                        className="w-full h-auto object-cover rounded"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.onerror = null; // prevents looping
                                            target.src = 'https://picsum.photos/seed/error/300/600';
                                        }}
                                    />
                                </a>
                            ) : (
                                <div className="h-64 bg-gray-200 flex items-center justify-center text-gray-500">
                                    El anuncio aparecerá aquí
                                </div>
                            )}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default AdminPage;
