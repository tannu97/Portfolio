import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Education", id: "education" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Certificates", id: "certificates" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] =
    useState(false);

  const [open, setOpen] =
    useState(false);

  const [active, setActive] =
    useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const current = [...links]
        .reverse()
        .find((link) => {
          const el =
            document.getElementById(
              link.id
            );

          return (
            el &&
            el.getBoundingClientRect()
              .top < 180
          );
        });

      if (current)
        setActive(current.id);
    };

    onScroll();

    window.addEventListener(
      "scroll",
      onScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        onScroll
      );
  }, []);

  const scrollTo = (id) => {
  setOpen(false);

  setTimeout(() => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, 300);
};

  return (
    <motion.nav
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
      }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/78 shadow-[0_18px_60px_rgba(26,64,58,0.12)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="section-shell flex items-center justify-between py-4">

        {/* Logo */}
        <button
          onClick={() =>
            scrollTo("home")
          }
          className="font-accent text-left text-xl font-bold text-[#17202a]"
        >
          TS
          <span className="text-[#177e89]">
            .
          </span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-5 lg:flex">

          {links.map((link) => (
            <button
              key={link.id}
              onClick={() =>
                scrollTo(link.id)
              }
              className={`nav-link ${
                active === link.id
                  ? "active text-[#177e89]"
                  : ""
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() =>
            setOpen((value) => !value)
          }
          className="glass flex h-11 w-11 items-center justify-center rounded-lg text-[#177e89] lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="border-t border-[#dce9e5] bg-white/90 px-5 py-4 backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-3">

              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() =>
                    scrollTo(link.id)
                  }
                  className="nav-link text-left"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}