import { motion } from "framer-motion";
import GradientRing from "./GradientRing";

type Props = {
  eyebrow?: string;
  title: string;
  italic: string;
  sub: string;
  action?: { label: string; href: string };
  center?: boolean;
};

export default function SectionHeader({ eyebrow, title, italic, sub, action, center }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      className={`mb-10 flex flex-col gap-6 md:mb-14 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <div className={center ? "flex flex-col items-center" : ""}>
        {eyebrow && (
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">{eyebrow}</span>
          </div>
        )}
        <h2 className="text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
          {title} <span className="font-display italic">{italic}</span>
        </h2>
        <p className="mt-4 max-w-md text-sm text-muted md:text-base">{sub}</p>
      </div>
      {action && (
        <a
          href={action.href}
          target="_blank"
          rel="noreferrer"
          className={`group relative ${center ? "inline-flex" : "hidden md:inline-flex"} rounded-full text-sm`}
        >
          <GradientRing />
          <span className="relative flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 transition-colors group-hover:border-transparent">
            {action.label} <span aria-hidden>→</span>
          </span>
        </a>
      )}
    </motion.div>
  );
}
