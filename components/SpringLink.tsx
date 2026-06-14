"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { springPress } from "@/components/SpringButton";

type SpringLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

export default function SpringLink({ href, className, children }: SpringLinkProps) {
  return (
    <Link href={href} className={className}>
      <motion.span
        whileTap={{ scale: 0.94 }}
        transition={springPress}
        className="inline-flex h-full w-full items-center justify-center gap-2"
      >
        {children}
      </motion.span>
    </Link>
  );
}
