import { motion } from "framer-motion";

export default function StoryFirst() {
  return (
    <section className="bg-bg py-24 md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        className="mx-auto flex max-w-[1000px] flex-col items-center px-6 text-center"
      >
        <span className="mb-8 h-12 w-px bg-stroke" />
        <h2 className="text-4xl font-light leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
          Camera or no camera,
          <br />
          the tool was never the point.
          <br />
          <span className="font-display italic">The story is.</span>
        </h2>
        <p className="mt-8 max-w-lg text-sm text-muted md:text-base">
          A thawing lake, a crowded night taxi, a crow with perfect aim. Every film starts with a story worth telling. The way to tell it comes after.
        </p>
        <span className="mt-8 h-12 w-px bg-stroke" />
      </motion.div>
    </section>
  );
}
