import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({
  kicker,
  title,
  lead,
  light = false,
}: {
  kicker: string;
  title: string;
  lead?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="max-w-2xl">
      <p
        className={
          light ? "text-sm font-medium text-brand-peach" : "text-sm font-medium text-brand-amber"
        }
      >
        {kicker}
      </p>
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-[1.35] md:text-[2.6rem] ${light ? "text-background" : "text-primary"}`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-6 text-lg ${light ? "text-background/75" : "text-muted-foreground"}`}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
