import './About.css';
import { FaGraduationCap, FaBullseye, FaCode, FaServer, FaDatabase, FaTools, FaBookReader } from 'react-icons/fa';

const skillCategories = [
  { name: 'Languages', icon: FaCode, skills: ['JavaScript', 'TypeScript', 'Java', 'Go'] },
  { name: 'Frontend & Mobile', icon: FaCode, skills: ['HTML', 'CSS', 'React', 'React Native', 'Expo'] },
  { name: 'Backend & API', icon: FaServer, skills: ['Node.js', 'NestJS', 'Spring Boot', 'REST API'] },
  { name: 'Databases', icon: FaDatabase, skills: ['PostgreSQL', 'DynamoDB', 'Redis'] },
  { name: 'Tools & Platforms', icon: FaTools, skills: ['Git', 'Docker', 'AWS', 'Figma', 'JIRA'] },
  { name: 'Currently Learning', icon: FaBookReader, skills: ['Next.js', 'Docker Compose', 'CI/CD', 'Clean Architecture', 'Web Performance'] },
];

const coreSkills = [
  'Frontend Development', 'Backend Development', 'Responsive Web Design',
  'RESTful API Integration', 'Problem Solving', 'Team Collaboration', 'Continuous Learning',
];

const milestones = [
  { year: '2022', text: 'Started my Software Engineering journey and built a strong foundation in programming, object-oriented design, and software engineering principles.' },
  { year: '2023', text: 'Explored web development with HTML, CSS, JavaScript, Java, and database systems while strengthening problem-solving skills.' },
  { year: '2024', text: 'Focused on modern Front-End technologies, learning React, TypeScript, Git, and RESTful APIs through personal and academic projects.' },
  { year: '2025 — NOW', text: 'Developed full-stack applications, including an Online Bookstore and a Real-time Chat Application, using React, React Native, Spring Boot, PostgreSQL, Redis, Docker, and WebSocket technologies. Currently preparing to begin my professional career as a Full-Stack Developer.' },
];

const About = () => (
  <section className="about-section" id="about">
    <div className="about-shell">
      <div className="about-hero">
        <div>
          <h1>More than <em>just code.</em></h1>
          <p className="about-hero-description">The person, the path, and the tools behind the work.</p>
        </div>
        <div className="about-hero-note"><span>✳</span> A LITTLE ABOUT MY JOURNEY</div>
      </div>

      <div className="about-overview">
        <article className="about-story">
          <div className="about-card-top"><span>01 / THE STORY</span><span>PROFILE.TXT ↗</span></div>
          <div className="about-story-content">
            <h2>Hi, I'm <span>Nguyen Phu Trieu.</span></h2>
            <p>A final-year <strong>Software Engineering</strong> student at the <strong>Industrial University of Ho Chi Minh City (IUH)</strong> with a passion for creating modern, responsive, and user-centered web applications.</p>
            <p>I build across the stack, from clean, interactive interfaces using <strong>React</strong> and <strong>TypeScript</strong> to backend services with <strong>Spring Boot</strong>, RESTful APIs, and databases. Academic and personal projects have given me hands-on full-stack experience.</p>
            <p>I enjoy turning ideas into functional digital products while continuously improving my skills, exploring new technologies, and following industry best practices. I'm currently seeking an opportunity as a <strong>Full-Stack Developer Intern</strong>, where I can contribute to real-world projects, collaborate with experienced developers, and continue growing as a software engineer.</p>
          </div>
          <div className="about-story-footer"><span>BUILDER AT HEART</span><span>ALWAYS LEARNING ↗</span></div>
        </article>

        <div className="about-facts">
          <article className="about-fact about-education">
            <div className="about-fact-heading"><span>02 / EDUCATION</span><FaGraduationCap aria-hidden="true" /></div>
            <h2>Where it started<span>.</span></h2>
            <p><strong>Industrial University of Ho Chi Minh City (IUH)</strong></p>
            <p>Bachelor of Software Engineering</p>
            <div className="about-fact-foot"><span>2022 — 2026</span><span>VIETNAM ↗</span></div>
          </article>
          <article className="about-fact about-goal">
            <div className="about-fact-heading"><span>03 / CAREER GOAL</span><FaBullseye aria-hidden="true" /></div>
            <h2>What's next<span>?</span></h2>
            <p>To become a professional <strong>Full-Stack Developer</strong> who creates intuitive, accessible, and high-performance web applications. I believe great software is built by combining clean code, thoughtful design, and continuous learning.</p>
          </article>
        </div>
      </div>

      <div className="about-deep-dive">
        <section className="about-skills" aria-labelledby="about-skills-title">
          <div className="about-section-kicker">04 / THE TOOLKIT <span>WHAT I USE</span></div>
          <h2 id="about-skills-title">The tools <em>behind the work.</em></h2>
          <div className="about-skill-groups">
            {skillCategories.map(({ name, icon: Icon, skills }) => (
              <div className="about-skill-row" key={name}>
                <h3><Icon aria-hidden="true" />{name}</h3>
                <div className="about-skill-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="about-core-skills">
            <h3>✳ CORE SKILLS</h3>
            <ul>{coreSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
        </section>

        <section className="about-journey" aria-labelledby="about-journey-title">
          <div className="about-section-kicker">05 / THE JOURNEY <span>STILL IN PROGRESS ↗</span></div>
          <h2 id="about-journey-title">The road <em>so far.</em></h2>
          <div className="about-timeline">
            {milestones.map(({ year, text }) => (
              <div className="about-milestone" key={year}>
                <span className="about-milestone-year">{year}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="about-journey-end">AND THE BEST PART IS STILL AHEAD <span>↗</span></div>
        </section>
      </div>
      <div className="about-endnote"><span>© 2026 NGUYEN PHU TRIEU</span><span>MADE WITH CURIOSITY & CODE ↗</span></div>
    </div>
  </section>
);

export default About;
