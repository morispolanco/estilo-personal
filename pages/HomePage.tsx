import React, { useState, useEffect } from 'react';
import { analyzeText, createStyle, adaptText } from '../services/geminiService';
import type { AnalysisReport, AdData } from '../types';
import { LoadingState } from '../types';
import AnalysisReportComponent from '../components/AnalysisReport';
import Loader from '../components/Loader';
import AdBanner from '../components/AdBanner';

const Step: React.FC<{ number: number; title: string; children: React.ReactNode }> = ({ number, title, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-8">
    <div className="flex items-center mb-4">
      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-brand-primary text-white font-bold text-lg mr-4">
        {number}
      </div>
      <h2 className="text-2xl font-bold text-brand-dark">{title}</h2>
    </div>
    <div className="pl-14">{children}</div>
  </div>
);


const HomePage: React.FC = () => {
  const [textToAnalyze, setTextToAnalyze] = useState('');
  const [textToAdapt, setTextToAdapt] = useState('');
  const [analysisReport, setAnalysisReport] = useState<AnalysisReport | null>(null);
  const [createdStyle, setCreatedStyle] = useState<string | null>(null);
  const [adaptedText, setAdaptedText] = useState<string | null>(null);
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [adData, setAdData] = useState<AdData | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('adminAdData');
    if (savedData) {
      try {
        const data: AdData = JSON.parse(savedData);
        // If an image URL is saved, display the ad.
        if (data.imageUrl) {
            setAdData(data);
        }
      } catch (error) {
        console.error("Failed to parse ad data from localStorage", error);
      }
    }
  }, []);
  
  const handleAnalyze = async () => {
    if (!textToAnalyze.trim()) {
      setError("Por favor, introduce un texto para analizar.");
      return;
    }
    setError(null);
    setAnalysisReport(null);
    setCreatedStyle(null);
    setAdaptedText(null);
    setLoading(LoadingState.ANALYZING);
    try {
      const report = await analyzeText(textToAnalyze);
      setAnalysisReport(report);
      setLoading(LoadingState.CREATING_STYLE);
      const style = await createStyle(report);
      setCreatedStyle(style);
    } catch (err: any) {
      setError(err.message || "Ocurrió un error desconocido.");
    } finally {
      setLoading(LoadingState.IDLE);
    }
  };

  const handleAdapt = async () => {
    if (!textToAdapt.trim() || !createdStyle) {
      setError("Por favor, introduce un texto para adaptar y asegúrate de que se ha creado un estilo.");
      return;
    }
    setError(null);
    setAdaptedText(null);
    setLoading(LoadingState.ADAPTING);
    try {
      const result = await adaptText(textToAdapt, createdStyle);
      setAdaptedText(result);
    } catch (err: any) {
      setError(err.message || "Ocurrió un error desconocido.");
    } finally {
      setLoading(LoadingState.IDLE);
    }
  };

  const getLoaderMessage = () => {
    switch (loading) {
      case LoadingState.ANALYZING:
        return "Realizando análisis forense...";
      case LoadingState.CREATING_STYLE:
        return "Creando estilo de escritura...";
      case LoadingState.ADAPTING:
        return "Adaptando texto al nuevo estilo...";
      default:
        return "";
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
        <main className="flex-grow w-full md:w-2/3 lg:w-3/4">
            <div className="space-y-8">
            <div className="text-center bg-brand-light p-6 rounded-lg">
                <h1 className="text-4xl font-extrabold text-brand-primary mb-2">Transforma tu Escritura con IA</h1>
                <p className="text-lg text-brand-dark max-w-3xl mx-auto">
                Esta herramienta analiza tu texto para descubrir tu perfil de escritor, crea un estilo único basado en ese análisis, y luego adapta otros textos generados por IA a tu nuevo estilo personalizado.
                </p>
            </div>

            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">{error}</div>}

            <Step number={1} title="Analiza tu Texto">
                <p className="text-gray-600 mb-4">Pega un texto escrito por ti para realizar el análisis lingüístico y descubrir tu perfil de autor.</p>
                <textarea
                className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition"
                placeholder="Escribe o pega tu texto aquí..."
                value={textToAnalyze}
                onChange={(e) => setTextToAnalyze(e.target.value)}
                disabled={loading !== LoadingState.IDLE}
                />
                <button
                onClick={handleAnalyze}
                disabled={loading !== LoadingState.IDLE}
                className="mt-4 px-6 py-2 bg-brand-primary text-white font-semibold rounded-lg hover:bg-blue-800 disabled:bg-gray-400 transition-colors"
                >
                Analizar y Crear Estilo
                </button>
            </Step>

            {loading !== LoadingState.IDLE && loading !== LoadingState.ADAPTING && <Loader message={getLoaderMessage()} />}

            {analysisReport && createdStyle && (
                <>
                <Step number={2} title="Informe y Estilo Creado">
                    <div className="space-y-6">
                        <AnalysisReportComponent report={analysisReport} />
                        <div className="mt-6 bg-amber-50 p-6 rounded-lg border border-brand-accent">
                            <h3 className="text-xl font-bold text-brand-dark mb-2">Estilo de Escritura Creado</h3>
                            <div className="prose" dangerouslySetInnerHTML={{ __html: createdStyle }} />
                        </div>
                    </div>
                </Step>


                <Step number={3} title="Adapta un Texto">
                    <p className="text-gray-600 mb-4">Ahora, pega un texto generado por IA del mismo género que el original. Lo adaptaremos al estilo que acabamos de crear para ti.</p>
                    <textarea
                    className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition"
                    placeholder="Pega aquí el texto generado por IA que quieres adaptar..."
                    value={textToAdapt}
                    onChange={(e) => setTextToAdapt(e.target.value)}
                    disabled={loading !== LoadingState.IDLE}
                    />
                    <button
                    onClick={handleAdapt}
                    disabled={loading !== LoadingState.IDLE}
                    className="mt-4 px-6 py-2 bg-brand-accent text-brand-dark font-semibold rounded-lg hover:bg-amber-500 disabled:bg-gray-400 transition-colors"
                    >
                    Adaptar Texto
                    </button>
                    {loading === LoadingState.ADAPTING && <div className="mt-4"><Loader message={getLoaderMessage()} /></div>}
                    {adaptedText && (
                    <div className="mt-6 bg-green-50 p-6 rounded-lg border border-green-300">
                        <h3 className="text-xl font-bold text-green-800 mb-2">Texto Adaptado</h3>
                        <p className="text-gray-800 whitespace-pre-wrap">{adaptedText}</p>
                    </div>
                    )}
                </Step>
                </>
            )}
            </div>
        </main>
        {adData && (
            <div className="w-full md:w-1/3 lg:w-1/4">
              <AdBanner imageUrl={adData.imageUrl} link={adData.link} text={adData.text} />
            </div>
        )}
    </div>
  );
};

export default HomePage;