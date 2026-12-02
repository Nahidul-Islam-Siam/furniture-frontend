import { motion } from 'framer-motion';
import { MotionHeading } from './MotionHeading';

export const RichTextSection = () => {
  return (
    <section className="py-10 sm:py-16 bg-white border-b border-neutral-100 overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-3 sm:space-y-4">
        <div>
          <MotionHeading
            tag="h2"
            className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-neutral-900 leading-snug tracking-tight"
          >
            We do work furniture a little bit different.
          </MotionHeading>
        </div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.26, 0.54, 0.32, 1] }}
          className="font-sans text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto font-light"
        >
          That means easy, affordable, and flexible—whether you’re furnishing your home office or your business.
        </motion.p>
      </div>
    </section>
  );
};

