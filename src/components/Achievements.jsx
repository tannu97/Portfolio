import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { BadgeCheck, Briefcase, Code2, GraduationCap, Lightbulb, Palette, Trophy, Zap } from "lucide-react";
import { achievements } from "../data/portfolio";

const iconList = [Trophy, Briefcase, Code2, Palette, BadgeCheck, GraduationCap, Lightbulb, Zap];

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="achievements" ref={ref} className="section-pad">
      <div className="section-shell">
        <div className="mb-12 max-w-3xl">
          <p className="section-kicker">07 / Milestones</p>
          <h2 className="section-title">Progress markers</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map(({ title, desc, color }, i) => {
            const Icon = iconList[i % iconList.length];
            return (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: i * 0.06 }}
                className="surface-3d soft-panel p-5"
              >
                <div className="icon-box" style={{ color }}><Icon size={20} /></div>
                <h3 className="mt-4 font-accent font-bold" style={{ color }}>{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#667085]">{desc}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
