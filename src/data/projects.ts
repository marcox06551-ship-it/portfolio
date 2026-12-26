import { withBase } from "@/lib/paths";

export type ProjectStatus = "in-progress";

export type Project = {
  number: string;
  slug: string;
  title: string;
  category: string;
  status?: ProjectStatus;
  description: string;
  tags: string[];
  /**
   * Path to a real screenshot under public/. Set to null when no real
   * screenshot exists yet, so the card shows an honest fallback.
   */
  image: string | null;
  imageAlt: string;
  /** Built-in visual used when the project has no screenshot (for example "audio"). */
  visual?: "audio";
  /** Set only when a verified live URL exists. Leave null when there is none. */
  liveUrl: string | null;
  /**
   * Set only when a verified repository URL exists. Leave null when there is
   * none and add the URL when it is confirmed. Never use the profile URL here.
   */
  repoUrl: string | null;
  highlights: string[];
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "youtube-ai-clipper",
    title: "YouTube AI Clipper",
    category: "Media Automation / Software Development",
    description:
      "A utility that extracts video segments from YouTube URLs using timestamps and handles media files to automate parts of the manual editing workflow.",
    tags: ["Python", "Video Processing", "Git", "GitHub", "AI-assisted Development"],
    image: withBase("/images/projects/youtube-ai-clipper.webp"),
    imageAlt: "YouTube AI Clipper interface with a video timeline and clip list",
    liveUrl: null,
    // Verified from the local Git remote of the youtube_ai_clipper repository.
    repoUrl: "https://github.com/marcox06551-ship-it/youtube-ai-clipper",
    highlights: [
      "Extracts video segments from YouTube URLs using start and end timestamps.",
      "Handles media files to automate parts of the manual editing workflow.",
      "Built with Python and AI-assisted development tools, tracked with Git and GitHub.",
    ],
  },
  {
    number: "02",
    slug: "web-security-scanner",
    title: "SecureScan",
    category: "Cybersecurity / Web Security Assessment",
    description:
      "An AI-powered web security assessment platform with passive HTTPS/TLS, security header, cookie, and redirect checks, plus user accounts and scan history.",
    tags: ["FastAPI", "React", "TypeScript", "Python", "Security", "GitHub Pages"],
    image: withBase("/images/projects/web-security-scanner.webp"),
    imageAlt: "SecureScan dashboard with scan results and security score",
    liveUrl: "https://marcox06551-ship-it.github.io/security-scanner/",
    // Verified from the security-scanner repository.
    repoUrl: "https://github.com/marcox06551-ship-it/security-scanner",
    highlights: [
      "Runs passive HTTPS/TLS, security header, cookie, and redirect checks.",
      "Provides user accounts and saved scan history.",
      "Frontend hosted on GitHub Pages; backend built with FastAPI.",
    ],
  },
  {
    number: "03",
    slug: "audio-annotation",
    title: "Audio Annotation",
    category: "AI / Data Annotation",
    status: "in-progress",
    description:
      "Currently working on an audio annotation project, exploring structured audio labeling, annotation guidelines and quality-focused annotation workflows.",
    tags: ["Audio Annotation", "Data Annotation", "Annotation Guidelines", "Quality Assurance"],
    image: null,
    imageAlt: "Illustration of an audio waveform with two labelled annotation segments",
    visual: "audio",
    liveUrl: null,
    repoUrl: null,
    highlights: [],
  },
];
