import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Braces, Code2, Download, Palette, Sparkles } from "lucide-react";
import { personalInfo } from "../data/portfolio";

const stack = [
  { label: "Web development", Icon: Code2 },
  { label: "UI/UX", Icon: Palette },
  { label: "AI/ML", Icon: Sparkles },
  { label: "C++", Icon: Braces },
];

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.22], [0, 120]);
  const rotate = useTransform(scrollYProgress, [0, 0.22], [0, 22]);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="section-kicker">Portfolio / 2026</p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(3.6rem,10vw,8.8rem)] font-bold leading-[0.88] text-[#17202a]">
            Tannu
            <span className="block text-[#177e89]">Sehrawat</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#4e5d66]">
            {personalInfo.bio} I like interfaces that feel calm, useful, and carefully made.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => scrollTo("projects")} className="btn-primary px-6">
              View projects <ArrowRight size={18} />
            </button>
            <a href={personalInfo.resumeLink} className="btn-outline px-6">
              Download CV <Download size={18} />
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stack.map(({ label, Icon }) => (
              <motion.div
                key={label}
                whileHover={{ rotateY: -18, rotateX: 8, y: -6 }}
                className="surface-3d glass flex items-center gap-3 rounded-lg p-3"
              >
                <Icon className="text-[#177e89]" size={18} />
                <span className="font-accent text-sm font-semibold">{label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div style={{ y, rotate }} className="relative mx-auto h-[540px] w-full max-w-[470px]">
          <div className="absolute inset-x-10 bottom-6 h-24 rounded-[50%] bg-[#9eb9b1]/30 blur-2xl" />
          <motion.div
            className="surface-3d soft-panel absolute left-6 top-24 z-10 w-56 p-5 scroll-float"
            whileHover={{ rotateY: 16, rotateX: -8, scale: 1.04 }}
          >
            <p className="section-kicker">Current</p>
            <h2 className="mt-2 font-accent text-2xl font-bold">3rd Year CSE</h2>
            <p className="mt-2 text-sm leading-6 text-[#667085]">Graduation years: 2024 - 2028</p>
          </motion.div>

          <motion.div
            className="soft-panel spin-object absolute right-4 top-12 grid h-48 w-48 place-items-center rounded-lg"
            whileHover={{ scale: 1.05 }}
          >
            <div className="grid h-28 w-28 place-items-center rounded-lg border border-[#bcd4cd] bg-[#f7fffc] shadow-inner">
              <Code2 size={46} className="text-[#177e89]" />
            </div>
          </motion.div>

          <motion.div
            className="surface-3d soft-panel absolute bottom-20 right-3 w-72 p-6"
            whileHover={{ rotateY: -18, rotateX: 8, scale: 1.03 }}
          >
            <div className="flex items-center gap-3">
              <div className="icon-box"><Palette size={21} /></div>
              <div>
                <p className="font-accent font-bold">Design + Code</p>
                <p className="text-sm text-[#667085]">Clean layouts, practical systems, smooth motion.</p>
              </div>
            </div>
          </motion.div>

          <div className="absolute left-24 top-8 h-24 w-24 rotate-12 rounded-lg border border-[#e4b3a9] bg-[#fff8f5]" />
          <div className="absolute bottom-36 left-0 h-16 w-16 -rotate-12 rounded-lg border border-[#d4c078] bg-[#fffaf0]" />
        </motion.div>
      </div>

      <button
        onClick={() => scrollTo("about")}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-semibold text-[#667085] md:flex"
      >
         <ArrowDown size={16} />
      </button>
    </section>
  );
}
