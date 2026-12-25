import { motion } from 'framer-motion';

export default function PageHero({ eyebrow, title, accent, subtitle, image, imageAlt = '' }) {
  return (
    <section className="page-hero">
      <div className={`container page-hero-inner ${image ? 'has-image' : ''}`}>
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

        {image && (
          <motion.div
            className="page-hero-media"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={image} alt={imageAlt} />
          </motion.div>
        )}
      </div>
    </section>
  );
}
