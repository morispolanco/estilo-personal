
import React from 'react';
import type { AnalysisReport } from '../types';

interface AnalysisReportProps {
  report: AnalysisReport;
}

const ProgressBar: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="w-full">
        <div className="flex justify-between mb-1">
            <span className="text-sm font-medium text-gray-700">{label}</span>
            <span className="text-sm font-medium text-brand-primary">{value.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-brand-secondary h-2.5 rounded-full" style={{ width: `${value}%` }}></div>
        </div>
    </div>
);


const AnalysisReportComponent: React.FC<AnalysisReportProps> = ({ report }) => {
  const { summary, keyTraits, detailedAnalysis } = report;
  const { lexicalAnalysis, syntacticAnalysis, punctuationAnalysis, psychologicalProfile } = detailedAnalysis;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 animate-fade-in">
      <h3 className="text-2xl font-bold text-brand-primary mb-4 border-b-2 border-brand-light pb-2">Informe de Análisis Lingüístico</h3>
      
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-lg text-brand-dark mb-2">Resumen</h4>
        <p className="text-gray-700">{summary}</p>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold text-lg text-brand-dark mb-2">Rasgos Clave</h4>
        <div className="flex flex-wrap gap-2">
          {keyTraits.map((trait, index) => (
            <span key={index} className="bg-brand-secondary text-white px-3 py-1 rounded-full text-sm font-medium">{trait}</span>
          ))}
        </div>
      </div>
      
      <hr className="my-6 border-gray-200"/>

      <h3 className="text-xl font-bold text-brand-primary mb-4">Análisis Detallado</h3>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="font-semibold text-lg text-brand-dark mb-3">Análisis Léxico y Sintáctico</h4>
          <div className="space-y-4">
            <ProgressBar value={lexicalAnalysis.richness} label="Riqueza Léxica" />
            <p className="text-xs text-gray-500 italic ml-2">{lexicalAnalysis.description}</p>
            <ProgressBar value={syntacticAnalysis.complexity} label="Complejidad Sintáctica" />
            <p className="text-xs text-gray-500 italic ml-2">Longitud media de frase: {syntacticAnalysis.avgSentenceLength.toFixed(1)} palabras</p>
             <div className="pt-2">
              <h5 className="text-sm font-medium text-gray-700 mb-2">Uso de la Voz:</h5>
              <div className="flex items-center space-x-4">
                <ProgressBar value={syntacticAnalysis.voiceUsage.active} label="Activa"/>
                <ProgressBar value={syntacticAnalysis.voiceUsage.passive} label="Pasiva"/>
              </div>
            </div>
          </div>
        </div>
        <div>
           <h4 className="font-semibold text-lg text-brand-dark mb-3">Análisis de Puntuación</h4>
           <div className="space-y-3">
             <ProgressBar value={punctuationAnalysis.comma} label="Coma (,)" />
             <ProgressBar value={punctuationAnalysis.period} label="Punto (.)" />
             <ProgressBar value={punctuationAnalysis.colon} label="Dos puntos (:)" />
             <ProgressBar value={punctuationAnalysis.semicolon} label="Punto y coma (;)" />
             <ProgressBar value={punctuationAnalysis.emDash} label="Raya (—)" />
           </div>
        </div>
      </div>

       <div className="mt-8 border-t pt-6">
          <h4 className="font-semibold text-lg text-brand-dark mb-3">Perfil Psicológico</h4>
          <div className="flex flex-col md:flex-row md:items-center md:space-x-8 space-y-4 md:space-y-0">
            <div className="flex items-center">
              <span className="font-medium text-gray-700 mr-2">Sentimiento:</span>
              <span className={`px-3 py-1 text-sm rounded-full ${psychologicalProfile.sentiment.toLowerCase() === 'negativo' ? 'bg-red-100 text-red-800' : psychologicalProfile.sentiment.toLowerCase() === 'positivo' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {psychologicalProfile.sentiment}
              </span>
            </div>
             <div className="flex items-center">
              <span className="font-medium text-gray-700 mr-2">Formalidad:</span>
              <span className="bg-gray-100 text-gray-800 px-3 py-1 text-sm rounded-full">{psychologicalProfile.formality}</span>
            </div>
          </div>
           <div className="mt-4">
            <h5 className="font-medium text-gray-700 mb-2">Tono Detectado:</h5>
            <div className="flex flex-wrap gap-2">
              {psychologicalProfile.tone.map((t, index) => (
                <span key={index} className="bg-brand-accent bg-opacity-20 text-brand-dark px-3 py-1 rounded-full text-sm">{t}</span>
              ))}
            </div>
          </div>
        </div>
    </div>
  );
};

export default AnalysisReportComponent;
