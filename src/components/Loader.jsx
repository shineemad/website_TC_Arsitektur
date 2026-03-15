import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './Loader.css';

const Loader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const textRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentProgress = 0;
    
    // Simulate loading
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 1;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Outro animation
        gsap.to(textRef.current, {
          y: -50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.in"
        });

        gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: "expo.inOut",
          delay: 0.5,
          onComplete: onComplete
        });
      }
      setProgress(currentProgress);
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="loader-wrapper" ref={loaderRef}>
      <div className="loader-percentage" ref={textRef}>
        {progress}%
      </div>
    </div>
  );
};

export default Loader;
