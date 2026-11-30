import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import avtPixel from '../../assets/home/avt-pixel.png';
import avtReal from '../../assets/home/avt.jpg';
import cvFile from '../../assets/home/IT_INTERN_NGUYEN_PHU_TRIEU_CV.pdf';
import { FaArrowRight, FaArrowUpRightFromSquare, FaDownload, FaGithub, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa6';
import { FaReact, FaJava, FaHtml5, FaCss3Alt, FaDatabase, FaAws } from 'react-icons/fa';
import { SiTypescript, SiJavascript, SiSpringboot, SiGo, SiExpo, SiPostgresql, SiRedis, SiGit, SiDocker, SiFigma, SiJira, SiNodedotjs, SiNestjs } from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

const skillGroups = [
  { label: 'Languages', skills: [
    { label: 'JavaScript', icon: SiJavascript }, { label: 'TypeScript', icon: SiTypescript },
    { label: 'Java', icon: FaJava }, { label: 'Go', icon: SiGo },
  ] },
  { label: 'Frontend & Mobile', skills: [
    { label: 'HTML', icon: FaHtml5 }, { label: 'CSS', icon: FaCss3Alt },
    { label: 'React', icon: FaReact }, { label: 'React Native', icon: FaReact },
    { label: 'Expo', icon: SiExpo },
  ] },
  { label: 'Backend & API', skills: [
    { label: 'Node.js', icon: SiNodedotjs }, { label: 'NestJS', icon: SiNestjs },
    { label: 'Spring Boot', icon: SiSpringboot }, { label: 'REST API', icon: TbApi },
  ] },
  { label: 'Databases', skills: [
    { label: 'PostgreSQL', icon: SiPostgresql }, { label: 'DynamoDB', icon: FaDatabase },
    { label: 'Redis', icon: SiRedis },
  ] },
  { label: 'Tools & Platforms', skills: [
    { label: 'Git', icon: SiGit }, { label: 'Docker', icon: SiDocker },
    { label: 'AWS', icon: FaAws }, { label: 'Figma', icon: SiFigma },
    { label: 'JIRA', icon: SiJira },
  ] },
];

const orbitSkills = [
  { label: 'React', icon: FaReact, position: 'react' },
  { label: 'TypeScript', icon: SiTypescript, position: 'typescript' },
  { label: 'Go', icon: SiGo, position: 'go' },
  { label: 'Java', icon: FaJava, position: 'java' },
  { label: 'HTML', icon: FaHtml5, position: 'html' },
  { label: 'Spring Boot', icon: SiSpringboot, position: 'spring' },
  { label: 'CSS', icon: FaCss3Alt, position: 'css' },
  { label: 'JavaScript', icon: SiJavascript, position: 'javascript' },
  { label: 'REST APIs', icon: TbApi, position: 'api' },
];

const socials = [
  { label: 'GitHub', url: 'https://github.com/trieu22676191', icon: FaGithub },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nguyenphutrieu2004', icon: FaLinkedin },
  { label: 'Facebook', url: 'https://www.facebook.com/teerius', icon: FaFacebook },
  { label: 'Instagram', url: 'https://www.instagram.com/_teerius_/', icon: FaInstagram },
];

const Home = () => {
  const [showRealPhoto, setShowRealPhoto] = useState(false);

  return (
    <section className="home-section" id="home">
    <div className="home-shell">
      <div className="home-heading-row">
        <div>
          <h1>Building things <em>that click.</em></h1>
        </div>
        <div className="home-availability"><span className="home-status-dot" /> Open to opportunities</div>
      </div>

      <div className="home-workspace">
        <div className="home-intro-panel">
          <div className="home-panel-heading"><span><span className="home-panel-light" /> 01 / INTRODUCING THE HUMAN</span><span>PROFILE.EXE ↗</span></div>

          <div className="home-intro-body">
            <div className="home-hello">Hey there, I'm </div>
            <h2>Nguyen Phu Trieu<span>.</span></h2>
            <div className="home-role"><span className="home-role-icon">✳</span> FULL-STACK DEVELOPER</div>
            <p className="home-bio">
              Final-year Software Engineering student with hands-on experience in building web applications using React, TypeScript, and Spring Boot. Passionate about developing responsive interfaces, backend services, and integrating RESTful APIs. Seeking an Internship to contribute to real-world products while continuously growing as a software engineer.
            </p>
            <div className="home-actions">
              <Link to="/project" className="home-action home-action-primary">Explore my work <FaArrowRight aria-hidden="true" /></Link>
              <Link to="/contact" className="home-action home-action-secondary">Get in touch <FaArrowUpRightFromSquare aria-hidden="true" /></Link>
            </div>
          </div>

          <div className="home-intro-footer"><span>✳ DESIGNING, BUILDING, REPEATING</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>

        <div className="home-visual-panel">
          <div className="home-visual-top"><span>02 / BEHIND THE SCREEN</span><span>FIG. 01 — CLICK TO FLIP</span></div>
          <div className="home-portrait-stage">
            <button
              type="button"
              className={`home-photo-frame${showRealPhoto ? ' is-flipped' : ''}`}
              onClick={() => setShowRealPhoto((current) => !current)}
              aria-pressed={showRealPhoto}
              aria-label={showRealPhoto ? 'Show the pixel-art avatar' : 'Show the real photo'}
              title={showRealPhoto ? 'Show the pixel-art avatar' : 'Show the real photo'}
            >
              <span className="home-photo-3d">
                <span className="home-photo-face home-photo-front"><img src={avtPixel} alt="Pixel-art portrait of Nguyễn Phú Triệu" /></span>
                <span className="home-photo-face home-photo-back" aria-hidden="true"><img src={avtReal} alt="" /></span>
              </span>
            </button>
            <span className="home-orbit-ring">
              {orbitSkills.map(({ label, icon: Icon, position }, index) => (
                <span className="home-orbit-slot" key={label} style={{ '--orbit-angle': `${index * 40}deg`, '--orbit-counter-angle': `${index * -40}deg` }}>
                  <span className={`home-orbit-icon home-orbit-${position}`} title={label} aria-label={label}><Icon aria-hidden="true" /></span>
                </span>
              ))}
            </span>
          </div>
          <div className="home-visual-bottom">
            <span className="home-location">
              <svg className="home-flag" viewBox="0 0 30 20" role="img" aria-label="Vietnam flag">
                <rect width="30" height="20" rx="2.5" fill="#da251d" />
                <path d="M15 4.6 L16.27 8.25 L20.14 8.33 L17.05 10.67 L18.17 14.37 L15 12.16 L11.83 14.37 L12.95 10.67 L9.86 8.33 L13.73 8.25 Z" fill="#ff0" />
              </svg>
              FROM VIETNAM
            </span>
            <span>● ONLINE</span>
          </div>
        </div>
      </div>

      <div className="home-bottom-grid">
        <div className="home-bottom-card home-stack-card">
          <div className="home-bottom-label"><span>03 / TECHNICAL SKILLS</span><span>THE STACK</span></div>
          <div className="home-skill-groups">{skillGroups.map(({ label, skills }) => (
            <div className="home-skill-group" key={label}>
              <h3>{label}</h3>
              <div className="home-skill-list">{skills.map(({ label: skill, icon: Icon }) => <span key={skill}><Icon aria-hidden="true" />{skill}</span>)}</div>
            </div>
          ))}</div>
        </div>
        <div className="home-bottom-card home-connect-card">
          <div className="home-bottom-label"><span>04 / FIND ME</span><span>LET'S CONNECT</span></div>
          <p className="home-connect-note">Open to freelance work, and good conversations about building for the web.</p>
          <ul className="home-connect-facts">
            <li><span>BASED IN</span><strong>Ho Chi Minh City, Vietnam</strong></li>
            <li><span>RESPONSE TIME</span><strong>Usually within 24 hours</strong></li>
          </ul>
          <div className="home-connect-links">
            <div className="home-social-links">{socials.map(({ label, url, icon: Icon }) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon aria-hidden="true" /></a>)}</div>
            <a className="home-cv-link" href={cvFile} download="IT_INTERN_NGUYEN_PHU_TRIEU_CV.pdf">Download CV <FaDownload aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="home-endnote"><span>© 2026 NGUYEN PHU TRIEU</span><span>MADE WITH CURIOSITY & CODE ↗</span></div>
    </div>
  </section>
  );
};

export default Home;
