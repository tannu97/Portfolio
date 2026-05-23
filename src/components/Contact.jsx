import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import {
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Github,
} from "lucide-react";

import { personalInfo } from "../data/portfolio";

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const contacts = [
    {
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      Icon: Mail,
    },

    {
      label: "GitHub",
      value: "github.com/tannu97",
      href: personalInfo.github,
      Icon: Github,
    },

    {
      label: "Phone",
      value: "+91 7818032157",
      href: "tel:+917818032157",
      Icon: Phone,
    },

    {
      label: "LinkedIn",
      value: "Let's Connect",
      href: personalInfo.linkedin,
      Icon: Linkedin,
    },

    {
      label: "Address",
      value: "Haryana, India",
      href: "#",
      Icon: MapPin,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="section-pad"
    >
      <div className="section-shell">

        {/* Heading */}
        <div className="mb-12 max-w-3xl">
          <p className="section-kicker">
            09 / Contact
          </p>

          <h2 className="section-title">
            Let us connect
          </h2>

          <p className="section-copy mt-4">
            Open to internships,
            collaborations, freelance work,
            and project discussions.
          </p>
        </div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={
            inView
              ? { opacity: 1, y: 0 }
              : {}
          }
          transition={{ duration: 0.6 }}
          className="grid gap-5 md:grid-cols-2"
        >
          {contacts.map(
            ({ label, value, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-3d soft-panel flex items-center gap-5 p-5 transition hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="icon-box">
                  <Icon size={20} />
                </div>

                {/* Content */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#667085]">
                    {label}
                  </p>

                  <p className="mt-1 text-base font-semibold text-[#101828] break-all">
                    {value}
                  </p>
                </div>
              </a>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}