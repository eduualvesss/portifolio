import { useEffect, useRef, useState } from "react";
import { profile } from "../content.js";
import "../styles/navigation.css";

const NAV_ITEMS = [
  { index: "01", id: "top", href: "#top", label: "Overview" },
  { index: "02", id: "projects", href: "#projects", label: "Projects" },
  { index: "03", id: "about", href: "#about", label: "Background" },
  { index: "04", id: "contact", href: "#contact", label: "Contact" },
];

export default function Navigation({ navMode, onExpand, onCollapse, liveStats }) {
  const [activeSection, setActiveSection] = useState("top");
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [recifeTime, setRecifeTime] = useState("--:--:--");

  const expandBtnRef = useRef(null);
  const collapseBtnRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const isSidebar = navMode === "sidebar";

  useEffect(() => {
    setAvatarFailed(false);
  }, [liveStats?.avatarUrl]);

  useEffect(() => {
    function tick() {
      setRecifeTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "America/Recife",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    }
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    function onScroll() {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      if (window.scrollY < 140) {
        setActiveSection("top");
        return;
      }

      let current = "top";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      }
      setActiveSection(current);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close sidebar with Escape key
  useEffect(() => {
    if (!isSidebar) return undefined;

    function onKeyDown(event) {
      if (event.key === "Escape") {
        hasInteractedRef.current = true;
        onCollapse();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSidebar, onCollapse]);

  // Restore / shift focus without scrolling the page
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const timer = window.setTimeout(() => {
      if (isSidebar) {
        collapseBtnRef.current?.focus({ preventScroll: true });
      } else {
        expandBtnRef.current?.focus({ preventScroll: true });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isSidebar]);

  function handleExpandClick() {
    hasInteractedRef.current = true;
    onExpand();
  }

  function handleCollapseClick() {
    hasInteractedRef.current = true;
    onCollapse();
  }

  function handleSidebarLinkClick() {
    if (window.matchMedia("(max-width: 960px)").matches) {
      hasInteractedRef.current = true;
      onCollapse();
    }
  }

  const showLiveAvatar = Boolean(liveStats?.avatarUrl) && !avatarFailed;

  return (
    <>
      {/* Always-mounted Topbar: slides up smoothly when Sidebar opens */}
      <header
        className={`topbar${isSidebar ? " is-hidden" : ""}`}
        aria-hidden={isSidebar}
      >
        <div className="container topbar__inner">
          <div className="topbar__left">
            <button
              ref={expandBtnRef}
              type="button"
              className="nav-toggle"
              aria-label="Expand sidebar navigation"
              aria-expanded={isSidebar}
              aria-controls="site-sidebar"
              tabIndex={isSidebar ? -1 : 0}
              onClick={handleExpandClick}
            >
              <span className="nav-toggle__bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="nav-toggle__text">SIDEBAR</span>
            </button>

            <a
              href="#top"
              className="topbar__brand"
              tabIndex={isSidebar ? -1 : 0}
            >
              {profile.name.toUpperCase()}
            </a>
          </div>

          <nav className="topbar__nav" aria-label="Primary">
            <ul className="topbar__list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`topbar__link${isActive ? " is-active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                      tabIndex={isSidebar ? -1 : 0}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      {/* Mobile Scrim Overlay (active <= 960px when sidebar is expanded) */}
      <div
        className={`nav-scrim${isSidebar ? " is-visible" : ""}`}
        aria-hidden="true"
        onClick={handleCollapseClick}
      />

      {/* Always-mounted Left Sidebar: glides in from left with staggered links */}
      <aside
        id="site-sidebar"
        className={`sidebar${isSidebar ? " is-open" : ""}`}
        aria-label="Expanded site navigation"
        aria-hidden={!isSidebar}
      >
        <div className="sidebar__top">
          <div className="sidebar__bar">
            <span className="sidebar__bar-label">INDEX</span>
            <button
              ref={collapseBtnRef}
              type="button"
              className="sidebar__collapse"
              aria-label="Collapse sidebar to top bar"
              tabIndex={isSidebar ? 0 : -1}
              onClick={handleCollapseClick}
            >
              <span className="sidebar__collapse-icon" aria-hidden="true">
                <span />
                <span />
              </span>
              <span>TOP BAR</span>
            </button>
          </div>

          <div className="sidebar__identity">
            {showLiveAvatar ? (
              <img
                className="sidebar__avatar"
                src={liveStats.avatarUrl}
                alt={profile.name}
                width="48"
                height="48"
                onError={() => setAvatarFailed(true)}
              />
            ) : (
              <div className="sidebar__avatar sidebar__avatar--fallback" aria-hidden="true">
                EA
              </div>
            )}
            <div className="sidebar__brand">
              <a
                href="#top"
                className="sidebar__name"
                tabIndex={isSidebar ? 0 : -1}
                onClick={handleSidebarLinkClick}
              >
                {profile.name.toUpperCase()}
              </a>
              <span className="sidebar__handle">@{profile.githubUsername}</span>
            </div>
          </div>
        </div>

        <nav className="sidebar__nav" aria-label="Sidebar sections">
          <ul className="sidebar__nav-list">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li
                  key={item.id}
                  className="sidebar__nav-item"
                  style={{ "--nav-delay": `${idx * 40}ms` }}
                >
                  <a
                    href={item.href}
                    className={`sidebar__nav-link${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    tabIndex={isSidebar ? 0 : -1}
                    onClick={handleSidebarLinkClick}
                  >
                    <span className="sidebar__nav-index">{item.index}</span>
                    <span className="sidebar__nav-label">{item.label}</span>
                    {isActive && <span className="sidebar__nav-dot" aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__meta-row">
            <span className="sidebar__meta-label">GITHUB</span>
            <span className="sidebar__meta-value">
              {liveStats
                ? `${liveStats.publicRepos} repos · ${liveStats.followers} followers`
                : "Loading stats..."}
            </span>
          </div>
          <div className="sidebar__meta-row">
            <span className="sidebar__meta-label">RECIFE</span>
            <span className="sidebar__meta-value sidebar__clock">{recifeTime} BRT</span>
          </div>
          <div className="sidebar__links">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isSidebar ? 0 : -1}
            >
              GitHub
            </a>
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isSidebar ? 0 : -1}
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
