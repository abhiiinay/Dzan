import { Link } from 'react-router-dom';
import { projectStatus } from '../data/projects';

// One project card: image (a second image fades in on hover), type tag, status (Completed / Ongoing),
// number, name and location. Links to the project's own page.
// Used on the Projects page and the Home page (dark background).
//   style – optional CSS variables for the Home page layout (--span, --h, --offset)
export default function ProjectCard({ project, num, style }) {
  return (
    <Link to={`/projects/${project.slug}`} className="project" style={style}>
      <div className="project__media">
        <img src={project.image} alt={project.alt} loading="lazy" />
        <img src={project.hoverImg} alt="" className="project__img2" loading="lazy" />
        <span className="pill project__tag">{project.type}</span>
        <span className={`pill project__status${projectStatus(project) === 'Completed' ? ' is-completed' : ''}`}>
          {projectStatus(project)}
        </span>
        <span className="project__badge" aria-hidden="true">View</span>
      </div>
      <div className="project__caption">
        <span className="project__title">
          {num && <span className="project__num">{num}</span>}
          <span className="project__name">{project.name}</span>
        </span>
        <span className="project__place">{project.location}</span>
      </div>
    </Link>
  );
}