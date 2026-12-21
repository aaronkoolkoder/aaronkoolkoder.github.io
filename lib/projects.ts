export type Project = {
  id: string;
  name: string;
  /** One line for the home page list */
  blurb: string;
  /** A couple of sentences for the projects page */
  details: string;
  tags: string[];
  href?: string;
  /** label for the link on the projects page */
  linkLabel?: string;
  /** second link after the first; leave out href until there is something to show */
  showcase?: { label: string; href?: string };
  /** screenshot in /public/projects, e.g. "/projects/diorama.png" (16:10 works best) */
  image?: string;
};

export const projects: Project[] = [
  {
    id: "diorama",
    name: "Diorama",
    blurb: "live wallpapers for macOS, rendered in Metal at under 0.5% CPU",
    details:
      "A native macOS wallpaper engine that plays Wallpaper Engine scenes on Apple Silicon. Multi-pass effects, particles and audio reactivity in Metal, GLSL-to-Metal shader translation through SPIR-V, and 477 automated tests.",
    tags: ["Swift", "SwiftUI", "Metal", "C++", "GLSL"],
    href: "https://github.com/aaronkoolkoder/wallpaperapp",
    linkLabel: "source",
    image: "/projects/diorama.webp",
  },
  {
    id: "drone",
    name: "Autonomous targeting drone",
    blurb: "a quadcopter that finds people, tracks them and shoots them with water",
    details:
      "Kestrel, an F450 quadcopter that finds people, tracks them and shoots them with water. It detects faces and objects with OpenCV and uses kinematic targeting to aim an onboard water gun. ArduPilot and MAVLink handle flight, with PID control and IMU/GPS telemetry keeping it steady.",
    tags: ["Python", "OpenCV", "ArduPilot", "MAVLink", "Computer vision"],
    href: "https://github.com/aaronkoolkoder/kestrel",
    linkLabel: "source",
    showcase: { label: "showcase (coming soon)" },
    image: "/projects/drone.jpg",
  },
  {
    id: "tinyinfer",
    name: "LLM inference engine",
    blurb: "built from scratch in C++, runs Qwen2.5-0.5B at 102% of llama.cpp's CPU decode speed",
    details:
      "Runs GPT-2 and Llama-style models like Qwen2.5 with no PyTorch or BLAS: mmapped weights, a byte-level BPE tokenizer, a KV cache, sampling, and multithreaded NEON kernels. Every step is checked against Hugging Face, and CPU token generation matches llama.cpp.",
    tags: ["C++", "NEON", "OpenMP", "LLMs", "Python"],
    href: "https://github.com/aaronkoolkoder/tinyinfer",
    linkLabel: "source",
    image: "/projects/tinyinfer.png",
  },
  {
    id: "extrovert-ai",
    name: "Extrovert AI",
    blurb: "rehearse interviews and pitches with AI video personas",
    details:
      "Built at RythmHacks. Practice real conversations with lifelike AI video personas, then get scored on six communication traits like clarity and confidence, with dashboards to track progress.",
    tags: ["React", "Flask", "OpenAI", "Tavus", "Supabase"],
    href: "https://github.com/aaronkoolkoder/Extrovert-AI",
    linkLabel: "source",
    showcase: { label: "showcase", href: "https://devpost.com/software/extrovert" },
    image: "/projects/extrovert-ai.jpg",
  },
  {
    id: "myhighschool-club",
    name: "myhighschool.club",
    blurb: "websites for Ontario high-school clubs, used at 10+ schools",
    details:
      "A platform that gave high-school clubs their own websites, with templates and an approval workflow for each school. Built with a team of four, it ran for a school year and reached 10+ Ontario high schools.",
    tags: ["TypeScript", "React", "Supabase", "Tailwind"],
    href: "https://github.com/anujmish1229/myhighschool.club",
    linkLabel: "source",
    image: "/projects/myhighschool-club.webp",
  },
  {
    id: "smartrep",
    name: "SmartRep",
    blurb: "a motion sensor and app that track exercise reps",
    details:
      "An exercise-tracking prototype for ECE 198. An Arduino reads a motion sensor and gives feedback on an LCD and buzzer, while a Python server runs the patient app and a dashboard where instructors calibrate exercises and follow progress.",
    tags: ["Python", "FastAPI", "C++", "Arduino", "SQLite"],
    href: "https://github.com/aaronkoolkoder/smartrep-ece198",
    linkLabel: "source",
    image: "/projects/smartrep.jpg",
  },
  {
    id: "personal-website",
    name: "Personal website",
    blurb: "this site, with a banner that follows the time of day in Waterloo",
    details:
      "The site you're on. The mountain banner changes colour with the time of day in Waterloo, the home page scales its text to fit any screen without scrolling, and every push builds a static export that deploys to GitHub Pages.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "GitHub Actions"],
    href: "https://github.com/aaronkoolkoder/aaronkoolkoder.github.io",
    linkLabel: "source",
    image: "/projects/personal-website.webp",
  },
];

/** Shown on the home page */
export const featured = ["drone", "tinyinfer", "diorama"].map(
  (id) => projects.find((p) => p.id === id)!,
);
