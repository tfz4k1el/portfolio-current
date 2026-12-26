import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import LoopVideo from "../components/LoopVideo";
import StackIcon from "../components/StackIcon";
import { useTyped } from "../hooks/useTypewriter";
import { PROJECTS } from "../data/projects";
import { CONTACT_EMAIL, PHII_PROJECT_URL, SOCIALS, STACK } from "../data/site";
import { intro, useIntroDone } from "../lib/intro";

const byId = (id) => PROJECTS.find((p) => p.id === id);

const FEATURED = {
  stockbud: { project: byId("stockbud"), caption: "StockBud Motion Graphics" },
  extraordinary: { project: byId("extraordinary"), caption: "Extraordinary Motion Graphics" },
};

const CAN_HOVER =
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(hover: hover)").matches;

function InlineLink({ href, children }) {
  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      className="inline-link"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
        <path d="M1.2 6.8L6.8 1.2M6.8 1.2H2.6M6.8 1.2V5.4" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    </a>
  );
}

function Clip({ featured, className }) {
  const { project, caption } = featured;
  const ref = useRef(null);
  const introDone = useIntroDone();
  const [hovered, setHovered] = useState(false);
  const [seen, setSeen] = useState(false);

  // Touch devices have no hover, so the caption writes itself once the clip scrolls into view.
  useEffect(() => {
    if (CAN_HOVER || !ref.current) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.6 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const active = introDone && (CAN_HOVER ? hovered : seen);
  const [typed, isTyping] = useTyped(`${caption}\nclick to view`, active);
  const [title, hint] = typed.split("\n");

  return (
    <div className={`clip ${className}`} ref={ref}>
      <Link
        to={`/projects?view=${project.id}`}
        className="clip-frame"
        aria-label={`${caption}, click to view`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <LoopVideo src={project.thumb} eager />
      </Link>
      <p className="clip-cap" aria-hidden="true">
        {title}
        {hint !== undefined && (
          <>
            <br />
            <span className="clip-hint">{hint}</span>
          </>
        )}
        {isTyping && <span className="caret" />}
      </p>
    </div>
  );
}

export default function Home() {
  const [blogOpen, setBlogOpen] = useState(false);
  const introDone = useIntroDone();
  // While the swarm rebuilds the page it needs the layout in its final, untransformed state.
  const [rebuilt] = useState(() => intro.swarm && !intro.isDone());
  const stageClass = ["stage", rebuilt && "is-rebuilt", rebuilt && !introDone && "is-held"].filter(Boolean).join(" ");

  return (
    <main className="home">
      <div className={stageClass}>
        <div className="blk blk-intro">
          <svg className="mark" width="30" height="30" viewBox="0 0 28 28" aria-hidden="true">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse key={deg} cx="14" cy="6.6" rx="2.7" ry="5.4" fill="currentColor" transform={`rotate(${deg} 14 14)`} />
            ))}
          </svg>
          <p>
            I&apos;m a UI/UX designer and motion artist who studies engineering, so I design things that look good, are
            easy to use, and actually get built.
          </p>
        </div>

        <Clip featured={FEATURED.stockbud} className="clip-a" />

        <ul className="side-links">
          <li>
            <button
              type="button"
              className={`nav-btn ${blogOpen ? "is-active" : ""}`}
              onClick={() => setBlogOpen((v) => !v)}
              aria-expanded={blogOpen}
            >
              blog
            </button>
            <span className={`side-note ${blogOpen ? "is-open" : ""}`} aria-live="polite">
              {blogOpen ? "coming soon" : ""}
            </span>
          </li>
          <li>
            <Link to="/guestbook" className="nav-btn">
              guestbook
            </Link>
          </li>
        </ul>

        <p className="blk blk-b">
          I&apos;m into psychology too, because why not? Aren&apos;t humans the most interesting creatures on this
          planet?
        </p>

        <Clip featured={FEATURED.extraordinary} className="clip-b" />

        <p className="blk blk-c">
          I work mostly in <InlineLink href="https://www.figma.com">Figma</InlineLink> and{" "}
          <InlineLink href="https://www.adobe.com/products/aftereffects.html">After Effects</InlineLink>, make AMVs on
          the side, and I&apos;m building <InlineLink href={PHII_PROJECT_URL}>Phii</InlineLink>, it is a
          non-competitive community for creatives but more on that later.
        </p>

        <p className="blk blk-d">
          Most of my ideas show up mid-walk, so if you wanna have a walk or a talk,{" "}
          <InlineLink href={`mailto:${CONTACT_EMAIL}`}>get in touch</InlineLink>.
        </p>

        <section className="card card-socials" aria-labelledby="socials-title">
          <h2 id="socials-title">Socials</h2>
          <ul>
            {SOCIALS.map((s) => {
              const Row = s.href ? "a" : "div";
              const external = s.href && !s.href.startsWith("mailto:");
              return (
                <li key={s.label}>
                  <Row
                    className="social-item"
                    {...(s.href ? { href: s.href } : {})}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <span className="social-label">{s.label}</span>
                    <span className="social-handle">{s.handle}</span>
                  </Row>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card card-stack" aria-labelledby="stack-title">
          <h2 id="stack-title">Stack</h2>
          <ul>
            {STACK.map((label) => (
              <li key={label}>
                <StackIcon label={label} color="currentColor" />
                {label}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
