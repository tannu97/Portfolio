import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolio";

const links = ["Home", "About", "Education", "Skills", "Experience", "Projects", "Certificates", "Artwork", "Contact"];

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  const socials = [
    { label: "GitHub", href: personalInfo.github, Icon: Github },
    { label: "LinkedIn", href: personalInfo.linkedin, Icon: Linkedin },
    { label: "Email", href: `mailto:${personalInfo.email}`, Icon: Mail },
  ];

  return (
    <footer className="border-t border-[#d8e7e2] py-12">
      <div className="section-shell">
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr_1fr]">
          <div>
            <div className="font-accent text-2xl font-bold">TS<span className="text-[#177e89]">.</span></div>
            <p className="section-copy mt-3 text-sm">Clean web experiences, thoughtful UI, and practical engineering.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {links.map((link) => (
              <button key={link} onClick={() => scrollTo(link)} className="text-left text-sm font-semibold text-[#667085] transition hover:text-[#177e89]">
                {link}
              </button>
            ))}
          </div>
          <div className="flex gap-2 md:justify-end">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="glass flex h-10 w-10 items-center justify-center rounded-lg text-[#177e89]" aria-label={label}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-[#d8e7e2] pt-6 text-sm text-[#667085]">
          Copyright 2026 Tannu Sehrawat
        </div>
      </div>
    </footer>
  );
}
