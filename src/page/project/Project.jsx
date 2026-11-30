import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import './Project.css';
import { projects, categories } from '../../data/projectsData';

const Project = () => {
  const [filter, setFilter] = useState('All');
  const filteredProjects = projects
    .filter((project) => filter === 'All' || project.category === filter)
    .sort((first, second) => first.id - second.id);

  return (
    <section className="project-section" id="project">
      <div className="project-shell">
        <div className="project-hero">
          <div>
            <h1>Things I've <em>built.</em></h1>
            <p className="project-subheading">A collection of ideas turned into real, working experiences.</p>
          </div>
        </div>

        <div className="project-filter-panel">
          <div className="project-filters" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                className={`project-filter${filter === category ? ' active' : ''}`}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
                <span>{String(category === 'All' ? projects.length : projects.filter((project) => project.category === category).length).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <Link to={`/project/${project.id}`} className="project-card" key={project.id} aria-label={`View project: ${project.title}`}>
                <div className="project-card-top"><span>PROJECT / {String(project.id).padStart(2, '0')}</span><span>{project.category.toUpperCase()} ↗</span></div>
                <div className="project-card-image"><img src={project.image} alt="" loading="lazy" /></div>
                <div className="project-card-body">
                  <span className="project-card-category">✳ {project.category.toUpperCase()}</span>
                  <h2>
                    {(project.titleLines ?? [project.title]).map((line, index) => (
                      <span key={line}>{index > 0 && <br />}{line}</span>
                    ))}
                  </h2>
                  <p>{project.description}</p>
                  <div className="project-card-tech">
                    {project.technologies.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}
                    {project.technologies.length > 3 && <span>+{project.technologies.length - 3}</span>}
                  </div>
                </div>
                <div className="project-card-foot"><span>VIEW CASE STUDY</span><FaArrowUpRightFromSquare aria-hidden="true" /></div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="project-empty">
            <span>✳ NOTHING HERE YET</span>
            <h2>This chapter is still in the making.</h2>
            <p>There are no projects in {filter} yet. Take a look at everything I've built so far.</p>
            <button type="button" onClick={() => setFilter('All')}>Explore all projects <FaArrowRight aria-hidden="true" /></button>
          </div>
        )}
        <div className="project-endnote"><span>© 2026 NGUYEN PHU TRIEU</span><span>MADE WITH CURIOSITY & CODE ↗</span></div>
      </div>
    </section>
  );
};

export default Project;
