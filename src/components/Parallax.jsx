import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Parallax({ type }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "500%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const isServices = type === "services";

  return (
    <div
      ref={ref}
      className="parallax"
      style={{
        background: isServices
          ? "linear-gradient(180deg, #111132, #0c0c1d)"
          : "linear-gradient(180deg, #111132, #505064)",
      }}
    >
      <motion.h1 className="heading" style={{ y: yText }}>
        {isServices ? "What We Do?" : "What We Did?"}
      </motion.h1>
      <div className="parallax-layer mountains" style={{ backgroundImage: "url(/mountains.png)" }} />
      <motion.div
        className="parallax-layer planets"
        style={{ y: yBg, backgroundImage: `url(${isServices ? "/planets.png" : "/sun.png"})` }}
      />
      <motion.div className="parallax-layer stars" style={{ x: yBg, backgroundImage: "url(/stars.png)" }} />
    </div>
  );
}
