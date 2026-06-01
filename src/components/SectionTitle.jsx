import { motion } from "framer-motion";

const SectionTitle = ({ eyebrow, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    className="max-w-3xl"
  >
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b68d56]">{eyebrow}</p>
    <h2 className="font-display text-4xl font-bold text-slate-950 sm:text-6xl">{title}</h2>
    {description ? <p className="mt-4 text-lg text-slate-600">{description}</p> : null}
  </motion.div>
);

export default SectionTitle;
