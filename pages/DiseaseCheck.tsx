import React, { useState } from 'react';
import { Upload, ScanLine, AlertTriangle, CheckCircle, Loader2, Camera } from 'lucide-react';
import { analyzePlantDisease } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

const DiseaseCheck: React.FC = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setSelectedImage(base64String);
        setAnalysis(null); // Reset previous analysis
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    const result = await analyzePlantDisease(selectedImage);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="p-4 md:p-8 animate-fade-in max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 text-red-600 rounded-full mb-4">
            <ScanLine size={32} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">{t.disease_title}</h1>
        <p className="text-gray-500 mt-2">{t.disease_subtitle}</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Camera size={20} />
            {t.upload_plant_image}
        </h2>

        {/* Name Input */}
        <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">{t.crop_name} *</label>
            <input 
                type="text" 
                placeholder="e.g., Rice, Coconut, Pepper, Cardamom..." 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
            />
        </div>

        {/* Image Upload Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 transition-colors relative">
                <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload} 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {selectedImage ? (
                    <img src={selectedImage} alt="Uploaded plant" className="max-h-64 rounded-lg object-contain" />
                ) : (
                    <>
                        <Upload size={40} className="text-gray-400 mb-4" />
                        <p className="font-medium text-gray-700">{t.click_to_upload}</p>
                        <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                    </>
                )}
            </div>

            {/* Action Area */}
            <div className="flex flex-col justify-center items-start space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 w-full">
                    <h3 className="font-bold text-blue-900 text-sm mb-2">{t.tips_results}:</h3>
                    <ul className="text-xs text-blue-800 space-y-1 list-disc list-inside">
                        <li>Take clear, well-lit photos of affected plant parts</li>
                        <li>Include both affected and healthy areas for comparison</li>
                        <li>Capture symptoms from different angles if possible</li>
                    </ul>
                </div>

                <button 
                    onClick={handleAnalyze}
                    disabled={!selectedImage || isAnalyzing}
                    className="w-full py-3 bg-green-600 text-white rounded-lg font-bold shadow-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                    {isAnalyzing ? (
                        <>
                           <Loader2 className="animate-spin" size={20} /> {t.analyzing}
                        </>
                    ) : (
                        <>
                           <ScanLine size={20} /> {t.detect_disease}
                        </>
                    )}
                </button>
            </div>
        </div>

        {/* Results */}
        {analysis && (
            <div className="mt-8 pt-8 border-t border-gray-100 animate-fade-in-up">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="text-green-600" /> {t.analysis_report}
                </h3>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-gray-800 leading-relaxed whitespace-pre-wrap font-medium">
                    {analysis}
                </div>
                <div className="mt-4 p-4 bg-yellow-50 text-yellow-800 rounded-lg text-sm border border-yellow-100 flex gap-2">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <p>{t.ai_disclaimer}</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default DiseaseCheck;