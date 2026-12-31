import { useState, useEffect } from 'react';

export default function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll > 0) {
      const progress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(progress);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-dark-bg/20 z-50 pointer-events-none">
      <div 
        className="h-full bg-gradient-to-r from-primary-500 via-accent-blue to-accent-cyan transition-all duration-75 ease-out" 
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}
