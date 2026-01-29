import {motion, steps} from "motion/react";
export default function BlockyPop({ children, delay = 0, margin = "-100px" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ margin: margin, once: true }}
      transition={{ delay, duration: 0.50, ease: steps(4), type: "tween" }}
    >
      {children}
    </motion.div>
  );
}