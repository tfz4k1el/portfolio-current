// ============================================================================
// RESUME LINK CONFIGURATION
// Paste your Google Drive link between the quotes below:
// Example: export const RESUME_DRIVE_URL = "https://drive.google.com/file/d/YOUR_DRIVE_ID/view";
// If left empty (""), the resume link opens the generated PDF resume (/Hafiz_Yoosuf_Resume.pdf).
// ============================================================================
export const RESUME_DRIVE_URL = "https://drive.google.com/file/d/12jdElhAiJOepG8P84qi3hAqtCrCVo-om/view?usp=sharing";

export const RESUME_URL =
  RESUME_DRIVE_URL && RESUME_DRIVE_URL.trim() !== "" ? RESUME_DRIVE_URL : "/Hafiz_Yoosuf_Resume.pdf";

// ============================================================================
// PROJECT PHII LINK CONFIGURATION
// ============================================================================
export const PHII_PROJECT_URL = "https://phii-topaz.vercel.app/";

export const CONTACT_EMAIL = "hafizyoosuf710@gmail.com";

export const SOCIALS = [
  { label: "Instagram", handle: "z4rchx", href: "https://instagram.com/z4rchx" },
  { label: "X", handle: "z4f3x", href: "https://x.com/z4f3x" },
  { label: "YouTube", handle: "@zafkiel3429", href: "https://www.youtube.com/@zafkiel3429" },
  { label: "Discord", handle: "z4k1el" },
  { label: "WhatsApp", handle: "+91 8592882354", href: "https://wa.me/918592882354" },
  { label: "Mail", handle: "hafizyoosuf710", href: `mailto:${CONTACT_EMAIL}` },
];

export const STACK = [
  "Figma",
  "After Effects",
  "React",
  "TypeScript",
  "Kotlin",
  "Java",
  "Arch Linux",
  "Hyprland",
  "Neovim",
];
