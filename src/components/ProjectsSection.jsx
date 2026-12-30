import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getReadme } from "../api.js";
import { profile, projectsSection } from "../content.js";
import { isRecentlyActive } from "../utils/formatDate.js";
import LedgerStatus from "./LedgerStatus.jsx";
import ProjectDetail from "./ProjectDetail.jsx";
import Reveal from "./Reveal.jsx";
import "../styles/projects.css";

export default function ProjectsSection({ status, projects, isStale, onRetry }) {
  const [activeLang, setActiveLang] = useState("ALL");
  const [selectedId, setSelectedId] = useState(projects[0]?.id ?? null);
  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "readme"
  const [readmeCache, setReadmeCache] = useState({});
  const itemRefs = useRef(new Map());

  const languageTabs = useMemo(() => {
    const counts = new Map();
    for (const p of projects) {
      if (!p.language) continue;
      counts.set(p.language, (counts.get(p.language) || 0) + 1);
    }
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    return [["ALL", projects.length], ...sorted];
  }, [projects]);

  useEffect(() => {
    if (activeLang !== "ALL" && !languageTabs.some(([lang]) => lang === activeLang)) {
      setActiveLang("ALL");
    }
  }, [activeLang, languageTabs]);

  const visibleProjects = useMemo(() => {
    if (activeLang === "ALL") return projects;
    return projects.filter((p) => p.language === activeLang);
  }, [projects, activeLang]);

  // Keep a valid selected project whenever filters or live projects update
  useEffect(() => {
    if (visibleProjects.length === 0) {
      setSelectedId(null);
      return;
    }
    if (!visibleProjects.some((p) => p.id === selectedId)) {
      setSelectedId(visibleProjects[0].id);
    }
  }, [visibleProjects, selectedId]);

  const selectedIndex = useMemo(
    () => visibleProjects.findIndex((p) => p.id === selectedId),
    [visibleProjects, selectedId],
  );
  const selectedProject = selectedIndex >= 0 ? visibleProjects[selectedIndex] : visibleProjects[0] ?? null;

  const loadReadmeFor = useCallback(async (project) => {
    if (!project || project.isPrivate) return;

    setReadmeCache((prev) => {
      const existing = prev[project.id];
      if (existing && (existing.status === "loading" || existing.status === "loaded")) {
        return prev;
      }
      return {
        ...prev,
        [project.id]: { status: "loading", content: null },
      };
    });

    try {
      const { data } = await getReadme(profile.githubUsername, project.name);
      setReadmeCache((prev) => ({
        ...prev,
        [project.id]: { status: "loaded", content: data.content },
      }));
    } catch {
      setReadmeCache((prev) => ({
        ...prev,
        [project.id]: { status: "error", content: null },
      }));
    }
  }, []);

  // Automatically fetch README when user switches to README tab or changes project while on README tab
  useEffect(() => {
    if (activeTab !== "readme" || !selectedProject || selectedProject.isPrivate) return;
    const entry = readmeCache[selectedProject.id];
    if (!entry || entry.status === "idle") {
      loadReadmeFor(selectedProject);
    }
  }, [activeTab, selectedProject, readmeCache, loadReadmeFor]);

  function handleSelectProject(projectId) {
    setSelectedId(projectId);
  }

  function handleListKeyDown(event, index) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const delta = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (index + delta + visibleProjects.length) % visibleProjects.length;
    const nextProject = visibleProjects[nextIndex];
    if (!nextProject) return;
    setSelectedId(nextProject.id);
    itemRefs.current.get(nextProject.id)?.focus();
  }

  const counterText = `${String(visibleProjects.length).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")} · ${
    activeLang === "ALL" ? "CURATED" : activeLang.toUpperCase()
  }`;

  const currentReadmeState = selectedProject
    ? selectedProject.isPrivate
      ? { status: "loaded", content: selectedProject.inlineReadme }
      : readmeCache[selectedProject.id] || { status: "idle", content: null }
    : { status: "idle", content: null };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <Reveal as="h2" className="section-heading">
            {projectsSection.heading}
          </Reveal>
          <Reveal as="p" className="section-lede" delay={0.04}>
            {projectsSection.description}
          </Reveal>
        </div>

        {isStale && status === "loaded" && (
          <p className="notice-bar" role="status">
            {projectsSection.staleState}
          </p>
        )}

        {status === "error" && (
          <div className="notice-bar notice-bar--error" role="alert">
            <span>{projectsSection.errorState}</span>
            {onRetry && (
              <button type="button" className="notice-bar__retry" onClick={onRetry}>
                {projectsSection.retryLabel}
              </button>
            )}
          </div>
        )}

        {projects.length > 0 && (
          <div className="ledger-toolbar">
            <div className="filter-group" role="group" aria-label="Filter projects by stack">
              {languageTabs.map(([lang, count]) => {
                const isActive = activeLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    aria-pressed={isActive}
                    className={`filter-pill${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveLang(lang)}
                  >
                    {lang.toUpperCase()} ({count})
                  </button>
                );
              })}
            </div>
            <span className="ledger-count">{counterText}</span>
          </div>
        )}

        <Reveal as="div" className="explorer" delay={0.08}>
          {status === "loading" && <LedgerStatus label="FETCHING REPOSITORY INDEX" />}

          {status === "loaded" && visibleProjects.length === 0 ? (
            <p className="notice-bar explorer__empty">{projectsSection.emptyState}</p>
          ) : (
            <div className="explorer__body">
              <div
                className="explorer__list"
                role="listbox"
                aria-label="Project index"
              >
                <div className="explorer__list-head">
                  <span>INDEX</span>
                  <span>{String(visibleProjects.length).padStart(2, "0")} ITEMS</span>
                </div>
                {visibleProjects.map((project, index) => {
                  const isSelected = selectedProject?.id === project.id;
                  const isPrivate = Boolean(project.isPrivate);
                  const active = isPrivate || isRecentlyActive(project.updatedAt);
                  const rowIndex = String(index + 1).padStart(2, "0");

                  return (
                    <button
                      key={project.id}
                      ref={(node) => {
                        if (node) itemRefs.current.set(project.id, node);
                        else itemRefs.current.delete(project.id);
                      }}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`explorer__item${isSelected ? " is-selected" : ""}`}
                      onClick={() => handleSelectProject(project.id)}
                      onKeyDown={(e) => handleListKeyDown(e, index)}
                    >
                      <span className="explorer__item-index">{rowIndex}</span>
                      <div className="explorer__item-main">
                        <span className="explorer__item-name">{project.name}</span>
                        <div className="explorer__item-meta">
                          <span className="explorer__item-lang">{project.language || "n/a"}</span>
                          {isPrivate ? (
                            <span className="status-tag status-tag--private">
                              {project.statusLabel || "CLOSED SOURCE"}
                            </span>
                          ) : (
                            <span
                              className={`status-tag ${active ? "status-tag--live" : "status-tag--stale"}`}
                            >
                              {active ? "ACTIVE" : "ARCHIVED"}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <ProjectDetail
                project={selectedProject}
                index={Math.max(selectedIndex, 0)}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                readmeState={currentReadmeState}
                onRetryReadme={() => loadReadmeFor(selectedProject)}
              />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
