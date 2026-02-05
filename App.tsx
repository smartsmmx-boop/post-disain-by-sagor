
import React, { useState, useRef } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import PostForm from './components/PostForm';
import PostPreview from './components/PostPreview';
import { PostData } from './types';
import * as htmlToImage from 'html-to-image';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [data, setData] = useState<PostData>({
    profileName: '',
    username: '',
    caption: '',
    profilePic: null,
    likes: '1.2k',
    comments: '450',
    shares: '120',
  });
  const [previewGenerated, setPreviewGenerated] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!previewRef.current) return;
    
    try {
      const dataUrl = await htmlToImage.toPng(previewRef.current, {
        quality: 1,
        pixelRatio: 2, // High DPI download
      });
      const link = document.createElement('a');
      link.download = `sagor-post-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to download image', err);
      alert('Error downloading image. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex flex-col">
      {showSplash && <WelcomeScreen onComplete={() => setShowSplash(false)} />}
      
      {!showSplash && (
        <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 animate-in fade-in duration-700">
          <header className="mb-8 text-center">
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
              Post Web Developer By Sagor
            </h1>
            <p className="text-gray-600 mt-2">Create and download your custom social posts instantly</p>
          </header>

          <div className="w-full flex flex-col lg:flex-row gap-8 items-start justify-center max-w-6xl">
            {/* Input Section */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <PostForm 
                data={data} 
                setData={setData} 
                onGenerate={() => setPreviewGenerated(true)} 
              />
            </div>

            {/* Preview Section */}
            <div className="w-full lg:w-1/2 flex flex-col items-center">
              {previewGenerated ? (
                <div className="w-full flex flex-col items-center space-y-6">
                  <div className="w-full flex justify-center scale-95 md:scale-100 origin-top">
                    <PostPreview data={data} ref={previewRef} />
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center space-x-2 bg-green-600 text-white font-bold px-8 py-3 rounded-xl shadow-lg hover:bg-green-700 transition-all active:scale-95 group"
                  >
                    <svg className="w-5 h-5 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span>Download Image</span>
                  </button>
                </div>
              ) : (
                <div className="w-full h-96 border-4 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 bg-white/50 backdrop-blur-sm">
                  <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="font-medium">Fill the form and click "Generate Preview"</p>
                </div>
              )}
            </div>
          </div>
          
          <footer className="mt-12 text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Post Web Developer By Sagor. All rights reserved.
          </footer>
        </main>
      )}
    </div>
  );
};

export default App;
