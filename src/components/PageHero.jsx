import { motion } from 'framer-motion';

export default function PageHero({ eyebrow, title, accent, subtitle, image }) {
  return (
    <section
      className={`page-hero ${image ? 'has-bg' : ''}`}
      style={image ? { backgroundImage: `url(${image})` } : undefined}
    >
      <div className="container page-hero-inner">
        <motion.div
          className="page-hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>
            {title} {accent && <span>{accent}</span>}
          </h1>
          {subtitle && <p>{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
