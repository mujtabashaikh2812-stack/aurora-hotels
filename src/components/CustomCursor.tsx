import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a, input, select, [data-cursor]');
      if (interactive) {
        setIsHovered(true);
        const customText = interactive.getAttribute('data-cursor');
        setCursorText(customText || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Main Cursor Dot */}
      <div 
        className="fixed top-0 left-0 w-3 h-3 bg-aurora-gold rounded-full pointer-events-none z-50 transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      />
      
      {/* Fluid Outer Ring */}
      <div 
        className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full border border-aurora-gold/40 flex items-center justify-center text-[9px] uppercase tracking-widest text-aurora-gold font-sans font-semibold transition-all duration-300 ease-out -translate-x-1/2 -translate-y-1/2 hidden md:flex ${
          isHovered 
            ? 'w-16 h-16 bg-aurora-gold/10 backdrop-blur-sm border-aurora-gold scale-110' 
            : 'w-8 h-8 scale-100'
        }`}
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      >
        {cursorText && <span className="animate-fade-in text-center px-1 leading-none">{cursorText}</span>}
      </div>
    </>
  );
};
