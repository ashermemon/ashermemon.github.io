import Media from "../components/Media";
import PreviewLink from "../components/PreviewLink";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import { hrefs } from "../routes";

const featuredProjects = projects.filter((project) => project.featured);

export default function HomePage() {
  return (
    <>
      <h2 className="intro-tagline">hi i'm</h2>
      <h1 className="hero-name">
        Asher
        <br />
        Memon
      </h1>

      <p className="meta-line">
        <span className="chip chip-yellow">grade 12</span>
        <a
          className="u-link"
          style={{ margin: "0 5px" }}
          href="https://www.stgeorges.bc.ca/"
          target="_blank"
          rel="noopener"
        >
          St. George's School
        </a>
        <span style={{ margin: "0 5px" }}>Vancouver, BC</span>
      </p>

      <h2 className="tagline">
        currently exploring{" "}
        <span className="highlight-text">
          ai, game development and robotics
        </span>
      </h2>

      <ul className="bullets">
        <li>
          <span className="arrow">⦾</span>
          <span>
            currently developing at
            <PreviewLink
              className="chip chip-green"
              href={hrefs.tab("experience")}
              image="maize.png"
            >
              Maize
            </PreviewLink>
            , an agricultural drone startup
          </span>
        </li>
        <li>
          <span className="arrow">⦾</span>
          <span>
            founder &amp; developer of{" "}
            <PreviewLink
              className="chip chip-blue"
              href={hrefs.project("meal-mash")}
              image="mealmash.png"
            >
              Meal Mash
            </PreviewLink>
            , generating tasty meals with what you have
          </span>
        </li>
        <li>
          <span className="arrow">⦾</span>
          <span>
            built{" "}
            <PreviewLink
              className="chip chip-lavender"
              href={hrefs.project("eyetype")}
              image="eyetype.png"
            >
              EyeType
            </PreviewLink>
            , free alternative communication through eye tracking
          </span>
        </li>
        <li>
          <span className="arrow">⦾</span>
          <span>
            competing for my school's{" "}
            <a className="u-link" href={hrefs.page("skills")}>
              VEX robotics
            </a>{" "}
            team
          </span>
        </li>
      </ul>

      {/* <span className="section-eyebrow">off screen</span>
      <div className="about-block">
        <Media
          src="charlie2.jpg"
          alt="Asher outdoors"
          className="about-photo"
          iconSize={18}
        />
        <p className="about-text">
          Outside of screens, I enjoy spending time in nature, hitting the gym
          and playing basketball with friends. I also have an orange cat named
          Charlie who's always curled up beside me!
        </p>
      </div> */}

      <div className="section-head">
        <span className="page-heading">
          <span className="dot" /> <b>projects</b>
        </span>
        <a className="section-link u-link" href={hrefs.page("projects")}>
          see all &rarr;
        </a>
      </div>
      <div className="mini-grid">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} size="mini" />
        ))}
      </div>
    </>
  );
}
