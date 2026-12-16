import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:254g5a0541@srit.ac.in" data-cursor="disable">
                254g5a0541@srit.ac.in
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+916300692587" data-cursor="disable">
                +91 63006 92587
              </a>
            </p>
            <h4>Education</h4>
            <p>B.Tech in CSE — Srinivasa Ramanujan Institute of Technology (2025 – 2028) | CGPA: 7.93</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/yanaganitharunkumar"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/yanagani-tharun-kumar-864556325"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="/Tharun_Kumar_Resume.html"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Resume <MdArrowOutward />
            </a>
            <h4 style={{ marginTop: "20px" }}>Languages</h4>
            <p>English • Telugu • Hindi</p>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Yanagani Tharun Kumar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
