import { PAGES, hrefs } from "../routes";
import { imageUrl } from "../utils";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const SOCIALS = [
  { label: "Email", href: "mailto:asheramemon@gmail.com", Icon: MailIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/asher-memon/",
    Icon: LinkedInIcon,
  },
  { label: "GitHub", href: "https://github.com/ashermemon", Icon: GitHubIcon },
];

const CREDITS = [
  { name: "Justin Wu", href: "https://www.justinzwu.com/" },
  { name: "Shayaan Azeem", href: "https://www.shayaanazeem.com/" },
];

const externalProps = (href) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};

export default function Sidebar({ activePage, open, onNavigate }) {
  return (
    <aside
      className={`sidebar${open ? " open" : ""}`}
      onClick={(event) => event.target.closest("a") && onNavigate()}
    >
      <a
        href={hrefs.page("hi")}
        className="logo"
        aria-label="Asher Memon - portfolio"
      >
        <img src={imageUrl("pfp.png")} alt="" />
      </a>

      <nav className="nav" aria-label="Primary">
        {PAGES.map((page) => (
          <a
            key={page}
            href={hrefs.page(page)}
            className={`nav-link${page === activePage ? " active" : ""}`}
            aria-current={page === activePage ? "page" : undefined}
          >
            <span className="nav-dot" />
            {page}
          </a>
        ))}
      </nav>

      <div className="sidebar-spacer" />

      <div className="social-row" aria-label="Social links">
        {SOCIALS.map(({ label, href, Icon }) => (
          <a
            key={label}
            className="icon-btn"
            href={href}
            aria-label={label}
            {...externalProps(href)}
          >
            <Icon />
          </a>
        ))}
      </div>
    </aside>
  );
}
