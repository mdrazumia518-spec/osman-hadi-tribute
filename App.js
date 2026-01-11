import React, { useEffect, useRef, useState } from 'react';

const App = () => {
  const canvasRef = useRef(null);
  const [glitchOffset, setGlitchOffset] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix Background Setup (Red & Dark for Protest/Memory)
    const characters = "JUSTICEOSMANHADIবিচার";
    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = new Array(columns).fill(1);

    const drawMatrix = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#ff1a1a'; // Red for protest/blood
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const glitchInterval = setInterval(() => {
      setGlitchOffset(Math.random() > 0.8 ? Math.floor(Math.random() * 6) - 3 : 0);
    }, 150);

    const animate = () => {
      drawMatrix();
      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
      clearInterval(glitchInterval);
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center font-serif">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40" />

      {/* Main Tribute Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-2xl">
        
        {/* Memory Photo */}
        <div className="relative mb-8 group">
          <div className="absolute -inset-2 bg-red-600 rounded-lg blur opacity-30 animate-pulse"></div>
          <img 
            src="https://i.ibb.co.com/1fc3BSCg/6278452274006790048.jpg" 
            alt="Osman Hadi"
            className="relative w-48 h-48 md:w-64 md:h-64 object-cover border-4 border-red-600 shadow-2xl rounded-sm"
          />
        </div>

        {/* Text Section */}
        <div className="space-y-4">
          <h2 className="text-white text-xl md:text-2xl tracking-[0.2em] font-light italic">
            IN LOVING MEMORY OF
          </h2>
          
          <h1 
            className="text-5xl md:text-7xl font-bold text-white tracking-tighter"
            style={{ 
                textShadow: '0 0 20px rgba(255, 0, 0, 0.8)',
                transform: `translateX(${glitchOffset}px)`
            }}
          >
            OSMAN HADI
          </h1>

          <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-red-600 to-transparent my-6" />

          <h3 className="text-red-500 text-2xl md:text-4xl font-black tracking-widest uppercase animate-pulse">
            JUSTICE FOR OSMAN HADI
          </h3>

          <p className="text-gray-200 text-xl md:text-2xl font-bold max-w-2xl mt-6 leading-relaxed" style={{ fontFamily: 'noto sans bengali, sans-serif' }}>
            "আমরা ভুলিনি, আমরা ভুলবো না। তাঁর বিদায়ে আমাদের হৃদয় রক্তক্ষরিত। সরকারের কাছে আমাদের দাবি - ওসমান হাদি-র হত্যাকারীদের দ্রুত বিচার চাই।"
          </p>
        </div>

        {/* Footer info */}
        <div className="mt-12 flex flex-col items-center gap-2">
            <span className="text-gray-500 text-xs tracking-widest uppercase">Dedicated by Imran PK</span>
            <div className="flex gap-2">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
                <div className="w-2 h-2 bg-red-600 rounded-full animate-ping delay-75" />
                <div className="w-2 h-2 bg-red-600 rounded-full animate-ping delay-150" />
            </div>
        </div>
      </div>

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 pointer-events-none border-[20px] border-black/50 z-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none" />
      
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;700;900&display=swap');
        
        @keyframes pulse-red {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}} />
    </div>
  );
};

export default App;