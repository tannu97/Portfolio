import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree:
      "Bachelor of Technology - Computer Science Engineering",
    institution:
      "Deenbandhu Chhotu Ram University of Science and Technology (DCRUST), Murthal",
    period: "2024 - 2028",
    year: "3rd Year",
    cgpa: "8.24 CGPA",
    coursework: [
      "Data Structures",
      "Algorithms",
      "DBMS",
      "OOP",
      "Computer Networks",
      "Operating Systems",
    ],
  },

  {
    degree:
      "Senior Secondary (12th) - PCM",
    institution:
      "S.F.D.A.V Public School, Muzaffarnagar, Uttar Pradesh",
    period: "2022 - 2023",
    year: "Completed",
    cgpa: "96%",
    coursework: [
      "Physics",
      "Chemistry",
      "Mathematics",
      "Computer Science",
    ],
  },

  {
    degree: "Secondary (10th)",
    institution:
      "S.F.D.A.V Public School, Muzaffarnagar, Uttar Pradesh",
    period: "2020 - 2021",
    year: "Completed",
    cgpa: "95.6%",
    coursework: [],
  },
];

export default function Education() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="education"
      ref={ref}
      className="section-pad"
    >
      <div className="section-shell">

        {/* Heading */}
        <div className="mb-12 max-w-3xl">
          <p className="section-kicker">
            02 / Education
          </p>

          <h2 className="section-title">
            Academic Path
          </h2>
        </div>

        {/* Education Cards */}
        <div className="grid gap-5">

          {education.map((edu, i) => (
            <motion.article
              key={edu.degree}
              initial={{
                opacity: 0,
                y: 24,
                rotateX: 8,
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
              transition={{
                duration: 0.55,
                delay: i * 0.1,
              }}
              className="surface-3d soft-panel p-6"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

                {/* Left Side */}
                <div className="flex gap-4">

                  <div className="icon-box shrink-0">
                    <GraduationCap size={22} />
                  </div>

                  <div>
                    <div className="font-accent text-sm font-bold uppercase tracking-wide text-[#ef7b6d]">
                      {edu.year}
                    </div>

                    <h3 className="mt-1 text-xl font-bold">
                      {edu.degree}
                    </h3>

                    <p className="mt-1 text-[#177e89]">
                      {edu.institution}
                    </p>

                    <p className="mt-1 text-sm text-[#667085]">
                      {edu.period}
                    </p>

                    {/* Coursework */}
                    {edu.coursework.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded-lg border border-[#d8e7e2] bg-white/70 px-3 py-1 text-xs font-semibold text-[#54646c]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Score Box */}
                <div className="rounded-lg border border-[#d8e7e2] bg-[#f7fffc] px-4 py-3 text-right">
                  <div className="font-accent text-xl font-bold text-[#177e89]">
                    {edu.cgpa}
                  </div>

                  <div className="text-xs uppercase tracking-wide text-[#667085]">
                    Score
                  </div>
                </div>

              </div>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}