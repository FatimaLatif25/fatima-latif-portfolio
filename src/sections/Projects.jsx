import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const projectAreas = {
  'Amtar Marketplace': 'Marketplace',
  'Amtar CMS': 'Business management',
  'Refill Doctor': 'Healthcare · Practitioner',
  'Refill Health': 'Healthcare · Patient'
};

export default function Projects() {
  return (
    <section id="projects" className="py-12 md:py-14 bg-dark-bg/45 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div className="max-w-3xl mb-8" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.35 }}>
          <p className="text-sm md:text-base font-semibold text-primary-300 uppercase tracking-[0.14em] mb-3">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark-text">Products and experiences</h2>
          <p className="text-dark-muted mt-4 max-w-2xl leading-7">A selection of marketplace, business, and healthcare applications I’ve worked on.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {portfolioData.projects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: (idx % 2) * 0.06 }}
              whileHover={{ y: -4, transition: { duration: 0.18 } }}
              className="rounded-2xl border border-dark-border bg-dark-card p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-primary-200 transition-[border-color,box-shadow]"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl border border-primary-500/20 bg-primary-500/10 text-primary-300 flex items-center justify-center font-semibold text-sm">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wide text-dark-muted">{projectAreas[project.title]}</span>
                </div>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-dark-text mb-2">{project.title}</h3>
              <p className="text-sm leading-6 text-dark-muted mb-5">{project.description}</p>

              <ul className="space-y-2.5 mb-6">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-5 text-dark-muted">
                    <span className="mt-[0.55rem] w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-dark-border/80">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded-md border border-dark-border bg-dark-bg/70 text-xs text-dark-muted">{tech}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
