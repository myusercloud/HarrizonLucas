import { motion } from "framer-motion";

const getOffset = (direction, distance) => {
  switch (direction) {
    case "left":
      return { x: -distance, y: 0 };
    case "right":
      return { x: distance, y: 0 };
    case "down":
      return { x: 0, y: -distance };
    case "up":
    default:
      return { x: 0, y: distance };
  }
};

const MotionFadeIn = ({
  children,
  delay = 0,
  duration = 0.6,
  y = 30,
  direction = "up",
  className,
  ...rest
}) => {
  const offset = getOffset(direction, y);

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export default MotionFadeIn;
