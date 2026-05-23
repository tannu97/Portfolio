import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Github,
  Layers,
  PenTool,
} from "lucide-react";

const filters = [
  "All",
  "Full Stack",
  "Frontend",
  "Design",
  "AI/ML",
];

const projects = [
  {
    id: 1,
    title: "Lead Distribution",
    type: "Full Stack",
    description:
      "Production-grade lead distribution platform built using Next.js 14, Prisma, MySQL, and Server-Sent Events.",
    features: [
      "Real-time lead updates",
      "Scalable architecture",
      "Optimized backend workflows",
    ],
    tech: ["Next.js", "Prisma", "MySQL"],
    github: "https://github.com/tannu97/Lead_Distribution",
    demo: "https://lead-distribution-7z17.vercel.app",
  },

  {
    id: 2,
    title: "Currency Converter",
    type: "Frontend",
    description:
      "A responsive web application that allows users to convert amounts between different currencies instantly.",
    features: [
      "Real-time currency conversion",
      "Responsive interface",
      "Simple and clean user experience",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/tannu97/currency-converter",
    demo: "https://gorgeous-marigold-f5e486.netlify.app/",
  },

  {
    id: 3,
    title: "SpendLens",
    type: "AI/ML",
    description:
      "AI Spend Audit Tool that analyzes AI subscriptions and identifies overspending opportunities for startups and engineering teams.",
    features: [
      "Subscription cost auditing",
      "Savings calculation system",
      "AI tool overlap detection",
    ],
    tech: ["React", "AI", "Analytics"],
    github: "https://github.com/tannu97/SPENDLENS_NEW",
    demo: "https://spendlens-new.vercel.app/",
  },

  {
    id: 4,
    title: "Student Doubt Solver",
    type: "Full Stack",
    description:
      "Worked on a complete student doubt-solving platform including doubt submission and solution display system.",
    features: [
      "Smooth application flow",
      "Responsive user interface",
      "Focused on usability and experience",
    ],
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/tannu97/student-doubt-tracker",
    demo: "https://boisterous-concha-d2da89.netlify.app/",
  },

  {
    id: 5,
    title: "NEXUS",
    type: "Full Stack",
    description:
      "Modern full-stack landing page with 3D scroll and hover interactions using React, Express, and MySQL.",
    features: [
      "3D hover effects",
      "Responsive UI",
      "Backend integration",
    ],
    tech: ["React", "Express", "MySQL"],
    github: "https://github.com/tannu97/Nexus",
    demo: "https://luxury-sunflower-477bb4.netlify.app/",
  },

  {
    id: 6,
    title: "JG University Landing Page Redesign",
    type: "Frontend",
    description:
      "Redesigned the landing page of JG University with improved layouts, modern styling, and enhanced user experience.",
    features: [
      "Clean modern redesign",
      "Responsive layouts",
      "Improved visual hierarchy",
    ],
    tech: ["React", "Tailwind CSS"],
    github: "https://github.com/tannu97/JG-University",
    demo: "",
  },

  {
    id: 7,
    title: "ZobsAI",
    type: "Design",
    description:
      "Designed a modern UI/UX prototype for ZobsAI focusing on usability, clean layouts, and responsive design.",
    features: [
      "High-fidelity UI screens",
      "Responsive design thinking",
      "Modern typography and layouts",
    ],
    tech: ["Figma", "UI/UX"],
    github: "",
    demo:
      "https://www.figma.com/design/6ZsXVz1eVHjoWdORlGhfRn/Untitled?node-id=0-1&t=xMS95j9NEXpKjdQV-1",
  },

  {
    id: 8,
    title: "AI-Driven Sustainability Engine",
    type: "Frontend",
    description:
      "Developed a frontend interface for a sustainability-focused application aimed at presenting insights on resource efficiency and recommendations.",
    features: [
      "Structured sustainability dashboards",
      "Focused on user experience and application flow",
      "Clear data visualization techniques",
    ],
    tech: ["React", "CSS", "JavaScript"],
    github: "https://github.com/tannu97/AI-Driven-Sustainability-Engine",
    demo: "",
  },

  {
    id: 9,
    title: "Online Exam System",
    type: "Full Stack",
    description:
      "Developed a scalable online examination platform with secure student login and admin-based exam management.",
    features: [
      "RESTful APIs using Express.js",
      "Integrated MySQL database",
      "Secure exam management system",
    ],
    tech: ["Node.js", "Express.js", "MySQL"],
    github: "https://github.com/tannu97/Exam-system",
    demo: "",
  },

  {
    id: 10,
    title: "Invoice Generator",
    type: "Frontend",
    description:
      "Interactive invoice generation web application with itemized billing and automatic calculations.",
    features: [
      "Responsive invoice preview",
      "Automatic billing calculations",
      "Structured invoice layouts",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/tannu97/invoice-generator",
    demo: "",
  },

  {
    id: 11,
    title: "Invoice System - Hackathon Project",
    type: "Full Stack",
    description:
      "Hackathon-based invoice and management system project with practical workflow implementation.",
    features: [
      "Hackathon collaboration",
      "Workflow management",
      "Database integration",
    ],
    tech: ["Node.js", "MySQL", "Express"],
    github: "https://github.com/tannu97/student-doubt-tracker",
    demo: "",
  },

  {
    id: 12,
    title: "Surgical Black Box",
    type: "AI/ML",
    description:
      "AI-based project inspired by surgical black box systems for capturing and analyzing operation-related data.",
    features: [
      "Working on intelligent monitoring systems",
      "Exploring AI-based insights generation",
      "Currently focused on system architecture",
    ],
    tech: ["Python", "AI Concepts", "Data Processing"],
    github: "",
    demo: "",
  },
];

const icons = {
  "Full Stack": Layers,
  Frontend: Code2,
  Design: PenTool,
  "AI/ML": Code2,
};

function ProjectCard({ project, inView, i }) {
  const Icon = icons[project.type] || Code2;

  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: 24,
        rotateX: 10,
      }}
      animate={
        inView
          ? {
              opacity: 1,
              y: 0,
              rotateX: 0,
            }
          : {}
      }
      exit={{
        opacity: 0,
        scale: 0.96,
      }}
      transition={{
        delay: i * 0.06,
      }}
      className="surface-3d soft-panel flex h-full flex-col p-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="rounded-lg border border-[#d8e7e2] bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#177e89]">
            {project.type}
          </span>

          <h3 className="mt-4 text-2xl font-bold leading-tight">
            {project.title}
          </h3>
        </div>

        <div className="icon-box shrink-0">
          <Icon size={21} />
        </div>
      </div>

      {/* Description */}
      <p className="section-copy mt-4 text-sm">
        {project.description}
      </p>

      {/* Features */}
      <div className="mt-5 space-y-2">
        {project.features.map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-2 text-sm text-[#56666f]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ef7b6d]" />

            {feature}
          </div>
        ))}
      </div>

      {/* Tech Stack */}
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-[#d8e7e2] bg-white/70 px-3 py-1 text-xs font-semibold text-[#54646c]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-auto flex gap-2 pt-6">

        {/* GitHub */}
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex flex-1 items-center justify-center gap-2 px-3 text-sm"
          >
            <Github size={16} />
            GitHub
          </a>
        ) : (
          <span className="btn-outline flex flex-1 items-center justify-center gap-2 px-3 text-sm text-[#667085]">
            <Github size={16} />
            Working On It
          </span>
        )}

        {/* Demo */}
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex flex-1 items-center justify-center gap-2 px-3 text-sm"
          >
            Live Demo
            <ExternalLink size={16} />
          </a>
        ) : (
          <span className="btn-outline flex flex-1 items-center justify-center gap-2 px-3 text-sm text-[#667085]">
            Coming Soon
            <ArrowUpRight size={16} />
          </span>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.08,
  });

  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? projects
      : projects.filter(
          (project) => project.type === filter
        );

  return (
    <section
      id="projects"
      ref={ref}
      className="section-pad"
    >
      <div className="section-shell">

        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

          <div className="max-w-3xl">
            <p className="section-kicker">
              05 / Projects
            </p>

            <h2 className="section-title">
              Selected builds
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg border px-4 py-2 text-sm font-bold transition ${
                  filter === item
                    ? "border-[#177e89] bg-[#177e89] text-white"
                    : "border-[#d8e7e2] bg-white/70 text-[#54646c]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                inView={inView}
                i={i}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}