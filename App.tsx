import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ImageGallery from './components/ImageGallery';
import Footer from './components/Footer';
import ErrorAlert from './components/ErrorAlert';
import { generateImagesFromPrompt } from './services/geminiService';
import type { GeneratedImage } from './types';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setImages([]);

    try {
      const generatedImages = await generateImagesFromPrompt(prompt);
      setImages(generatedImages);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error('Image generation failed:', errorMessage);
      setError(`Failed to generate images. ${errorMessage}`);
      setImages([]);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="w-full max-w-4xl">
          <p className="text-center text-lg text-gray-400 mb-8">
            Describe any image you can imagine, and let our AI bring it to life in stunning detail.
          </p>
          <PromptForm
            prompt={prompt}
            setPrompt={setPrompt}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
          {error && <ErrorAlert message={error} />}
          <ImageGallery images={images} isLoading={isLoading} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;