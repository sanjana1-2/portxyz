import React from 'react';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>ABOUT</h2>
        <div className="about-content">
          <div className="about-grid">
            <div className="about-text">
              <p className="about-intro">
                Computer Science student at Lovely Professional University with a passion for building scalable, intelligent systems that solve real-world problems.
              </p>
              <p className="about-description">
                Full-stack developer and AI automation specialist. I combine deep technical expertise with creative problem-solving to deliver enterprise-grade solutions. 
                From architecting microservices to deploying AI agents, every project reflects my commitment to excellence and innovation.
              </p>
              
              <div className="about-highlights">
                <div className="highlight-item">
                  <h4>🚀 What I Do</h4>
                  <p>Build full-stack applications, design AI automation workflows, and architect scalable systems that drive business value.</p>
                </div>
                <div className="highlight-item">
                  <h4>💡 My Approach</h4>
                  <p>Clean code, thoughtful design, and performance-first mindset. Every decision is intentional, every implementation is optimized.</p>
                </div>
                <div className="highlight-item">
                  <h4>🎯 My Focus</h4>
                  <p>Full-stack development, AI & automation, cloud architecture, and building products that users love.</p>
                </div>
              </div>

              <div className="about-stats">
                <div className="stat">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">PROJECTS BUILT</div>
                </div>
                <div className="stat">
                  <div className="stat-number">6</div>
                  <div className="stat-label">CERTIFICATIONS</div>
                </div>
                <div className="stat">
                  <div className="stat-number">100+</div>
                  <div className="stat-label">WORKFLOWS DEPLOYED</div>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img src="/images/SANJANA2.png" alt="Sanjana Bhardwaj" className="about-photo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
