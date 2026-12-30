import { useEffect, useRef, useState } from "react";
import { contact, profile } from "../content.js";
import Reveal from "./Reveal.jsx";
import "../styles/contact.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard?.writeText(profile.email);
    } catch {
      /* Ignore clipboard errors if permission is denied. */
    }
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <Reveal as="h2" className="section-heading">
            {contact.heading}
          </Reveal>
          <Reveal as="p" className="section-lede" delay={0.05}>
            {contact.description}
          </Reveal>
        </div>

        <Reveal as="div" className="contact-strip" delay={0.1}>
          <div className="contact-strip__cell contact-strip__cell--email">
            <div className="contact-strip__top">
              <span className="contact-strip__label">EMAIL</span>
              <button
                type="button"
                className={`contact-strip__copy${copied ? " is-copied" : ""}`}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>
            <a className="contact-strip__value contact-strip__value--email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>

          <div className="contact-strip__cell">
            <span className="contact-strip__label">GITHUB</span>
            <a
              className="contact-strip__value"
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/{profile.githubUsername}
            </a>
          </div>

          <div className="contact-strip__cell">
            <span className="contact-strip__label">LINKEDIN</span>
            <a
              className="contact-strip__value"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/{profile.githubUsername}
            </a>
          </div>

          <div className="contact-strip__cell">
            <span className="contact-strip__label">LOCATION</span>
            <span className="contact-strip__value contact-strip__value--plain">
              {profile.location}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
