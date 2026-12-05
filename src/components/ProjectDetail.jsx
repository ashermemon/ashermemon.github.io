import { Fragment } from "react";
import { hrefs } from "../routes";
import { BackIcon } from "./icons";
import Media from "./Media";

export default function ProjectDetail({ project }) {
  const { title, date, tags, description, links = [], images } = project;

  return (
    <div className="detail-view">
      <a className="back-link" href={hrefs.tab("projects")}>
        <BackIcon />
        back to all projects
      </a>
      <div className="detail-top">
        <h2 className="detail-title">{title}</h2>
        <span className="detail-dates">{date.replace(" - ", " — ")}</span>
      </div>
      <div className="detail-tags">
        {Object.entries(tags).map(([label, color]) => (
          <span key={label} className={`chip chip-${color}`}>
            {label}
          </span>
        ))}
      </div>
      <div className="detail-desc">
        {description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {links.length > 0 && (
          <p>
            {links.map((link, index) => (
              <Fragment key={link.href}>
                {index > 0 && <br />}
                <a
                  className="u-link"
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                >
                  {link.label}
                </a>
              </Fragment>
            ))}
          </p>
        )}
      </div>
      <div className="detail-gallery">
        {images.map((image, index) => (
          <Media
            key={image.src ?? image.video}
            src={image.src}
            video={image.video}
            videoOffsetY={image.offsetY}
            alt={`${title} screenshot ${index + 1}`}
            style={image.aspect ? { aspectRatio: image.aspect } : undefined}
          />
        ))}
      </div>
    </div>
  );
}
