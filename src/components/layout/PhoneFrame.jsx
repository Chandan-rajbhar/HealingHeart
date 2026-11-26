import React, { useState, useEffect } from 'react';

export default function PhoneFrame({ children }) {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isDesktop = windowSize.width > 1024;
  const isTablet = windowSize.width > 480 && windowSize.width <= 1024;

  // Desktop scaling to ensure the full 840px outer frame fits shorter viewports without cropping
  const scale = isDesktop
    ? Math.min(1, Math.max(0.4, (windowSize.height - 32) / 840))
    : 1;

  if (isDesktop) {
    return (
      <div className="w-full h-full flex items-center justify-center p-4 overflow-hidden bg-[var(--bg-page)]">
        {/* Xiaomi Redmi 12 5G frame: 380 x 840 outer, 10px bezel, 42px radius */}
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
          className="w-[380px] h-[840px] shrink-0 p-[10px] bg-[#1A1828] rounded-[42px] shadow-[0_25px_70px_rgba(109,91,255,0.22),0_0_0_1px_rgba(255,255,255,0.15)] flex flex-col relative transition-transform duration-150"
        >
          {/* Subtle phone speaker slit at top */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#2C2840] rounded-full z-50 pointer-events-none" />

          {/* Inner Screen: exactly 360 x 820 CSS px */}
          <div className="w-[360px] h-[820px] rounded-[32px] overflow-hidden flex flex-col bg-[#F7F5FF] relative">
            {typeof children === 'function' ? children({ isDesktop: true }) : children}
          </div>
        </div>
      </div>
    );
  }

  if (isTablet) {
    return (
      <div className="w-full h-full flex items-center justify-center overflow-hidden bg-[var(--bg-page)]">
        <div className="w-full max-w-[520px] h-full flex flex-col bg-[#F7F5FF] relative shadow-lg">
          {typeof children === 'function' ? children({ isDesktop: false }) : children}
        </div>
      </div>
    );
  }

  // Mobile (<= 480px): No frame, no bezel, no fake status bar, full screen
  return (
    <div className="w-full h-full flex flex-col bg-[#F7F5FF] overflow-hidden relative">
      {typeof children === 'function' ? children({ isDesktop: false }) : children}
    </div>
  );
}
