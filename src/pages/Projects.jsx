import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import LoopVideo from "../components/LoopVideo";
import { PROJECTS } from "../data/projects";

// Desktop scatter, measured on a 1200 x 1140 canvas: left, top and width of each item.
const DESK_W = 1200;
const DESK_H = 1140;

const LAYOUT = {
  stockbud: { l: 430, t: 30, w: 270 },
  noveo: { l: 100, t: 110, w: 250 },
  "pixel-art-game": { l: 950, t: 50, w: 165 },
  t2chat: { l: 20, t: 370, w: 250 },
  vireclub: { l: 915, t: 370, w: 250 },
  vire: { l: 70, t: 620, w: 240 },
  infinity: { l: 1000, t: 610, w: 140 },
  nxstudio: { l: 470, t: 820, w: 250 },
  "muster-ai": { l: 770, t: 920, w: 250 },
  extraordinary: { l: 130, t: 880, w: 270 },
};

const FOLDERS = [
  { name: "motion", mediaType: "video", l: 770, t: 150, w: 84 },
  { name: "ui", mediaType: "image", l: 330, t: 770, w: 84 },
];

const place = ({ l, t, w } = { l: 0, t: 0, w: 240 }) => ({
  "--l": `${(l / DESK_W) * 100}%`,
  "--t": `${(t / DESK_H) * 100}%`,
  "--w": `${(w / DESK_W) * 100}%`,
});

const fileName = (project) => `${project.id}.${project.src.split(".").pop()}`;

function FolderIcon({ name }) {
  const gradientId = `folder-${name}`;
  return (
    <svg viewBox="0 0 96 76" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a3cdf4" />
          <stop offset="1" stopColor="#5f9fde" />
        </linearGradient>
      </defs>
      <path d="M4 12a6 6 0 0 1 6-6h23a6 6 0 0 1 4.6 2.2l3.7 4.3H86a6 6 0 0 1 6 6V24H4z" fill="#7fb3e6" />
      <rect x="4" y="17" width="88" height="55" rx="6" fill={`url(#${gradientId})`} />
    </svg>
  );
}

function Viewer({ project, onClose }) {
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <div className="viewer-window" onClick={(e) => e.stopPropagation()}>
        <div className="viewer-bar">
          <span>{fileName(project)}</span>
          <button type="button" ref={closeRef} onClick={onClose}>
            close · esc
          </button>
        </div>
        <div className="viewer-media" style={{ "--ar": project.aspect }}>
          {project.mediaType === "video" ? (
            <video src={project.src} controls autoPlay loop muted playsInline />
          ) : (
            <img src={project.src} alt={`${project.title} project preview`} />
          )}
        </div>
        <div className="viewer-info">
          <h2>{project.title}</h2>
          <span className="viewer-category">{project.category}</span>
          <p>{project.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [folder, setFolder] = useState(null);

  const viewing = PROJECTS.find((p) => p.id === searchParams.get("view")) || null;
  const filterType = FOLDERS.find((f) => f.name === folder)?.mediaType || null;

  return (
    <main className="projects" data-portfolio>
      <div className="desk">
        <h1 className="desk-title">
          <span>Selected</span>
          <span className="desk-title-boxed">
            Work
            {["nw", "n", "ne", "e", "se", "s", "sw", "w"].map((pos) => (
              <i key={pos} className={`handle handle-${pos}`} aria-hidden="true" />
            ))}
            <svg className="desk-cursor" width="18" height="24" viewBox="0 0 18 24" aria-hidden="true">
              <path
                d="M1.5 1.5v17l4.4-4.2 3 7 2.6-1.1-3-6.9h6.3z"
                fill="#ffffff"
                stroke="#1b1a18"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </h1>

        {FOLDERS.map((f, i) => (
          <button
            key={f.name}
            type="button"
            className={`file folder ${folder === f.name ? "is-selected" : ""}`}
            style={{ ...place(f), animationDelay: `${120 + i * 60}ms` }}
            onClick={() => setFolder(folder === f.name ? null : f.name)}
            aria-pressed={folder === f.name}
            aria-label={`Show only ${f.name} projects`}
          >
            <span className="folder-icon">
              <FolderIcon name={f.name} />
            </span>
            <span className="file-name">{f.name}</span>
          </button>
        ))}

        {PROJECTS.map((p, i) => {
          const dimmed = filterType && p.mediaType !== filterType;
          return (
            <button
              key={p.id}
              type="button"
              className={`file ${dimmed ? "is-dim" : ""}`}
              style={{ ...place(LAYOUT[p.id]), animationDelay: `${160 + i * 45}ms` }}
              onClick={() => setSearchParams({ view: p.id })}
              aria-label={`Open ${p.title}`}
              tabIndex={dimmed ? -1 : 0}
            >
              <span className="file-thumb" style={{ aspectRatio: p.aspect }}>
                {p.mediaType === "video" ? (
                  <LoopVideo src={p.src} />
                ) : (
                  <img src={p.src} alt="" loading="lazy" decoding="async" />
                )}
              </span>
              <span className="file-name">{fileName(p)}</span>
            </button>
          );
        })}
      </div>

      {viewing && <Viewer project={viewing} onClose={() => setSearchParams({}, { replace: true })} />}
    </main>
  );
}
