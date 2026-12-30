import { isRecentlyActive, timeAgo } from "../utils/formatDate.js";
import MarkdownView from "./MarkdownView.jsx";

export default function ProjectDetail({
  project,
  index,
  activeTab,
  onTabChange,
  readmeState,
  onRetryReadme,
}) {
  if (!project) {
    return (
      <div className="explorer__detail explorer__detail--empty">
        <p className="explorer__empty-text">Select a project from the index to inspect details.</p>
      </div>
    );
  }

  const isPrivate = Boolean(project.isPrivate);
  const active = isPrivate || isRecentlyActive(project.updatedAt);
  const partCode = `PRJ-${String(index + 1).padStart(2, "0")}`;

  return (
    <article className="explorer__detail" aria-live="polite">
      <header className="detail__header">
        <div className="detail__title-row">
          <div className="detail__heading-group">
            <span className="detail__code">{partCode}</span>
            <h3 className="detail__title">{project.name}</h3>
          </div>
          {isPrivate ? (
            <span className="status-tag status-tag--private">
              {project.statusLabel || "CLOSED SOURCE"}
            </span>
          ) : (
            <span className={`status-tag ${active ? "status-tag--live" : "status-tag--stale"}`}>
              {active ? "ACTIVE" : "ARCHIVED"}
            </span>
          )}
        </div>

        <dl className="detail__meta">
          <div className="detail__meta-item">
            <dt>{isPrivate ? "Stack" : "Lang"}</dt>
            <dd>{project.language || "n/a"}</dd>
          </div>
          <div className="detail__meta-item">
            <dt>{isPrivate ? "Context" : "Stars"}</dt>
            <dd>
              {isPrivate
                ? project.contextLabel || "Private"
                : `${project.stars} ${project.stars === 1 ? "star" : "stars"}`}
            </dd>
          </div>
          <div className="detail__meta-item">
            <dt>Updated</dt>
            <dd>{timeAgo(project.updatedAt)}</dd>
          </div>
        </dl>

        <div className="detail__controls">
          <div className="detail__tabs" role="tablist" aria-label="Project inspection view">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "overview"}
              className={`detail__tab${activeTab === "overview" ? " is-active" : ""}`}
              onClick={() => onTabChange("overview")}
            >
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "readme"}
              className={`detail__tab${activeTab === "readme" ? " is-active" : ""}`}
              onClick={() => onTabChange("readme")}
            >
              README
            </button>
          </div>

          <div className="detail__actions">
            {isPrivate ? (
              <span className="detail__restricted">Closed source · No public repository</span>
            ) : (
              <>
                {project.homepage && (
                  <a
                    className="detail__action detail__action--primary"
                    href={project.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View live
                  </a>
                )}
                <a
                  className="detail__action"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source
                </a>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="detail__body">
        {activeTab === "overview" ? (
          <div className="detail__overview" role="tabpanel">
            <p className="detail__desc">
              {project.description || "No description provided in the repository."}
            </p>

            {project.topics?.length > 0 && (
              <div className="detail__topics" aria-label="Project topics">
                {project.topics.map((topic) => (
                  <span className="detail__topic" key={topic}>
                    #{topic}
                  </span>
                ))}
              </div>
            )}

            <div className="detail__overview-footer">
              <button
                type="button"
                className="detail__readme-cta"
                onClick={() => onTabChange("readme")}
              >
                {isPrivate ? "Open architecture notes" : "Read full README.md"}
              </button>
            </div>
          </div>
        ) : (
          <div className="detail__readme" role="tabpanel">
            {readmeState.status === "loading" && (
              <p className="detail__readme-status">Loading README from GitHub...</p>
            )}
            {readmeState.status === "error" && (
              <div className="detail__readme-error">
                <p className="detail__readme-status">Could not load this README right now.</p>
                <button type="button" className="notice-bar__retry" onClick={onRetryReadme}>
                  RETRY
                </button>
              </div>
            )}
            {readmeState.status === "loaded" && readmeState.content && (
              <MarkdownView content={readmeState.content} />
            )}
            {readmeState.status === "loaded" && !readmeState.content && (
              <p className="detail__readme-status">No README available for this project.</p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
