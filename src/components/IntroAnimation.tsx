import { useEffect, useState } from 'react';

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Lock scrolling during intro
    document.body.style.overflow = 'hidden';
    const preventTouch = (e: TouchEvent) => e.preventDefault();
    document.addEventListener('touchmove', preventTouch, { passive: false });

    // Show for 2.5 seconds then start transition
    const timer = setTimeout(() => {
      setFadeOut(true);
      
      // Trigger main page immediately when fadeout starts (overlap for no flash)
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      document.removeEventListener('touchmove', preventTouch);
    };
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 bg-black flex flex-col items-center justify-center transition-opacity duration-1500 ease-out ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ touchAction: 'none' }}
    >
      <h2 
        className="text-5xl md:text-7xl font-bold text-white mb-4 opacity-0"
        style={{
          animation: 'slideUpFadeIn 0.6s ease-out forwards'
        }}
      >
        REEZATHAN
      </h2>
      <p 
        className="text-2xl md:text-3xl text-white/90 opacity-0"
        style={{
          animation: 'slideUpFadeIn 0.6s ease-out 0.2s forwards'
        }}
      >
        Advanced Drone Solutions
      </p>
    </div>
  );
}
