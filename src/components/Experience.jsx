import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { experiences } from "../data/portfolio";

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" ref={ref} className="section-pad">
      <div className="section-shell">
        <div className="mb-12 max-w-3xl">
          <p className="section-kicker">04 / Experience</p>
          <h2 className="section-title">Learning through real work</h2>
        </div>

        <div className="relative grid gap-5">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.role}
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.12 }}
              className="surface-3d soft-panel p-6"
            >
              <div className="flex flex-col gap-5 md:flex-row md:justify-between">
                <div>
                  <span className="rounded-lg border border-[#d8e7e2] bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wide" style={{ color: exp.color }}>
                    {exp.type}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold">{exp.role}</h3>
                  <p className="mt-1 font-accent text-lg font-semibold" style={{ color: exp.color }}>{exp.company}</p>
                </div>
                <div className="flex h-fit items-center gap-2 rounded-lg border border-[#d8e7e2] bg-[#f7fffc] px-4 py-3 text-sm font-semibold text-[#667085]">
                  <CalendarDays size={17} /> {exp.period}
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {exp.responsibilities.map((item) => (
                  <div key={item} className="flex gap-3 text-sm leading-6 text-[#56666f]">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#177e89]" size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
