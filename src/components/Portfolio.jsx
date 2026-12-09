import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { projects } from "../data.js";

function ProjectItem({ item }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [-300, 300]);
  const link = item.demo || item.github;

  return (
    <section className="project">
      <div className="project-inner container">
        <div className="project-image" ref={ref}>
          <img src={item.img} alt={item.title} loading="lazy" />
        </div>
        <motion.div className="project-text" style={{ y }}>
          <div className="project-head">
            <h2>{item.title}</h2>
            <span className={`tag ${item.freelance ? "tag-freelance" : ""}`}>
              {item.freelance ? "Freelance" : "Self Project"}
            </span>
          </div>
          <h5 className="project-techs">
            Tech: <span>{item.techs.join(", ")}</span>
          </h5>
          <p>{item.desc}</p>
          <a href={link} target="_blank" rel="noreferrer" className="project-link">
            {item.demo ? "See Demo" : "Github"}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "start start"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div className="portfolio" ref={ref}>
      <div className="portfolio-progress">
        <h1 className="heading">Featured Works</h1>
        <motion.div className="progress-bar" style={{ scaleX }} />
      </div>
      {projects.map((item) => (
        <ProjectItem key={item.title} item={item} />
      ))}
    </div>
  );
}
