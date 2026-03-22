import React from 'react';

function HeroElegant() {
  const renderWords = (text) => {
    return text.split(' ').map((word, index) => (
      <span key={index} className="word">
        {word}
      </span>
    ));
  };

  return (
    <section id="home" className="hero-elegant">
      <div className="container">
        <div className="hero-elegant-content">
          <img 
            src="/images/profile.png" 
            alt="Sanjana Bhardwaj" 
            className="profile-image-elegant"
          />

          <h1 className="hero-headline-elegant">
            {renderWords('SANJANA BHARDWAJ')}
          </h1>

          <p className="hero-subtitle-elegant">
            Full Stack Developer | AI & Automation Specialist
          </p>

          <p className="hero-tagline-elegant">
            Transforming ideas into scalable solutions. Building intelligent systems that drive real-world impact.
            <br />
            <span className="highlight">Expertise in full-stack development, AI automation, and enterprise architecture.</span>
          </p>

          <div className="hero-quick-stats">
            <div className="quick-stat">
              <span className="stat-value">50+</span>
              <span className="stat-text">Projects</span>
            </div>
            <div className="quick-stat">
              <span className="stat-value">100+</span>
              <span className="stat-text">Workflows</span>
            </div>
            <div className="quick-stat">
              <span className="stat-value">6</span>
              <span className="stat-text">Certifications</span>
            </div>
          </div>

          <div className="hero-buttons-elegant">
            <a href="#projects" className="btn-elegant btn-elegant-primary">
              View My Work
            </a>
            <a href="#contact" className="btn-elegant">
              Let's Connect
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroElegant;
