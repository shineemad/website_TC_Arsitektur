import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import content from '../data/content.json';
import './Works.css';

gsap.registerPlugin(ScrollTrigger);

const Works = () => {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  itemsRef.current = [];

  const addToRefs = (el) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  };

  useEffect(() => {
    itemsRef.current.forEach((item, i) => {
      gsap.fromTo(item, 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, []);

  return (
    <section className="works-section container" id="projects" ref={sectionRef}>
      <h2 className="works-heading">SELECTED WORKS</h2>
      
      <div className="works-list">
        {content.projects.map((project, index) => (
          <div 
            key={project.id} 
            className="work-item" 
            ref={addToRefs}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="work-info">
              <h3 className="work-title">{project.title}</h3>
              <span className="work-category">{project.category}</span>
            </div>
            
            <div className={`work-image-wrapper ${hoveredIndex === index ? 'active' : ''}`}>
              <img src={project.image} alt={project.title} className="work-image" />
            </div>
            
            <div className="work-line"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Works;
