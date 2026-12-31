import { motion } from 'framer-motion';
import { FaCalendarAlt } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-12 md:py-14 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div className="max-w-3xl mb-8" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.35 }}>
          <p className="text-sm md:text-base font-semibold text-primary-300 uppercase tracking-[0.14em] mb-3">Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark-text">Where I’ve contributed</h2>
          <p className="text-dark-muted mt-4 max-w-2xl leading-7">Frontend development across business applications, marketplaces, and full-stack product teams.</p>
        </motion.div>

        <div className="space-y-3">
          {portfolioData.experience.map((experience, index) => (
            <motion.article
              key={experience.company}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              whileHover={{ y: -2, transition: { duration: 0.18 } }}
              className="rounded-xl border border-dark-border bg-dark-card p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-primary-200 transition-[border-color,box-shadow]"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-dark-text">{experience.company}</h3>
                    <p className="text-sm text-dark-muted mt-0.5">{experience.position}</p>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-300 inline-flex items-center gap-2 rounded-md bg-primary-50 px-2.5 py-1.5">
                    <FaCalendarAlt aria-hidden="true" /> {experience.duration}
                  </p>
                </div>
                <div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                    {experience.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex gap-3 text-sm text-dark-muted leading-6">
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" aria-hidden="true" />
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-dark-border/80">
                    {experience.technologies.map((technology) => (
                      <span key={technology} className="px-2.5 py-1 rounded-md border border-dark-border bg-dark-bg/70 text-xs text-dark-muted">{technology}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
