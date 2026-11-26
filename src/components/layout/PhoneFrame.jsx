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
    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  const isDesktop = windowSize.width > 1024;
  const isTablet = windowSize.width > 480 && windowSize.width <= 1024;

  // Real Xiaomi Redmi 12 5G specifications:
  // - Physical dimensions: 168.6 mm x 76.28 mm (2.21:1 aspect ratio)
  // - Display: 6.79" 1080 x 2460 px (20.5:9 aspect ratio)
  // - Inner screen: exactly 360 x 820 px (820 / 360 = 2.2778, exact 20.5:9 display ratio)
  // - Outer frame: 382 x 846 px (846 / 382 = 2.214, exact 168.6 / 76.28 physical ratio)
  // - Bezels: 11px left/right/top, 15px bottom chin
  const FRAME_WIDTH = 382;
  const FRAME_HEIGHT = 846;

  // Generous padding (at least 48px vertical: 24px top, 24px bottom; 48px horizontal)
  // so the frame, bezels, and soft ambient shadow NEVER touch or clip against viewport edges on any PC/laptop
  const availableHeight = Math.max(220, windowSize.height - 48);
  const availableWidth = Math.max(220, windowSize.width - 48);

  const scaleY = availableHeight / FRAME_HEIGHT;
  const scaleX = availableWidth / FRAME_WIDTH;
  const scale = isDesktop ? Math.min(1, Math.max(0.35, Math.min(scaleX, scaleY))) : 1;

  const scaledWidth = Math.round(FRAME_WIDTH * scale);
  const scaledHeight = Math.round(FRAME_HEIGHT * scale);

  if (isDesktop) {
    return (
      <div className="w-full h-full flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden bg-[var(--bg-page)] select-none">
        {/* Responsive layout wrapper: exact scaled visual size in flexbox so it centers with zero overflow/clipping */}
        <div
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
          }}
          className="relative flex items-center justify-center shrink-0 my-auto"
        >
          {/* Xiaomi Redmi 12 5G Physical Phone Frame */}
          <div
            style={{
              width: `${FRAME_WIDTH}px`,
              height: `${FRAME_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
            }}
            className="absolute shrink-0 p-[11px] pb-[15px] bg-[#14121F] rounded-[42px] shadow-[0_22px_65px_rgba(30,27,58,0.28),0_4px_16px_rgba(0,0,0,0.18),0_0_0_1.5px_rgba(255,255,255,0.14)] border border-[#2B2740] flex flex-col relative"
          >
            {/* Top earpiece speaker slit */}
            <div className="absolute top-[4.5px] left-1/2 -translate-x-1/2 w-14 h-[3px] bg-[#27243A] rounded-full z-50 pointer-events-none" />

            {/* Right Side Buttons: Volume Rocker & Power Button with Fingerprint Sensor */}
            <div className="absolute -right-[3.5px] top-[140px] w-[3.5px] h-[52px] bg-[#28243C] rounded-r-sm border-l border-[#1A1828]" />
            <div className="absolute -right-[3.5px] top-[215px] w-[3.5px] h-[44px] bg-[#221F33] rounded-r-sm border-l border-[#1A1828]" />

            {/* Left Side: SIM Tray */}
            <div className="absolute -left-[3px] top-[125px] w-[3px] h-[24px] bg-[#242136] rounded-l-sm" />

            {/* Inner Screen: exactly 360 x 820 CSS px (Redmi 12 5G 20.5:9 display) */}
            <div className="w-[360px] h-[820px] rounded-[32px] overflow-hidden flex flex-col bg-[#F7F5FF] relative">
              {/* Redmi 12 5G Centered Camera Punch-Hole (DotDisplay) */}
              <div className="absolute top-[8px] left-1/2 -translate-x-1/2 z-50 pointer-events-none flex items-center justify-center">
                <div className="w-[10px] h-[10px] rounded-full bg-[#08070F] ring-[1.5px] ring-[#1E1B2C] flex items-center justify-center shadow-inner">
                  <div className="w-[3px] h-[3px] rounded-full bg-[#1C2646]/80" />
                </div>
              </div>

              {typeof children === 'function' ? children({ isDesktop: true }) : children}
            </div>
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
