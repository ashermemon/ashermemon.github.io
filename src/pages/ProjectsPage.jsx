import Media from "../components/Media";
import ProjectCard from "../components/ProjectCard";
import ProjectDetail from "../components/ProjectDetail";
import { experience } from "../data/experience";
import { getProject, projects } from "../data/projects";
import { volunteering } from "../data/volunteering";
import { TABS, hrefs } from "../routes";

const mainProjects = projects.filter((project) => !project.older);
const olderProjects = projects.filter((project) => project.older);

function ProjectsTab({ item }) {
  const project = item && getProject(item);
  if (project) return <ProjectDetail key={project.id} project={project} />;

  return (
    <div className="grid-view">
      <div className="proj-grid">
        {mainProjects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      {olderProjects.length > 0 && (
        <>
          <p className="subhead">older projects</p>
          <div className="proj-grid-small">
            {olderProjects.map((p) => (
              <ProjectCard key={p.id} project={p} size="small" />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ExperienceTab() {
  return (
    <div className="exp-grid">
      {experience.map((job) => (
        <div className="exp-card" key={job.org}>
          <Media
            variant="brand"
            src={job.image}
            alt={job.org}
            style={{ background: job.brand.background }}
            fallback={
              <span
                className="brand-word"
                style={{
                  color: job.brand.color,
                  fontSize: "clamp(1.1rem, 2.4vw, 1.6rem)",
                }}
              >
                {job.brand.text}
              </span>
            }
          />
          <div className="card-top">
            <span className="exp-title">{job.role}</span>
            <span className="pill-date">{job.date}</span>
          </div>
          <p className="exp-org">{job.org}</p>
          <p className="exp-desc">{job.summary}</p>
          <ul className="exp-list">
            {job.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function VolunteeringTab() {
  return (
    <div className="vol-grid">
      {volunteering.map((role) => (
        <div className="vol-card" key={role.title}>
          <Media src={role.image} alt={role.org} className={role.logoClass} />
          <div>
            <div className="card-top">
              <span className="exp-title">{role.title}</span>
              <span className="pill-date">{role.date}</span>
            </div>
            <p className="exp-org">{role.org}</p>
            <p className="exp-desc">{role.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProjectsPage({ tab, item }) {
  return (
    <>
      <span className="page-heading">
        <span className="nav-dot" style={{ background: "var(--accent-yellow)" }} />
        <h3>projects and other experience</h3>
      </span>

      <div className="tabs" role="tablist">
        {TABS.map((name) => (
          <a
            key={name}
            href={hrefs.tab(name)}
            role="tab"
            aria-selected={name === tab}
            className={`tab-btn${name === tab ? " active" : ""}`}
          >
            {name}
          </a>
        ))}
      </div>

      <div className="tab-panel" key={tab}>
        {tab === "projects" && <ProjectsTab item={item} />}
        {tab === "experience" && <ExperienceTab />}
        {tab === "volunteering" && <VolunteeringTab />}
      </div>
    </>
  );
}
