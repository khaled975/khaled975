import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { services } from "../data.js";

const variants = {
  initial: { x: -300, y: 50, opacity: 0 },
  animate: { x: 0, y: 0, opacity: 1, transition: { duration: 1, staggerChildren: 0.1 } },
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="services"
      variants={variants}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
    >
      <motion.div className="services-intro" variants={variants}>
        <p>
          I focus on helping your brand grow
          <br /> and move forward
        </p>
        <hr />
      </motion.div>

      <motion.div className="services-title" variants={variants}>
        <div className="services-title-row">
          <img src="/people.webp" alt="" />
          <h1>
            <motion.span whileHover={{ color: "#ffa500" }}>Unique </motion.span>Ideas
          </h1>
        </div>
        <div className="services-title-row">
          <h1>
            <motion.span whileHover={{ color: "#ffa500" }}>For Your </motion.span>Business.
          </h1>
          <div className="pill">What we do?</div>
        </div>
      </motion.div>

      <div className="container">
        <motion.div className="services-list" variants={variants}>
          {services.map((s) => (
            <motion.div className="service-box" key={s.title} variants={variants}>
              <h5>{s.title}</h5>
              <p>{s.desc}</p>
              <a href="#Contact" className="service-go">
                Go
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
