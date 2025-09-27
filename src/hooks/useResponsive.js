import { useState, useEffect } from 'react';

const useResponsive = () => {
  const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });

  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (windowSize.width) {
      setIsMobile(windowSize.width < 768);
      setIsTablet(windowSize.width >= 768 && windowSize.width < 1024);
      setIsDesktop(windowSize.width >= 1024);
    }
  }, [windowSize.width]);

  return {
    windowSize,
    isMobile,
    isTablet,
    isDesktop,
  };
};

export default useResponsive;