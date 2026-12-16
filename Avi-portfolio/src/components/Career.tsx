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
                <h4>Secondary School Certificate (SSC)</h4>
                <h5>Sree Rama Krishna Vidyalayam High School</h5>
              </div>
              <h3>539</h3>
            </div>
            <p>
              Completed Secondary School Certificate (SSC) with 539 marks, building strong analytical and foundational academic skills.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Diploma in Computer Engineering</h4>
                <h5>Vemu Institute of Technology</h5>
              </div>
              <h3>80.68%</h3>
            </div>
            <p>
              Completed Diploma in Computer Engineering with 80.68%, developing core skills in C, Java, Python, and computer science fundamentals.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>ATM Manufacturing & Quality Assurance Intern</h4>
                <h5>Hitachi, Doddaballapur, Bengaluru • Certificate</h5>
              </div>
              <h3>6 MOS</h3>
            </div>
            <p>
              Gained hands-on experience in ATM manufacturing, assembly, quality inspection, functional testing, and hardware verification against established standards.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science & Engineering</h4>
                <h5>Srinivasa Ramanujan Institute of Technology • CGPA: 7.93</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Pursuing B.Tech in CSE (2025 – 2028). Developing console-based applications and Java TCP/IP client-server software while strengthening problem-solving and engineering skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
