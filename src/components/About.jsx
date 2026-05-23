import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import {
  Brain,
  Handshake,
  Lightbulb,
  Target,
} from "lucide-react";

import profilePhoto from "../assets/photo.jpg";

const traits = [
  {
    Icon: Brain,
    label: "Fast Learner",
    desc: "Turns new concepts into working prototypes quickly.",
  },

  {
    Icon: Lightbulb,
    label: "Design Mindset",
    desc: "Balances visual clarity with engineering decisions.",
  },

  {
    Icon: Handshake,
    label: "Team Ready",
    desc: "Comfortable collaborating, documenting, and iterating.",
  },

  {
    Icon: Target,
    label: "Problem Solver",
    desc: "Breaks messy requirements into usable product flows.",
  },
];

const stats = [
  {
    value: "12+",
    label: "Projects",
  },

  {
    value: "2",
    label: "Internships",
  },

  {
    value: "2024-28",
    label: "B.Tech",
  },

  {
    value: "3rd",
    label: "Year",
  },
];

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section
      id="about"
      ref={ref}
      className="section-pad"
    >
      <div className="section-shell">

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 22,
          }}
          animate={
            inView
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {}
          }
          className="max-w-3xl"
        >
          <p className="section-kicker">
            01 / About
          </p>

          <h2 className="section-title">
            A practical builder with a visual edge.
          </h2>
        </motion.div>

        {/* Main Section */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Left Card */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            animate={
              inView
                ? {
                    opacity: 1,
                    x: 0,
                  }
                : {}
            }
            transition={{
              duration: 0.7,
            }}
            className="surface-3d soft-panel p-7"
          >

            {/* Profile Image */}
            <div className="mx-auto w-[85%] overflow-hidden rounded-2xl border-4 border-[#cfe3dd] bg-white p-2 shadow-lg">

              <img
                src={profilePhoto}
                alt="Tannu Sehrawat"
                className="h-[350px] w-full rounded-xl object-cover"
              />

            </div>

            {/* Info Box */}
            <div className="mt-5 rounded-xl border border-dashed border-[#9dbcb3] p-5">

              <p className="section-kicker">
                Tannu Sehrawat
              </p>

              <h3 className="font-display mt-2 text-3xl font-bold">
                CSE Student
              </h3>

              <p className="section-copy mt-3">
                Third-year learner focused on
                full-stack development,
                UI/UX, and applied AI/ML.
              </p>

            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={
              inView
                ? {
                    opacity: 1,
                    x: 0,
                  }
                : {}
            }
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
          >

            <p className="section-copy text-lg">
              I am a third-year Computer
              Science Engineering student who
              enjoys building projects that
              look refined and work reliably.
              My work sits between frontend
              development, product thinking,
              and early AI/ML exploration.
            </p>

            <p className="section-copy mt-5">
              I care about spacing,
              hierarchy, responsiveness,
              and the small interaction
              details that make a website
              feel polished. Outside code,
              sketching and visual design
              help me think more clearly
              about form, contrast,
              and composition.
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">

              {stats.map((item) => (
                <div
                  key={item.label}
                  className="soft-panel rounded-lg p-4"
                >

                  <div className="font-accent text-2xl font-bold text-[#177e89]">
                    {item.value}
                  </div>

                  <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#667085]">
                    {item.label}
                  </div>

                </div>
              ))}

            </div>
          </motion.div>
        </div>

        {/* Traits */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {traits.map(
            ({ Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{
                  opacity: 0,
                  y: 24,
                }}
                animate={
                  inView
                    ? {
                        opacity: 1,
                        y: 0,
                      }
                    : {}
                }
                transition={{
                  delay: 0.15 + i * 0.08,
                }}
                className="surface-3d soft-panel p-5"
              >

                <div className="icon-box">
                  <Icon size={20} />
                </div>

                <h3 className="font-accent mt-4 font-bold">
                  {label}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#667085]">
                  {desc}
                </p>

              </motion.div>
            )
          )}

        </div>
      </div>
    </section>
  );
}