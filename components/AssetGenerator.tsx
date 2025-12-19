import React, { useState } from 'react';
import { generateCampaignImage } from '../services/geminiService';
import { ImageSize } from '../types';

const AssetGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('A delicious, cinematic shot of a Qdoba burrito bowl with fresh guacamole, warm lighting, dark background');
  const [size, setSize] = useState<ImageSize>('1K');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const imageUrl = await generateCampaignImage(prompt, size);
      setGeneratedImage(imageUrl);
    } catch (err) {
      setError("Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-neutral-900 border-l border-white/10 p-6 flex flex-col h-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white mb-1">Creative Studio</h2>
        <p className="text-sm text-neutral-400">Powered by Gemini 3 Pro Image Preview</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">
            Image Prompt
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
            className="w-full bg-neutral-800 border border-neutral-700 rounded-lg p-3 text-white placeholder-neutral-500 focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
            placeholder="Describe the campaign asset you need..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">
            Resolution
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['1K', '2K', '4K'] as ImageSize[]).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`
                  py-2 px-4 rounded-lg text-sm font-bold border transition-all
                  ${size === s 
                    ? 'bg-orange-600 border-orange-500 text-white' 
                    : 'bg-neutral-800 border-neutral-700 text-neutral-400 hover:bg-neutral-700'
                  }
                `}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`
            w-full py-3 px-6 rounded-lg font-bold uppercase tracking-wide transition-all
            ${isGenerating 
              ? 'bg-neutral-700 text-neutral-400 cursor-not-allowed' 
              : 'bg-white text-black hover:bg-orange-500 hover:text-white'
            }
          `}
        >
          {isGenerating ? 'Designing...' : 'Generate Asset'}
        </button>

        {error && (
          <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        {generatedImage && (
          <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-sm text-neutral-400 flex justify-between">
                <span>Result ({size})</span>
                <a 
                    href={generatedImage} 
                    download={`qdoba-campaign-${Date.now()}.png`}
                    className="text-orange-400 hover:text-orange-300 underline"
                >
                    Download
                </a>
            </div>
            <div className="rounded-xl overflow-hidden border border-white/20 shadow-lg group relative">
              <img 
                src={generatedImage} 
                alt="Generated campaign asset" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                 <p className="text-white font-bold">Right click to save</p>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-auto pt-8 text-xs text-neutral-600">
        <p>Internal Use Only • Winona Flagship Campaign</p>
      </div>
    </div>
  );
};

export default AssetGenerator;
