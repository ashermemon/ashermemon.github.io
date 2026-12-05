import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import { MenuIcon, MoonIcon, SunIcon } from "./components/icons";
import { useHashRoute } from "./hooks/useHashRoute";
import { useTheme } from "./hooks/useTheme";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import SkillsPage from "./pages/SkillsPage";

export default function App() {
  const route = useHashRoute();
  const [theme, toggleTheme] = useTheme();
  const [menuOpenAt, setMenuOpenAt] = useState(null);
  const menuOpen = menuOpenAt === route.hash;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.hash]);

  const toggleMenu = () => setMenuOpenAt(menuOpen ? null : route.hash);
  const closeMenu = () => setMenuOpenAt(null);

  return (
    <>
      <div className="mobile-topbar">
        <button className="menu-toggle" aria-label="Open menu" onClick={toggleMenu}>
          <MenuIcon />
        </button>
        <div style={{ width: 36 }} />
      </div>
      <div
        className={`sidebar-backdrop${menuOpen ? " open" : ""}`}
        onClick={closeMenu}
      />

      <Sidebar activePage={route.page} open={menuOpen} onNavigate={closeMenu} />

      <div className="topbar">
        <button className="icon-btn" aria-label="Toggle theme" onClick={toggleTheme}>
          {theme === "light" ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>

      <main className="content">
        <div className="content-inner">
          <section className="page" key={route.page}>
            {route.page === "hi" && <HomePage />}
            {route.page === "projects" && (
              <ProjectsPage tab={route.tab} item={route.item} />
            )}
            {route.page === "skills" && <SkillsPage />}
          </section>
        </div>
      </main>
    </>
  );
}
