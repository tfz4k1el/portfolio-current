import React, { useState } from "react";

const GB_KEY = "guestbook_v1";

const SERIF = "var(--serif)";

export default function Guestbook() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [entries, setEntries] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(GB_KEY));
      if (Array.isArray(stored) && stored.length) return stored;
    } catch {
      // ignore
    }
    return [
      { name: "Hafiz Yoosuf", date: "JUL 4, 2026", message: "Signed my own guestbook to make sure it works." },
    ];
  });

  const fmtDate = () => {
    const m = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const d = new Date();
    return `${m[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  };

  const handleSign = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedMsg) return;

    const newEntries = [
      { name: trimmedName, date: fmtDate(), message: trimmedMsg },
      ...entries,
    ];

    try {
      localStorage.setItem(GB_KEY, JSON.stringify(newEntries));
    } catch {
      // ignore
    }

    setEntries(newEntries);
    setName("");
    setMessage("");
  };

  return (
    <main className="page" data-screen-label="Guestbook">
      <div style={{ paddingBottom: "20px", animation: "pf-in 700ms cubic-bezier(0.16,1,0.3,1) backwards" }}>
        <span className="page-label">GUESTBOOK</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "44px", maxWidth: "560px", width: "100%" }}>
        <form
          onSubmit={handleSign}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            animation: "pf-in 700ms cubic-bezier(0.16,1,0.3,1) 80ms backwards",
          }}
        >
          <input
            className="input-field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            autoComplete="off"
          />
          <textarea
            className="input-field"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Leave a note"
            rows={3}
            style={{ resize: "vertical" }}
          />
          <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start", marginTop: "4px" }}>
            SIGN GUESTBOOK
          </button>
        </form>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            animation: "pf-in 700ms cubic-bezier(0.16,1,0.3,1) 160ms backwards",
          }}
        >
          {entries.map((entry, index) => (
            <div
              key={`${entry.name}-${entry.date}-${index}`}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                animation: "pf-in 500ms cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                <span
                  style={{
                    fontFamily: SERIF,
                    fontSize: "22px",
                    lineHeight: "100%",
                    color: "var(--text-strong)",
                  }}
                >
                  {entry.name}
                </span>
                <span
                  style={{
                    fontSize: "11px",
                    lineHeight: "100%",
                    letterSpacing: "0.08em",
                    color: "var(--muted)",
                  }}
                >
                  {entry.date}
                </span>
              </div>
              <span style={{ fontSize: "14px", lineHeight: "160%", color: "var(--text)", textWrap: "pretty" }}>
                {entry.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
