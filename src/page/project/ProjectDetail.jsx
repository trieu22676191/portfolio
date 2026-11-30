import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { projects } from '../../data/projectsData';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((item) => item.id === Number(id));
  const [showGallery, setShowGallery] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!showGallery) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setShowGallery(false);
      if (event.key === 'ArrowRight') setCurrentImageIndex((index) => (index + 1) % project.images.length);
      if (event.key === 'ArrowLeft') setCurrentImageIndex((index) => (index - 1 + project.images.length) % project.images.length);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [showGallery, project]);

  if (!project) {
    return (
      <section className="project-detail-section">
        <div className="detail-shell detail-not-found">
          <span>404 / PROJECT NOT FOUND</span>
          <h1>This chapter doesn't exist yet.</h1>
          <Link to="/project"><FaArrowLeft aria-hidden="true" /> Back to projects</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="project-detail-section">
      <div className="detail-shell">
        <Link to="/project" className="detail-back"><FaArrowLeft aria-hidden="true" /> ALL PROJECTS</Link>
        <div className="detail-heading">
          <div>
            <p>CASE STUDY / {String(project.id).padStart(2, '0')} <span>✳</span></p>
            <h1>{project.title}</h1>
          </div>
          <span className="detail-category">{project.category.toUpperCase()} PROJECT ↗</span>
        </div>

        <div className="detail-showcase">
          <div className="detail-image-card">
            <div className="detail-card-label"><span>01 / THE PROJECT</span><span>VISUAL PREVIEW ↗</span></div>
            <div className="detail-image-frame"><img src={project.image} alt={`Preview of ${project.title}`} /></div>
            <div className="detail-image-foot"><span>BUILT WITH CURIOSITY</span><span>SCROLL TO EXPLORE ↓</span></div>
          </div>
          <div className="detail-overview-card">
            <div className="detail-card-label"><span>02 / AT A GLANCE</span><span>OVERVIEW.TXT</span></div>
            <div className="detail-overview-body">
              <h2>What it's <em>about.</em></h2>
              <p>{project.description}</p>
              <div className="detail-meta"><span>MY ROLE</span><strong>{project.role}</strong></div>
              {project.teamSize && <div className="detail-meta"><span>TEAM SIZE</span><strong>{project.teamSize} members</strong></div>}
              <div className="detail-links">
                {project.images?.length ? (
                  <button type="button" className="detail-action detail-action-primary" onClick={() => { setCurrentImageIndex(0); setShowGallery(true); }}>
                    <FaExternalLinkAlt aria-hidden="true" /> View gallery
                  </button>
                ) : project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="detail-action detail-action-primary">
                    <FaExternalLinkAlt aria-hidden="true" /> Live demo
                  </a>
                ) : null}
                {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="detail-action detail-action-secondary"><FaGithub aria-hidden="true" /> GitHub</a>}
              </div>
            </div>
          </div>
        </div>

        <div className="detail-deep-dive">
          <div className="detail-build-card">
            <div className="detail-card-label"><span>03 / THE BUILD</span><span>UNDER THE HOOD ↗</span></div>
            <div className="detail-build-content">
              <h2>Made with <em>intention.</em></h2>
              <h3>✳ TECHNOLOGIES</h3>
              <div className="detail-tech-tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <h3>✳ KEY FEATURES</h3>
              <ul className="detail-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </div>
          </div>

          <div className="detail-story-card">
            <div className="detail-card-label"><span>04 / THE PROCESS</span><span>BEHIND THE SCENES</span></div>
            <div className="detail-story-content">
              <h2>From challenge <em>to solution.</em></h2>
              <div className="detail-story-item"><span>01 / CHALLENGE</span><p>{project.challenges}</p></div>
              <div className="detail-story-item"><span>02 / SOLUTION</span><p>{project.solutions}</p></div>
              <div className="detail-story-item"><span>03 / WHAT I LEARNED</span><p>{project.lessonsLearned}</p></div>
              {project.note && <div className="detail-note"><strong>✳ NOTE</strong><p>{project.note}</p></div>}
            </div>
          </div>
        </div>
        <div className="detail-endnote"><span>© 2026 NGUYEN PHU TRIEU</span><Link to="/project">MORE PROJECTS ↗</Link></div>
      </div>

      {showGallery && project.images?.length > 0 && (
        <div className="detail-gallery" role="dialog" aria-modal="true" aria-label={`${project.title} image gallery`}>
          <button type="button" className="detail-gallery-close" aria-label="Close gallery" onClick={() => setShowGallery(false)}><FaTimes aria-hidden="true" /></button>
          <button type="button" className="detail-gallery-nav detail-gallery-prev" aria-label="Previous image" onClick={() => setCurrentImageIndex((index) => (index - 1 + project.images.length) % project.images.length)}><FaChevronLeft aria-hidden="true" /></button>
          <div className="detail-gallery-content">
            <div className="detail-gallery-heading">PROJECT / {String(project.id).padStart(2, '0')} <span>GALLERY VIEW</span></div>
            <img src={project.images[currentImageIndex]} alt={`${project.title} screenshot ${currentImageIndex + 1} of ${project.images.length}`} />
            <div className="detail-gallery-counter">{String(currentImageIndex + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}</div>
          </div>
          <button type="button" className="detail-gallery-nav detail-gallery-next" aria-label="Next image" onClick={() => setCurrentImageIndex((index) => (index + 1) % project.images.length)}><FaChevronRight aria-hidden="true" /></button>
        </div>
      )}
    </section>
  );
};

export default ProjectDetail;
