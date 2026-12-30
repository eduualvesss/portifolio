import { useEffect, useState } from "react";
import { hero, heroBadges, specSheet, profile } from "../content.js";
import Reveal from "./Reveal.jsx";
import "../styles/hero.css";

export default function Hero({ liveStats }) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    setAvatarFailed(false);
  }, [liveStats?.avatarUrl]);

  const showLiveAvatar = Boolean(liveStats?.avatarUrl) && !avatarFailed;

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <Reveal as="p" className="hero__eyebrow">
            <span className="hero__eyebrow-mark" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </Reveal>

          <Reveal as="h1" className="hero__headline" delay={0.04}>
            {hero.headline}
          </Reveal>

          <Reveal as="p" className="hero__subhead" delay={0.08}>
            {hero.subhead}
          </Reveal>

          <Reveal as="ul" className="hero__badges" delay={0.12} aria-label="Core stack">
            {heroBadges.map((badge) => (
              <li className="hero__badge" key={badge}>
                {badge}
              </li>
            ))}
          </Reveal>

          <Reveal as="div" className="hero__actions" delay={0.16}>
            <a className="btn btn--primary" href="#projects">
              View projects
            </a>
            <a
              className="btn btn--secondary"
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/{profile.githubUsername}
            </a>
          </Reveal>
        </div>

        <Reveal as="aside" className="dossier" delay={0.12} aria-label="Profile dossier">
          <div className="dossier__accent" aria-hidden="true" />
          <div className="dossier__header">
            {showLiveAvatar ? (
              <img
                className="dossier__avatar"
                src={liveStats.avatarUrl}
                alt={profile.name}
                width="48"
                height="48"
                onError={() => setAvatarFailed(true)}
              />
            ) : (
              <div className="dossier__avatar dossier__avatar--fallback" aria-hidden="true">
                EA
              </div>
            )}
            <div className="dossier__identity">
              <div className="dossier__handle">@{profile.githubUsername}</div>
              <div className="dossier__sub">Recife, PE · Brazil</div>
            </div>
            <span className="dossier__tag">PROFILE</span>
          </div>

          <dl className="dossier__list">
            {specSheet.map((row) => (
              <div className="dossier__row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
            <div className="dossier__row dossier__row--live">
              <dt>GitHub</dt>
              <dd>
                {liveStats
                  ? `${liveStats.publicRepos} public repos, ${liveStats.followers} followers`
                  : "Loading live stats..."}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
