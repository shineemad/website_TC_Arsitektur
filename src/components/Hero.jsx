import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import content from '../data/content.json';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    // Initial entrance animation
    const tl = gsap.timeline({ delay: 1.2 });
    
    tl.fromTo([title1Ref.current, title2Ref.current], 
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.5, stagger: 0.2, ease: 'power4.out' }
    )
    .fromTo(subtitleRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
      "-=1"
    );

    // Parallax scroll effect
    gsap.to(bgRef.current, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to([title1Ref.current, title2Ref.current], {
      yPercent: -50,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section className="hero-section" ref={heroRef}>
      <div className="hero-bg" ref={bgRef} style={{ backgroundImage: `url(${content.hero.backgroundImage})` }}></div>
      <div className="hero-overlay"></div>
      
      <div className="hero-content container">
        <div className="hero-title-wrapper">
          <h1 className="hero-title">
            <span className="title-line"><span ref={title1Ref} className="opacity-0 block">{content.hero.title1}</span></span>
            <span className="title-line"><span ref={title2Ref} className="opacity-0 block">{content.hero.title2}</span></span>
          </h1>
        </div>
        
        <div className="hero-subtitle-wrapper">
          <p className="hero-subtitle opacity-0" ref={subtitleRef}>
            {content.hero.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
