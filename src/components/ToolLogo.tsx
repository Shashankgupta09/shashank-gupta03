import React from "react";

export function getToolLogoId(tag: string): string {
  const key = tag.trim().toLowerCase();
  if (key === "python") return "python";
  if (key === "scikit-learn" || key === "sklearn") return "sklearn";
  if (key === "flask") return "flask";
  if (key === "tf-idf" || key === "tfidf") return "tfidf";
  if (key.includes("gridsearch")) return "gridsearch";
  if (key.includes("robotics")) return "robotics";
  if (key.includes("world model")) return "world-model";
  if (key.includes("self-supervised")) return "ssl";
  if (key === "cnn") return "cnn";
  if (key.includes("sequence")) return "sequence";
  if (key.includes("speech")) return "speech";
  if (key.includes("numpy")) return "numpy";
  if (key.includes("pandas")) return "pandas";
  if (key.includes("matplotlib")) return "matplotlib";
  if (key.includes("git")) return "git";
  if (key.includes("jupyter")) return "jupyter";
  if (key.includes("colab")) return "colab";
  if (key === "c++") return "cpp";
  if (key === "c") return "c";
  return "default";
}

export function ToolLogo({
  id,
  className = "h-6 w-6",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="2.5 1.5 19 21" className={className} aria-hidden="true">
          <path
            d="M12 2c-3.3 0-3.1 1.4-3.1 1.4v1.5h3.2v.5H7.6S5 5.1 5 8.5s2.3 3.3 2.3 3.3h1.3v-1.6s-.1-2.3 2.2-2.3h3.8s2.1.1 2.1-2V3.6S17 2 12 2zm-1.6 1.2a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2z"
            fill="#3776AB"
          />
          <path
            d="M12 22c3.3 0 3.1-1.4 3.1-1.4v-1.5h-3.2v-.5h4.5s2.6.3 2.6-3.1-2.3-3.3-2.3-3.3h-1.3v1.6s.1 2.3-2.2 2.3H9.4s-2.1-.1-2.1 2v2.3S7 22 12 22zm1.6-1.2a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "cpp":
      return (
        <svg viewBox="2 1.5 20 21" className={className} aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
          <path
            d="M11.5 14.5a3.5 3.5 0 1 1 0-5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M14.5 12h3M16 10.5v3M18.5 12h2M19.5 11v2" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "c":
      return (
        <svg viewBox="2 1.5 20 21" className={className} aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#283593" />
          <path
            d="M15.2 15.2a4.4 4.4 0 1 1 0-6.4"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "sklearn":
      return (
        <svg viewBox="2.5 4.5 18.5 16" className={className} aria-hidden="true">
          <circle cx="9.5" cy="13" r="6" fill="#F89939" fillOpacity="0.9" />
          <circle cx="15.5" cy="10.5" r="4.5" fill="#3499CD" fillOpacity="0.9" />
        </svg>
      );

    case "numpy":
      return (
        <svg viewBox="3 2 18 20" className={className} aria-hidden="true">
          <polygon points="12,2.5 20,7 12,11.5 4,7" fill="#4DABCF" />
          <polygon points="4,8.5 11.2,12.5 11.2,21.5 4,17" fill="#4D77CF" />
          <polygon points="20,8.5 12.8,12.5 12.8,21.5 20,17" fill="#38BDF8" />
        </svg>
      );

    case "pandas":
      return (
        <svg viewBox="4 3.5 15.5 17" className={className} aria-hidden="true">
          <rect x="6" y="4" width="2.5" height="16" rx="1" fill="#ffffff" />
          <rect x="10.5" y="4" width="2.5" height="6" rx="1" fill="#FFCA00" />
          <rect x="10.5" y="12" width="2.5" height="8" rx="1" fill="#E70488" />
          <rect x="15" y="4" width="2.5" height="16" rx="1" fill="#ffffff" />
        </svg>
      );

    case "flask":
      return (
        <svg viewBox="3.5 2.5 17 18.5" className={className} aria-hidden="true">
          <path
            d="M9 3h6M10 3v5l-4.5 9.2A2 2 0 0 0 7.3 20h9.4a2 2 0 0 0 1.8-2.8L14 8V3"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.8 14.5h8.4" stroke="#ff6a1a" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "matplotlib":
      return (
        <svg viewBox="2.5 2.5 19 19" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
          <path d="M12 12L12 4.5A7.5 7.5 0 0 1 18.8 15z" fill="#ff6a1a" fillOpacity="0.85" />
          <path d="M12 12L6.2 16.6A7.5 7.5 0 0 1 9 5.2z" fill="#38bdf8" fillOpacity="0.8" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="1.5 1.5 21 21" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3.5" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.5" r="1.4" fill="#fff" />
          <circle cx="12" cy="15.5" r="1.4" fill="#fff" />
          <circle cx="15" cy="12" r="1.4" fill="#fff" />
          <path d="M12 8.5v7M12 10.5l3 1.5" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );

    case "jupyter":
      return (
        <svg viewBox="2.5 2 19 20" className={className} aria-hidden="true">
          <path
            d="M3.5 11.1C5.2 4.3 18.8 4.3 20.5 11.1C17.6 7.5 6.4 7.5 3.5 11.1Z"
            fill="#F37626"
          />
          <path
            d="M3.5 12.9C5.2 19.7 18.8 19.7 20.5 12.9C17.6 16.5 6.4 16.5 3.5 12.9Z"
            fill="#F37626"
          />
          <circle cx="17.8" cy="4.4" r="1.7" fill="#D4D4D8" />
          <circle cx="6.2" cy="5.0" r="1.15" fill="#9CA3AF" />
          <circle cx="6.4" cy="19.6" r="1.7" fill="#D4D4D8" />
        </svg>
      );

    case "colab":
      return (
        <svg viewBox="2 4 20 16" className={className} aria-hidden="true">
          <path
            d="M12.3 9A4.6 4.6 0 0 0 4.2 12"
            fill="none"
            stroke="#F9AB00"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M4.2 12A4.6 4.6 0 0 0 12.3 15"
            fill="none"
            stroke="#E8710A"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M11.7 9A4.6 4.6 0 0 1 19.8 12"
            fill="none"
            stroke="#E8710A"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M19.8 12A4.6 4.6 0 0 1 11.7 15"
            fill="none"
            stroke="#F9AB00"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "tfidf":
      // Weighted term-frequency vector bars (NLP / TF-IDF)
      return (
        <svg viewBox="2 2 20 20" className={className} aria-hidden="true">
          <rect x="3.5" y="13.5" width="3.2" height="6.5" rx="1.2" fill="#38BDF8" fillOpacity="0.85" />
          <rect x="8.2" y="9" width="3.2" height="11" rx="1.2" fill="#818CF8" fillOpacity="0.9" />
          <rect x="12.9" y="5" width="3.2" height="15" rx="1.2" fill="#ff6a1a" />
          <rect x="17.6" y="11" width="3.2" height="9" rx="1.2" fill="#34D399" fillOpacity="0.85" />
        </svg>
      );

    case "gridsearch":
      // Hyperparameter search grid with highlighted optimum cell
      return (
        <svg viewBox="2 2 20 20" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="5" height="5" rx="1.2" fill="rgba(255,255,255,0.28)" />
          <rect x="9.5" y="3.5" width="5" height="5" rx="1.2" fill="rgba(255,255,255,0.45)" />
          <rect x="15.5" y="3.5" width="5" height="5" rx="1.2" fill="#ff6a1a" />
          <rect x="3.5" y="9.5" width="5" height="5" rx="1.2" fill="rgba(255,255,255,0.42)" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1.2" fill="#ff9357" />
          <rect x="15.5" y="9.5" width="5" height="5" rx="1.2" fill="rgba(255,255,255,0.32)" />
          <rect x="3.5" y="15.5" width="5" height="5" rx="1.2" fill="rgba(255,255,255,0.22)" />
          <rect x="9.5" y="15.5" width="5" height="5" rx="1.2" fill="rgba(255,255,255,0.35)" />
          <rect x="15.5" y="15.5" width="5" height="5" rx="1.2" fill="#38BDF8" fillOpacity="0.8" />
        </svg>
      );

    case "robotics":
      // Minimal articulated robotic arm / joint emblem
      return (
        <svg viewBox="2 2 20 20" className={className} aria-hidden="true">
          <path d="M5 19h10" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8.5 19V14l4.5-4.5 3.8 1.8" fill="none" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8.5" cy="14" r="2" fill="#0a0a0c" stroke="#ff6a1a" strokeWidth="1.7" />
          <circle cx="13" cy="9.5" r="2" fill="#0a0a0c" stroke="#ff6a1a" strokeWidth="1.7" />
          <path d="M18 9.2l1.8-1.4M18 13.4l1.8 1.4" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "world-model":
      // Latent predictive orbital sphere
      return (
        <svg viewBox="2 2 20 20" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" fill="none" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="7.5" ry="3.2" transform="rotate(-28 12 12)" fill="none" stroke="#ff6a1a" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="7.5" ry="3.2" transform="rotate(32 12 12)" fill="none" stroke="#A78BFA" strokeOpacity="0.85" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="2" fill="#ffffff" />
        </svg>
      );

    case "ssl":
      // Dual contrastive feedback loop (Self-Supervised Learning)
      return (
        <svg viewBox="2 2 20 20" className={className} aria-hidden="true">
          <path d="M6.5 9.5A6.5 6.5 0 0 1 17.6 8" fill="none" stroke="#34D399" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M15.8 5.2l2.1 2.9-3.4.6" fill="none" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17.5 14.5A6.5 6.5 0 0 1 6.4 16" fill="none" stroke="#ff6a1a" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M8.2 18.8l-2.1-2.9 3.4-.6" fill="none" stroke="#ff6a1a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2" fill="#38BDF8" />
        </svg>
      );

    case "cnn":
      // Stacked convolutional feature-map kernels
      return (
        <svg viewBox="2 2 20 20" className={className} aria-hidden="true">
          <rect x="4" y="4" width="10.5" height="10.5" rx="2" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="7" y="7" width="10.5" height="10.5" rx="2" fill="#A78BFA" fillOpacity="0.24" stroke="#A78BFA" strokeWidth="1.5" />
          <rect x="10" y="10" width="10" height="10" rx="2" fill="#ff6a1a" fillOpacity="0.28" stroke="#ff6a1a" strokeWidth="1.6" />
        </svg>
      );

    case "sequence":
      // Connected temporal hidden-state nodes
      return (
        <svg viewBox="2 2 20 20" className={className} aria-hidden="true">
          <path d="M6.5 12h11" stroke="rgba(255,255,255,0.45)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6.5 9.5C9 5.5 15 5.5 17.5 9.5" fill="none" stroke="#ff3d7f" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.85" />
          <circle cx="5.5" cy="12" r="2.3" fill="#38BDF8" />
          <circle cx="12" cy="12" r="2.3" fill="#A78BFA" />
          <circle cx="18.5" cy="12" r="2.3" fill="#ff6a1a" />
        </svg>
      );

    case "speech":
      // Speech emotion audio waveform bars
      return (
        <svg viewBox="2 2 20 20" className={className} aria-hidden="true">
          <rect x="3.5" y="10" width="2.2" height="4" rx="1.1" fill="#38BDF8" />
          <rect x="7.2" y="6.5" width="2.2" height="11" rx="1.1" fill="#A78BFA" />
          <rect x="10.9" y="4" width="2.2" height="16" rx="1.1" fill="#ff3d7f" />
          <rect x="14.6" y="7.5" width="2.2" height="9" rx="1.1" fill="#ff6a1a" />
          <rect x="18.3" y="10" width="2.2" height="4" rx="1.1" fill="#34D399" />
        </svg>
      );

    default:
      // Cursor
      return (
        <svg viewBox="2.5 2 19 20" className={className} aria-hidden="true">
          <polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" fill="#18181b" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
          <polygon points="12,5.5 18,12 12,18.5 6,12" fill="#ffffff" />
        </svg>
      );
  }
}
