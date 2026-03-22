import React, { useState } from 'react';

function AIAutomation() {
  const [expandedCard, setExpandedCard] = useState(null);

  const aiSkills = [
    {
      icon: 'fas fa-brain',
      title: 'AI AGENTS',
      description: 'Designed and deployed intelligent AI agents for task automation, decision-making, and workflow optimization. Proficient in agent architecture and multi-step reasoning.',
      details: [
        'Multi-agent systems architecture',
        'Autonomous decision-making frameworks',
        'Task decomposition & execution',
        'Real-time learning & adaptation'
      ],
      impact: '50+ agents deployed'
    },
    {
      icon: 'fas fa-wand-magic-sparkles',
      title: 'PROMPT ENGINEERING',
      description: 'Expert in crafting effective prompts for LLMs. Specialized in prompt optimization, few-shot learning, and context management for superior AI outputs.',
      details: [
        'Advanced prompt optimization techniques',
        'Few-shot & zero-shot learning',
        'Chain-of-thought reasoning',
        'Context window management'
      ],
      impact: '35% accuracy improvement'
    },
    {
      icon: 'fas fa-cogs',
      title: 'WORKFLOW AUTOMATION (N8N)',
      description: 'Built complex automation workflows using n8n. Integrated multiple APIs and services for seamless data flow and process automation across platforms.',
      details: [
        'Complex workflow orchestration',
        'Multi-API integration',
        'Error handling & retry logic',
        'Real-time data synchronization'
      ],
      impact: '100+ workflows active'
    },
    {
      icon: 'fas fa-robot',
      title: 'AUTOMATION SOLUTIONS',
      description: 'Developed end-to-end automation solutions reducing manual workload by 40-50%. Expertise in RPA, task scheduling, and intelligent process automation.',
      details: [
        'Robotic Process Automation (RPA)',
        'Intelligent task scheduling',
        'Process mining & optimization',
        'Compliance & audit trails'
      ],
      impact: '40-50% workload reduction'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'AI OPTIMIZATION',
      description: 'Optimized AI models and workflows for performance. Implemented cost-effective solutions leveraging AI for business intelligence and data analysis.',
      details: [
        'Model performance tuning',
        'Cost optimization strategies',
        'Inference acceleration',
        'Batch processing optimization'
      ],
      impact: '60% cost reduction'
    },
    {
      icon: 'fas fa-network-wired',
      title: 'INTEGRATION & APIS',
      description: 'Seamlessly integrated AI services with existing systems. Expert in API management, data pipelines, and real-time AI-powered applications.',
      details: [
        'RESTful & GraphQL APIs',
        'Real-time data pipelines',
        'Webhook management',
        'API security & rate limiting'
      ],
      impact: '99.9% uptime'
    }
  ];

  const toggleExpand = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section id="ai-automation" className="ai-automation">
      <div className="container">
        <h2>AI & AUTOMATION</h2>
        <p className="section-intro">Leveraging cutting-edge AI and automation technologies to build intelligent, efficient solutions that drive business value and innovation.</p>
        
        <div className="ai-grid">
          {aiSkills.map((skill, index) => (
            <div 
              key={index} 
              className={`ai-card ${expandedCard === index ? 'expanded' : ''}`}
              onClick={() => toggleExpand(index)}
            >
              <div className="ai-icon">
                <i className={skill.icon}></i>
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              
              {expandedCard === index && (
                <div className="ai-card-expanded">
                  <div className="details-section">
                    <h4>Key Capabilities:</h4>
                    <ul>
                      {skill.details.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="impact-badge">
                    <strong>Impact:</strong> {skill.impact}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="ai-stats">
          <div className="stat-item">
            <h4>50+</h4>
            <p>AI Projects Completed</p>
          </div>
          <div className="stat-item">
            <h4>100+</h4>
            <p>Automation Workflows</p>
          </div>
          <div className="stat-item">
            <h4>40-50%</h4>
            <p>Efficiency Improvement</p>
          </div>
          <div className="stat-item">
            <h4>99.9%</h4>
            <p>System Uptime</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AIAutomation;
