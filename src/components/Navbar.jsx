import { useState } from "react";
import { motion } from "framer-motion";
import { navLinks, socials } from "../data.js";

const sidebarVariants = {
  open: {
    clipPath: "circle(1200px at 50px 50px)",
    transition: { type: "spring", stiffness: 20 },
  },
  closed: {
    clipPath: "circle(30px at 50px 50px)",
    transition: { delay: 0.5, type: "spring", stiffness: 400, damping: 40 },
  },
};

const linksVariants = {
  open: { transition: { staggerChildren: 0.1 } },
  closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
};

const itemVariants = {
  open: { y: 0, opacity: 1 },
  closed: { y: 50, opacity: 0 },
};

function ToggleButton({ onClick, open }) {
  return (
    <button className="sidebar-toggle" onClick={onClick} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
      <svg width="23" height="23" viewBox="0 0 23 23">
        <motion.path
          strokeWidth="3"
          stroke="black"
          strokeLinecap="round"
          variants={{ closed: { d: "M 2 2.5 L 20 2.5" }, open: { d: "M 3 16.5 L 17 2.5" } }}
        />
        <motion.path
          d="M 2 9.423 L 20 9.423"
          strokeWidth="3"
          stroke="black"
          strokeLinecap="round"
          variants={{ closed: { opacity: 1 }, open: { opacity: 0 } }}
        />
        <motion.path
          strokeWidth="3"
          stroke="black"
          strokeLinecap="round"
          variants={{ closed: { d: "M 2 16.346 L 20 16.346" }, open: { d: "M 3 2.5 L 17 16.346" } }}
        />
      </svg>
    </button>
  );
}

function Sidebar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.div className="sidebar" initial="closed" animate={open ? "open" : "closed"}>
      <motion.div className="sidebar-bg" variants={sidebarVariants}>
        <motion.nav className="sidebar-links" variants={linksVariants}>
          {navLinks.map((link) => (
            <motion.a
              key={link}
              href={`#${link}`}
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              {link}
            </motion.a>
          ))}
        </motion.nav>
      </motion.div>
      <ToggleButton open={open} onClick={() => setOpen((o) => !o)} />
    </motion.div>
  );
}

export default function Navbar() {
  return (
    <div className="navbar container">
      <Sidebar />
      <div className="navbar-inner">
        <motion.span
          className="navbar-logo"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <img src="/khlogo2.png" alt="KH logo" width="150" />
        </motion.span>
        <motion.div
          className="socials"
          initial={{ x: 400 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
              <img src={s.icon} alt={s.name} />
            </a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
