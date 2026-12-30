import { useCallback, useEffect, useState } from "react";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Navigation from "./components/Navigation.jsx";
import Hero from "./components/Hero.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import { getProfile, getRepos } from "./api.js";
import {
  profile as staticProfile,
  excludedRepos,
  privateProjects,
  projectOverrides,
  footer,
} from "./content.js";

const OWN_README_REPO = staticProfile.githubUsername.toLowerCase();
const HIDDEN_REPOS = new Set([OWN_README_REPO, ...excludedRepos.map((name) => name.toLowerCase())]);

function enrichRepo(repo) {
  const override = projectOverrides[repo.name.toLowerCase()];
  if (!override) return repo;

  return {
    ...repo,
    description: override.description || repo.description || null,
    topics: override.topics && override.topics.length > 0 ? override.topics : repo.topics ?? [],
  };
}

export default function App() {
  const [navMode, setNavMode] = useState("top"); // "top" | "sidebar"
  const [liveStats, setLiveStats] = useState(null);
  const [repoStatus, setRepoStatus] = useState("loading");
  const [repos, setRepos] = useState(privateProjects);
  const [isStale, setIsStale] = useState(false);
  const [retryToken, setRetryToken] = useState(0);

  const handleRetryRepos = useCallback(() => {
    setRepoStatus("loading");
    setRetryToken((n) => n + 1);
  }, []);

  const handleExpandNav = useCallback(() => setNavMode("sidebar"), []);
  const handleCollapseNav = useCallback(() => setNavMode("top"), []);

  useEffect(() => {
    const controller = new AbortController();

    getProfile({ signal: controller.signal })
      .then(({ data }) => setLiveStats(data))
      .catch(() => {
        /* Layout renders cleanly even if live stats are unavailable. */
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    getRepos({ signal: controller.signal })
      .then(({ data, isStale: stale }) => {
        const enriched = data
          .filter((repo) => !HIDDEN_REPOS.has(repo.name.toLowerCase()))
          .map(enrichRepo);
        setRepos([...privateProjects, ...enriched]);
        setIsStale(stale);
        setRepoStatus("loaded");
      })
      .catch((err) => {
        if (err?.name === "AbortError") return;
        setRepos(privateProjects);
        setRepoStatus("error");
      });

    return () => controller.abort();
  }, [retryToken]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ScrollProgress />
      <div className="app-shell" data-nav-mode={navMode}>
        <Navigation
          navMode={navMode}
          onExpand={handleExpandNav}
          onCollapse={handleCollapseNav}
          liveStats={liveStats}
        />
        <main id="main-content" className="main-pane">
          <Hero liveStats={liveStats} />
          <ProjectsSection
            status={repoStatus}
            projects={repos}
            isStale={isStale}
            onRetry={handleRetryRepos}
          />
          <About />
          <Contact />
          <footer className="colophon">
            <div className="container colophon__inner">
              <span>
                {staticProfile.name} · {new Date().getFullYear()}
              </span>
              <span>
                {liveStats
                  ? `${liveStats.publicRepos} public repos · ${liveStats.followers} followers · `
                  : ""}
                {footer.note}
              </span>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}
