import React, { useRef, useEffect } from 'react';

export default function ScreenContainer({
  children,
  activeTab,
  className = '',
  hasTopPadding = true,
  hasBottomPadding = true,
}) {
  const containerRef = useRef(null);

  // Each screen resets to scroll-top on open as requested in the specification
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeTab]);

  return (
    <div
      ref={containerRef}
      className={`flex-1 w-full overflow-y-auto overflow-x-hidden no-scrollbar min-w-0 relative ${
        hasTopPadding && activeTab !== 'profile' ? 'pt-2' : ''
      } ${hasBottomPadding ? 'pb-6' : ''} ${className}`}
      style={{ paddingBottom: hasBottomPadding ? '24px' : undefined }}
    >
      <div className="w-full animate-fadeIn transition-opacity duration-200">
        {children}
      </div>
    </div>
  );
}
