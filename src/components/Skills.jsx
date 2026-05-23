import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Braces, Code2, Database, Layers, Wrench } from "lucide-react";
import { skills } from "../data/portfolio";

const categories = [
  { title: "Languages", Icon: Braces, data: skills.languages },
  { title: "Frontend", Icon: Code2, data: skills.frontend },
  { title: "Backend", Icon: Layers, data: skills.backend },
  { title: "Database", Icon: Database, data: skills.database },
  { title: "AI/ML", Icon: Brain, data: skills.aiml },
];

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" ref={ref} className="section-pad">
      <div className="section-shell">
        <div className="mb-12 max-w-3xl">
          <p className="section-kicker">03 / Skills</p>
          <h2 className="section-title">Tools I use to build</h2>
          <p className="section-copy mt-4">A focused toolkit for frontend interfaces, backend foundations, and learning-oriented AI/ML work.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ title, Icon, data }, ci) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.08 }}
              className="surface-3d soft-panel p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="icon-box"><Icon size={20} /></div>
                <h3 className="font-accent text-lg font-bold">{title}</h3>
              </div>
              <div className="space-y-4">
                {data.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex justify-between text-sm font-semibold">
                      <span>{skill.name}</span>
                      <span className="text-[#177e89]">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#e3eeea]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.15 + ci * 0.08 }}
                        className="h-full rounded-full bg-[linear-gradient(90deg,#177e89,#ef7b6d)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.42 }}
            className="surface-3d soft-panel p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="icon-box"><Wrench size={20} /></div>
              <h3 className="font-accent text-lg font-bold">Tools & Concepts</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {[...skills.tools, ...skills.concepts].map((tool) => (
                <span key={tool} className="rounded-lg border border-[#d8e7e2] bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#54646c]">
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
