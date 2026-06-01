import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const AnimatedCounter = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame;
    let start = 0;

    const tick = () => {
      start += Math.ceil(value / 35);
      if (start >= value) {
        setCount(value);
        return;
      }

      setCount(start);
      frame = window.setTimeout(tick, 40);
    };

    tick();
    return () => window.clearTimeout(frame);
  }, [value]);

  return (
    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-display text-4xl font-bold text-teal">
      {count}
      {suffix}
    </motion.span>
  );
};

export default AnimatedCounter;

