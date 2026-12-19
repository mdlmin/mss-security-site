import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export const MaskLines = ({ lines, className = "", lineClass = "", delay = 0, onLoad = false, testId }) => {
  const parent = { hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: delay } } };
  const child = { hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.05, ease: EASE } } };
  const trigger = onLoad
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, amount: 0.15 } };
  return (
    <motion.div initial="hidden" {...trigger} variants={parent} className={className} data-testid={testId}>
      {lines.map((l, i) => (
        <span key={`${l}-${i}`} className="block overflow-hidden pb-[0.06em] pt-[0.14em] -mt-[0.14em]">
          <motion.span variants={child} className={`block ${lineClass}`}>{l}</motion.span>
        </span>
      ))}
    </motion.div>
  );
};

export const FadeUp = ({ children, delay = 0, className = "", ...rest }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, delay, ease: EASE }}
    className={className}
    {...rest}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children }) => (
  <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--red)] flex items-center gap-3">
    <span className="h-px w-8 bg-[var(--red)]" />
    {children}
  </p>
);
