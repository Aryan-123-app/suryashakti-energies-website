"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export const springPress = {
  type: "spring" as const,
  stiffness: 180,
  damping: 22,
  mass: 1.1,
};

type SpringButtonProps = HTMLMotionProps<"button">;

export default function SpringButton({
  children,
  className,
  ...props
}: SpringButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.94 }}
      transition={springPress}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}
