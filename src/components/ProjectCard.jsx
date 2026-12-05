import { hrefs } from "../routes";
import { coverMedia } from "../utils";
import Media from "./Media";

const ICON_SIZES = { large: 22, small: 18, mini: 20 };

export default function ProjectCard({ project, size = "large" }) {
  const isMini = size === "mini";
  const cover = coverMedia(project);

  return (
    <a
      className={isMini ? "mini-card" : "proj-card"}
      href={hrefs.project(project.id)}
    >
      <Media
        src={cover.src}
        video={cover.video}
        videoOffsetY={cover.offsetY}
        playOnHover
        alt={project.title}
        iconSize={ICON_SIZES[size]}
      >
        {project.badge && (
          <span className={`media-badge media-badge--${project.badgeColor ?? "gold"}`}>
            {project.badge}
          </span>
        )}
      </Media>
      <div className="card-top">
        <span className="card-title">{project.title}</span>
        {!isMini && <span className="pill-date">{project.date}</span>}
      </div>
      <p className="card-desc">{project.summary}</p>
    </a>
  );
}
