import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import content from '../data/content.json';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const textRefs = useRef([]);
  textRefs.current = [];

  const addToRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  useEffect(() => {
    textRefs.current.forEach((text, i) => {
      gsap.fromTo(text, 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: text,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section className="about-section container" id="about" ref={sectionRef}>
      <div className="about-inner">
        <h2 className="about-heading" ref={addToRefs}>{content.about.heading}</h2>
        <div className="about-content">
          {content.about.paragraphs.map((p, index) => (
            <p key={index} className="about-paragraph" ref={addToRefs}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
