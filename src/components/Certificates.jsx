import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, Eye } from "lucide-react";

import uptoskills from "../assets/uptoskills.png";
import hobby from "../assets/hobby.jpg";
import sih from "../assets/sih.jpg";
import ssh from "../assets/ssh.jpg";
import xen_thon from "../assets/xen_thon.jpg";
import codeclash from "../assets/codeclash.jpg";
import logic_rush from "../assets/logic_rush.jpg";
import tech from "../assets/tech.jpg";
import Nsoc from "../assets/Nsoc.jpg";
import HackRust from "../assets/HackRust.jpg";
import blueprint from "../assets/blueprint.jpg";
import bounty from "../assets/bounty.jpg";
import aws from "../assets/aws.jpg";


const certificates = [
  {
    title: "Web Development Internship Certificate",
    issuer: "UptoSkills",
    date: "2026",
    type: "Internship",
    color: "#177e89",
    previewLink: uptoskills,
  },

  {
    title: "Code Clash - College Level DSA Competition",
    issuer: "DCRUST, Murthal",
    date: "2025",
    type: "Competition",
    color: "#ef7b6d",
    previewLink: codeclash,
  },

  {
    title: "Smart India Hackathon (SIH) 2025",
    issuer: "Government of India",
    date: "2025",
    type: "Hackathon",
    color: "#d4a017",
    previewLink: sih,
  },

  {
    title: "AWS Solution Architecture Job Simulation",
    issuer: "Forage",
    date: "2025",
    type: "Certification",
    color: "#177e89",
    previewLink: aws,
  },

  {
    title: "Xen-on-thon Hackathon",
    issuer: "GTBIT, Delhi",
    date: "2026",
    type: "Hackathon",
    color: "#ef7b6d",
    previewLink: xen_thon,
  },

  {
    title: "HackRust 1.0",
    issuer: "DCRUST, Murthal",
    date: "2026",
    type: "Hackathon",
    color: "#177e89",
    previewLink: HackRust,
  },

  {
    title: "Technova",
    issuer: "DCRUST, Murthal",
    date: "2026",
    type: "Technical Event",
    color: "#d4a017",
    previewLink: hobby,
  },

  {
    title: "SSH-01 Hackathon",
    issuer: "Satyaansh Softech Pvt Ltd",
    date: "2026",
    type: "Hackathon",
    color: "#ef7b6d",
    previewLink: ssh,
  },

  {
    title: "Blueprint 2026",
    issuer: "NIT Tiruchirappalli",
    date: "2026",
    type: "Technical Event",
    color: "#177e89",
    previewLink: blueprint,
  },

  {
    title: "Bounty Quest - Pragyan'26",
    issuer: "NIT Tiruchirappalli",
    date: "2026",
    type: "Competition",
    color: "#d4a017",
    previewLink: bounty,
  },

  {
    title: "Logic Rush - Round 1",
    issuer: "ADGITM, New Delhi",
    date: "2025",
    type: "Competition",
    color: "#6f8f86",
    previewLink: logic_rush,
  },

  {
    title: "NSOC Exccention Security Hackathon",
    issuer: "NSOC",
    date: "2026",
    type: "Hackathon",
    color: "#ef7b6d",
    previewLink: Nsoc,
  },

  {
    title: "Web Master - Technova",
    issuer: "DCRUST, Murthal",
    date: "2026",
    type: "Web Development Event",
    color: "#177e89",
    previewLink: tech,
  },
];

export default function Certificates() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="certificates"
      ref={ref}
      className="section-pad"
    >
      <div className="section-shell">

        {/* Heading */}
        <div className="mb-12 max-w-3xl">
          <p className="section-kicker">
            06 / Certificates
          </p>

          <h2 className="section-title">
            Credentials & Achievements
          </h2>
        </div>

        {/* Certificate Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {certificates.map((cert, i) => (
            <motion.article
              key={cert.title}
              initial={{
                opacity: 0,
                y: 24,
                rotateY: -8,
              }}
              animate={
                inView
                  ? {
                      opacity: 1,
                      y: 0,
                      rotateY: 0,
                    }
                  : {}
              }
              transition={{
                delay: i * 0.08,
              }}
              className="surface-3d soft-panel flex flex-col p-6"
            >

              {/* Icon */}
              <div
                className="icon-box"
                style={{
                  color: cert.color,
                }}
              >
                <Award size={22} />
              </div>

              {/* Content */}
              <h3 className="mt-5 text-xl font-bold leading-snug">
                {cert.title}
              </h3>

              <p
                className="mt-2 font-semibold"
                style={{
                  color: cert.color,
                }}
              >
                {cert.issuer}
              </p>

              <p className="mt-1 text-sm text-[#667085]">
                {cert.date} / {cert.type}
              </p>

              {/* Preview Button */}
              <div className="mt-auto pt-6">
                <a
                  href={cert.previewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline flex items-center justify-center gap-2 px-4 py-2 text-sm text-[#667085]"
                >
                  <Eye size={16} />
                  Preview Certificate
                </a>
              </div>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}