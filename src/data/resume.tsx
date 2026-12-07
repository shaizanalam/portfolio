import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";

export const DATA = {
  name: "Shaizan Alam",
  initials: "SA",
  url: "https://github.com/shaizanalam",
  location: "Chhattisgarh, India",
  locationLink: "https://www.google.com/maps/place/Chhattisgarh,+India",
  description:
    "Full-Stack Developer, AI Builder & IoT Tinkerer. Building web platforms, voice assistants, and hardware prototypes.",
  summary:
    "I'm a developer and designer who loves shipping end-to-end products across **full-stack web**, **generative AI**, **real-time WebRTC**, and **ESP32 hardware**. I've built production platforms like [Chhattisgarh Coaching Institute](https://www.chhattisgarhcoachinginstitute.com/) and [XPLORA 6.0](https://techfestkps.com), prototyped bilingual AI assistants like [Gillu AI](https://shaizanalam.github.io/Gillu-AI/), and led student tech initiatives as President of the **Turing Tribe Club** at Krishna Public School.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Docker", icon: Docker },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "shaizanalam@github",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/shaizanalam",
        icon: Icons.github,
        navbar: true,
      },
      email: {
        name: "GitHub Profile",
        url: "https://github.com/shaizanalam",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Chhattisgarh Coaching Institute (CCI)",
      href: "https://www.chhattisgarhcoachinginstitute.com/",
      badges: ["Production"],
      location: "Chhattisgarh, India",
      title: "Full-Stack Web & App Developer",
      logoUrl: "/logos/cci.jpg",
      start: "2024",
      end: "Present",
      description:
        "Built and deployed the public coaching institute website, student & admin learning portals, digital/handwritten notes & NCERT library for Classes 6–12 (NEET/JEE), admission coupon workflows, and companion mobile apps (CCI LearnHub & CCI Notes) using React, TypeScript, Supabase, Capacitor, Median.co, and Vercel.",
    },
    {
      company: "XPLORA 6.0 — KPS Tech Fest",
      href: "https://techfestkps.com",
      badges: ["Lead"],
      location: "Krishna Public School",
      title: "Lead Web Developer & Event Head (Design)",
      logoUrl: "/logos/xplora.png",
      start: "2026",
      end: "2026",
      description:
        "Led web engineering and visual design for Krishna Public School's annual technology festival. Built the Spider-Verse-inspired event platform, interactive passes, countdowns, event modals, registration portal (techfestkps.com), and a standalone interactive JavaScript cinematic trailer.",
    },
    {
      company: "Turing Tribe Club",
      href: "https://github.com/shaizanalam",
      badges: ["Leadership"],
      location: "Krishna Public School",
      title: "Club President",
      logoUrl: "/logos/turing-tribe.png",
      start: "2026",
      end: "Present",
      description:
        "Leading student AI exhibitions, coding initiatives, peer programming sessions, and cyber awareness workshops for the 2026–2027 academic session.",
    },
  ],
  education: [
    {
      school: "Krishna Public School",
      href: "https://techfestkps.com",
      degree: "High School — Computer Science, AI & Robotics (ATL)",
      logoUrl: "/logos/kps.jpg",
      start: "2020",
      end: "Present",
    },
  ],
  projects: [
    {
      title: "XPLORA 6.0",
      href: "https://techfestkps.com",
      dates: "Deployed",
      active: true,
      description:
        "Official website, branding, and registration portal for Krishna Public School's annual tech fest featuring a Spider-Verse-inspired visual identity, event modals, countdowns, and interactive passes.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "TailwindCSS",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://techfestkps.com",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/shaizanalam/Xplora-final",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/xplora.jpg",
      video: "",
    },
    {
      title: "CCI & CCI LearnHub",
      href: "https://www.chhattisgarhcoachinginstitute.com/",
      dates: "Production",
      active: true,
      description:
        "Coaching institute web platform, student/admin portal, and companion mobile apps for Classes 6–12 & NEET/JEE preparation with digital notes, NCERT solutions, and admission coupons.",
      technologies: [
        "React",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Capacitor",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.chhattisgarhcoachinginstitute.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/shaizanalam/CCI-learnhub-app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/cci.jpg",
      video: "",
    },
    {
      title: "Gillu AI (गिल्लू)",
      href: "https://shaizanalam.github.io/Gillu-AI/",
      dates: "Prototype",
      active: true,
      description:
        "Bilingual Hindi/English AI voice and text assistant with a friendly conversational interface, built with a Flask backend and Gemini & Groq model integrations.",
      technologies: [
        "Python",
        "Flask",
        "Gemini API",
        "Groq",
        "HTML/CSS/JS",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://shaizanalam.github.io/Gillu-AI/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/shaizanalam/Gillu-AI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/gillu-ai.svg",
      video: "",
    },
    {
      title: "AI Smart Farming System",
      href: "https://github.com/shaizanalam/AI-Smart-Farming-System-",
      dates: "IoT + AI",
      active: true,
      description:
        "IoT and AI-driven agricultural controller featuring an ESP32-DevKitC-1 / ESP32-S3 microcontroller, soil moisture & light sensors, and cloud updates for automated device control.",
      technologies: [
        "ESP32-S3",
        "Arduino",
        "Python",
        "IoT Sensors",
        "Cloud Sync",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/shaizanalam/AI-Smart-Farming-System-",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/smart-farming.svg",
      video: "",
    },
    {
      title: "UI/UX Pro Max Skill",
      href: "https://github.com/shaizanalam/ui-ux-pro-max-skill",
      dates: "AI Tooling",
      active: true,
      description:
        "Cross-platform AI design-intelligence skill encoding curated UI styles, product color palettes, font pairings, and UX guidelines for web, mobile, and desktop interfaces.",
      technologies: [
        "AI Skills",
        "Design Systems",
        "UI/UX",
        "Markdown",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/shaizanalam/ui-ux-pro-max-skill",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/ui-ux-pro-max.svg",
      video: "",
    },
    {
      title: "Video & Voice Call App",
      href: "https://github.com/shaizanalam/video-nd-voice-call",
      dates: "WebRTC",
      active: true,
      description:
        "Lightweight peer-to-peer audio and video calling web application engineered with custom Opus SDP bitrate constraints for stable calls on low-bandwidth networks.",
      technologies: [
        "WebRTC",
        "WebSockets",
        "Opus SDP",
        "JavaScript",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/shaizanalam/video-nd-voice-call",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/video-voice-call.svg",
      video: "",
    },
    {
      title: "Alam's Frame",
      href: "https://tv-lake-tau.vercel.app",
      dates: "In Development",
      active: true,
      description:
        "Google Drive-powered family photo and video gallery featuring nested folder browsing, media separation, and a TV-optimized slideshow experience.",
      technologies: [
        "Next.js",
        "Google Drive API",
        "TypeScript",
        "Vercel",
      ],
      links: [
        {
          type: "Website",
          href: "https://tv-lake-tau.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/alams-frame.png",
      video: "",
    },
    {
      title: "Pycode Editor",
      href: "https://github.com/shaizanalam/Pycode.editor",
      dates: "Dev Tool",
      active: true,
      description:
        "Browser and desktop interface for creating, editing, and running Python code with a clean, developer-focused editing experience.",
      technologies: [
        "Python",
        "JavaScript",
        "Code Editor",
        "UX",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/shaizanalam/Pycode.editor",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/pycode-editor.svg",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Turing Tribe Club — President",
      dates: "2026 - Present (2026–2027 Session)",
      location: "Krishna Public School",
      description:
        "Organized student AI exhibitions, coding initiatives, and cyber awareness workshops.",
      image: "/logos/turing-tribe.png",
      links: [],
    },
    {
      title: "XPLORA 6.0 Cinematic Trailer",
      dates: "2026",
      location: "Krishna Public School",
      description:
        "Built a standalone interactive JavaScript cinematic trailer with event showcases (Robo Dangal, Robo Racers), seeking, sound, and WebM export.",
      image: "/logos/xplora.png",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://techfestkps.com",
        },
      ],
    },
    {
      title: "Inter-School HTML Web Design Competition",
      dates: "2026",
      location: "Inter-School",
      description:
        "Collaborative front-end web design competition build focused on clean layout and interactive styling.",
      image: "",
      links: [],
    },
    {
      title: "Model United Nations (MUN)",
      dates: "2026",
      location: "School MUN",
      description:
        "Technical and web/design contributions supporting school Model United Nations events.",
      image: "",
      links: [],
    },
    {
      title: "Cybersecurity & CTF Labs",
      dates: "2026",
      location: "Kali Linux / Network Labs",
      description:
        "Practiced Capture The Flag (CTF) challenges, network security concepts (School Connect), and wireless security setups.",
      image: "",
      links: [],
    },
    {
      title: "ATL Hardware & IoT Builds",
      dates: "2026",
      location: "Atal Tinkering Lab (ATL)",
      description:
        "Built the Automatic Self-Watering System, Alcohol Detection Vehicle Safety System, and ESP32 / ESP32-CAM DIY prototypes.",
      image: "",
      links: [],
    },
  ],
} as const;
