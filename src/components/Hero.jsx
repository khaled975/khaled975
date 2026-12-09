import { motion } from "framer-motion";

const textVariants = {
  initial: { x: -500, opacity: 0 },
  animate: {
    x: 0,
    opacity: 1,
    transition: { delay: 0.3, duration: 1, staggerChildren: 0.1 },
  },
};

const sliderVariants = {
  initial: { x: 0 },
  animate: {
    x: "-330%",
    transition: { duration: 20, repeat: Infinity, repeatType: "mirror" },
  },
};

export default function Hero() {
  return (
    <div className="hero">
      <div className="container hero-container">
        <motion.div className="hero-text" variants={textVariants} initial="initial" animate="animate">
          <motion.h3 className="eyebrow" variants={textVariants}>
            KHALED ABD EL-MOHSEN
          </motion.h3>
          <motion.h2 className="hero-title" variants={textVariants}>
            Frontend Developer
          </motion.h2>
          <motion.div className="hero-buttons" variants={textVariants}>
            <a href="#Portfolio" className="btn btn-outline">
              See The Latest Works
            </a>
            <a href="#Contact" className="btn">
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </div>
      <motion.div className="hero-slider" variants={sliderVariants} initial="initial" animate="animate">
        Front End React Developer
      </motion.div>
      <div className="hero-image">
        <img src="/me1.png" alt="Khaled Abd El-Mohsen" />
      </div>
    </div>
  );
}
