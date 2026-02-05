
import React, { useEffect, useState } from 'react';

interface WelcomeScreenProps {
  onComplete: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    // Fade in
    const fadeTimeout = setTimeout(() => setOpacity(1), 100);
    
    // Hide after 2.5 seconds
    const exitTimeout = setTimeout(() => {
      setOpacity(0);
      setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 500);
    }, 2500);

    return () => {
      clearTimeout(fadeTimeout);
      clearTimeout(exitTimeout);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 transition-opacity duration-500 ease-in-out`}
      style={{ opacity }}
    >
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight animate-float">
          Welcome to Sagor WEB
        </h1>
        <div className="mt-4 h-1 w-24 bg-white/50 mx-auto rounded-full overflow-hidden">
          <div className="h-full bg-white animate-[loading_2s_ease-in-out_infinite]" style={{ width: '40%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
