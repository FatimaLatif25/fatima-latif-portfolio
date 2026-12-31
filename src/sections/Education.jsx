import { FaGraduationCap } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-12 md:py-14 bg-primary-50/50 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div className="mb-8" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.35 }}>
          <p className="text-sm md:text-base font-semibold text-primary-300 uppercase tracking-[0.14em] mb-3">Education</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark-text">Academic background</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {portfolioData.education.map((item) => (
            <motion.article key={item.degree} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -3 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.25, delay: 0.06 }} className="group p-5 rounded-xl border border-dark-border bg-white flex gap-3.5 items-start shadow-sm hover:shadow-md hover:border-primary-200 transition-[border-color,box-shadow]">
              <span className="w-10 h-10 shrink-0 rounded-lg bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-600 transition-transform duration-200 group-hover:scale-105">
                <FaGraduationCap aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold text-dark-text">{item.degree}</h3>
                <p className="text-sm text-dark-muted mt-1">{item.institution}{item.duration ? ` · ${item.duration}` : ''}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
