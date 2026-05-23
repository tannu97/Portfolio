import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Achievements from "./components/Achievements";

import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { personalInfo } from "./data/portfolio";

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max ? (el.scrollTop / max) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <div className="scroll-progress" style={{ width: `${progress}%` }} />;
}

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => setShow(window.scrollY > 520);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!show) return null;

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 btn-primary h-12 w-12 p-0"
      aria-label="Back to top"
    >
      <ArrowUp size={20} />
    </motion.button>
  );
}

function SocialSidebar() {
  const socials = [
    { icon: Github, href: personalInfo.github, label: "GitHub" },
    { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
  ];

  return (
    <div className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
      {socials.map(({ icon: Icon, href, label }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 5, rotateY: -18 }}
          className="glass flex h-10 w-10 items-center justify-center rounded-lg text-[#177e89]"
          title={label}
          aria-label={label}
        >
          <Icon size={17} />
        </motion.a>
      ))}
      <div className="mx-auto h-16 w-px bg-[#a9c4bd]" />
    </div>
  );
}

export default function App() {
  return (
    <div className="noise-bg">
      <Cursor />
      <ScrollProgress />
      <SocialSidebar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
