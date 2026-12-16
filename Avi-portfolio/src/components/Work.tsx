import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward, MdCode, MdClose, MdOpenInNew } from "react-icons/md";
import { projectCodeMap } from "../data/projectCode";

const GITHUB_REPO_BASE = "https://github.com/yanagani-tharun/tharun-kumar-portfolio";

const projects = [
  {
    title: "Client-Server Messaging App",
    category: "Java Networking Application",
    tools: "Java, Java Swing, Socket Programming, TCP/IP, Multithreading",
    image: "/images/messaging-app.svg",
    link: `${GITHUB_REPO_BASE}/tree/main/projects/client-server-messaging-app`,
  },
  {
    title: "Hitachi ATM QA & Verification",
    category: "6-Month Industry Internship & Certification",
    tools: "ATM Manufacturing, Assembly, Quality Inspection, Functional Testing, Hardware Verification",
    image: "/images/hitachi-atm.svg",
    link: "/Tharun_Kumar_Resume.html",
  },
  {
    title: "Console-Based Applications",
    category: "Core Software Development",
    tools: "C, Java, Python, Problem Solving, Real-World Logic",
    image: "/images/console-apps.svg",
    link: `${GITHUB_REPO_BASE}/tree/main/projects/console-apps`,
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeCodeProject, setActiveCodeProject] = useState<string | null>(null);
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        <div className="carousel-actions">
                          <button
                            type="button"
                            className="work-action-btn"
                            onClick={() => {
                              setActiveCodeProject(project.title);
                              setActiveFileIndex(0);
                            }}
                            data-cursor="disable"
                          >
                            <MdCode /> View Code
                          </button>
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="work-action-link"
                            data-cursor="disable"
                          >
                            <MdOpenInNew /> {project.link.startsWith("http") ? "GitHub" : "Details"}
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} link={project.link} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>

      {activeCodeProject && projectCodeMap[activeCodeProject] && (
        <div
          className="code-modal-backdrop"
          onClick={() => setActiveCodeProject(null)}
        >
          <div
            className="code-modal"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <div className="code-modal-header">
              <div>
                <h4>{activeCodeProject}</h4>
                <span>
                  {projectCodeMap[activeCodeProject][activeFileIndex]?.language}
                </span>
              </div>
              <button
                type="button"
                className="code-modal-close"
                onClick={() => setActiveCodeProject(null)}
                aria-label="Close code viewer"
              >
                <MdClose />
              </button>
            </div>
            <div className="code-modal-tabs">
              {projectCodeMap[activeCodeProject].map((file, idx) => (
                <button
                  type="button"
                  key={file.filename}
                  className={`code-tab ${idx === activeFileIndex ? "code-tab-active" : ""}`}
                  onClick={() => setActiveFileIndex(idx)}
                >
                  {file.filename}
                </button>
              ))}
            </div>
            <pre className="code-modal-pre" data-lenis-prevent>
              <code>{projectCodeMap[activeCodeProject][activeFileIndex]?.code}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default Work;
