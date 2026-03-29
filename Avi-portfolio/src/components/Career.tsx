import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Analytics & Cloud Architect (Student)</h4>
                <h5>Academic & Foundational Phase</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Ignited my passion for Deep Learning and Data Science. Mastered Python scripting and cloud infrastructure to design predictive AI models and intelligent conversational agents that translate raw data into actionable insights.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Lead Engineer & Cybersecurity Analyst</h4>
                <h5>Independent Product Development</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Architecting state-of-the-art RAG AI Systems and robust full-stack web platforms like the Pilgrim App (Node.js/Flask). Spearheading the "Watch Dog" Cyber Forensic framework to systematically extract, structure, and secure messy browser and system data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
