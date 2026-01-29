import { motion, steps } from "motion/react";

export default function BlockyDown({ children, delay = 0, margin = "-100px" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -5, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ margin: margin , once: true}}
      transition={{ duration: 0.75, ease: steps(4), type: "tween", delay }}
    >
      {children}
    </motion.div>
  );
}
