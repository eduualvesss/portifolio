import { about } from "../content.js";
import Reveal from "./Reveal.jsx";
import "../styles/about.css";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <Reveal as="h2" className="section-heading">
            {about.heading}
          </Reveal>
        </div>

        <div className="about__grid">
          <div className="about__body">
            {about.paragraphs.map((paragraph, i) => (
              <Reveal as="p" key={i} delay={i * 0.04}>
                {paragraph}
              </Reveal>
            ))}
          </div>

          <Reveal as="aside" className="hardware-box" delay={0.08} aria-label={about.hardwareTitle}>
            <div className="hardware-box__header">{about.hardwareTitle}</div>
            <dl className="hardware-box__list">
              {about.hardwareSpecs.map((item) => (
                <div className="hardware-box__row" key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
