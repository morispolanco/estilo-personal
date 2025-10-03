import React, { useState, useEffect } from 'react';
import type { AdData } from '../types';

const ADMIN_PASSWORD = 'mp1962';
const LOCAL_STORAGE_KEY = 'adminAdData';

const AdminPage: React.FC = () => {
    // Authentication state
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [loginError, setLoginError] = useState('');

    // Ad data state
    const [adImageUrl, setAdImageUrl] = useState('https://picsum.photos/300/600');
    const [adLink, setAdLink] = useState('#');
    const [adText, setAdText] = useState('');
    const [saveMessage, setSaveMessage] = useState('');

    // Load data from localStorage on component mount
    useEffect(() => {
        const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (savedData) {
            try {
                const data: AdData = JSON.parse(savedData);
                setAdImageUrl(data.imageUrl || 'https://picsum.photos/300/600');
                setAdLink(data.link || '#');
                setAdText(data.text || '');
// FIX: Corrected syntax for the try-catch block. The original code had a malformed catch statement which caused the parser to fail and misinterpret the component's scope.
            } catch (error) {
                console.error("Failed to parse ad data from localStorage", error);
            }
        }
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordInput === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setLoginError('');
        } else {
            setLoginError('Clave incorrecta. Inténtalo de nuevo.');
        }
    };

    const handleSave = () => {
        const data: AdData = {
            imageUrl: adImageUrl,
            link: adLink,
            text: adText,
        };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
        setSaveMessage('¡Configuración guardada con éxito!');
        setTimeout(() => setSaveMessage(''), 3000); // Clear message after 3 seconds
    };
    
    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAdImageUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            // Optional: Handle error if the file is not an image
            console.warn("Please select a valid image file.");
        }
    };


    if (!isAuthenticated) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto mt-10">
                <h1 className="text-2xl font-bold text-brand-primary mb-4 text-center">Acceso de Administrador</h1>
                <p className="text-center text-gray-600 mb-6">Por favor, introduce la clave para continuar.</p>
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 sr-only">Clave</label>
                        <input
                            type="password"
                            id="password"
                            value={passwordInput}
                            onChange={(e) => setPasswordInput(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                            placeholder="Introduce la clave"
                        />
                    </div>
                    {loginError && <p className="text-red-500 text-sm text-center mb-4">{loginError}</p>}
                    <button
                        type="submit"
                        className="w-full px-4 py-2 bg-brand-primary text-white font-semibold rounded-lg hover:bg-blue-800 disabled:bg-gray-400 transition-colors"
                    >
                        Acceder
                    </button>
                </form>
            </div>
        );
    }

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
                                <label htmlFor="ad-image-upload" className="block text-sm font-medium text-gray-700">Subir Imagen del Banner</label>
                                <input 
                                    type="file" 
                                    id="ad-image-upload"
                                    onChange={handleImageUpload}
                                    accept="image/png, image/jpeg, image/gif"
                                    className="mt-1 block w-full text-sm text-gray-500
                                      file:mr-4 file:py-2 file:px-4
                                      file:rounded-full file:border-0
                                      file:text-sm file:font-semibold
                                      file:bg-brand-secondary file:text-white
                                      hover:file:bg-blue-700"
                                />
                                <p className="text-xs text-gray-500 mt-1">Sube una imagen para el anuncio.</p>
                            </div>
                            
                            <div>
                                <label htmlFor="ad-text" className="block text-sm font-medium text-gray-700">Texto del Banner</label>
                                <textarea
                                    id="ad-text"
                                    value={adText}
                                    onChange={(e) => setAdText(e.target.value)}
                                    rows={3}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                                    placeholder="Texto que aparecerá en el banner"
                                />
                            </div>
                             <div>
                                <label htmlFor="ad-link" className="block text-sm font-medium text-gray-700">URL de Destino</label>
                                <input 
                                    type="text" 
                                    id="ad-link"
                                    value={adLink}
                                    onChange={(e) => setAdLink(e.target.value)}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                                    placeholder="https://ejemplo.com"
                                />
                            </div>
                             <button
                                onClick={handleSave}
                                className="w-full px-4 py-2 bg-brand-accent text-brand-dark font-semibold rounded-lg hover:bg-amber-500 disabled:bg-gray-400 transition-colors"
                            >
                                Guardar Banner
                            </button>
                            {saveMessage && <p className="text-green-600 text-sm text-center mt-2">{saveMessage}</p>}
                        </div>

                        <h4 className="text-md font-semibold text-gray-800 mb-2">Vista Previa del Anuncio</h4>
                        <div className="border-2 border-dashed border-gray-300 p-2 rounded-md">
                           {adImageUrl ? (
                                <a href={adLink} target="_blank" rel="noopener noreferrer" className="relative block group">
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
                                    {adText && (
                                        <div className="absolute bottom-0 left-0 right-0 p-2 bg-black bg-opacity-60 text-white text-center text-sm">
                                            {adText}
                                        </div>
                                    )}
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