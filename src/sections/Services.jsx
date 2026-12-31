import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-14 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div className="max-w-3xl mb-8" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.35 }}>
          <p className="text-sm md:text-base font-semibold text-primary-300 uppercase tracking-[0.14em] mb-3">What I do</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark-text">Frontend work, end to end</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {portfolioData.services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: (index % 3) * 0.06 }}
                whileHover={{ y: -3, transition: { duration: 0.18 } }}
                className="rounded-xl border border-dark-border bg-dark-card p-6 shadow-sm hover:shadow-md hover:border-primary-200 transition-[border-color,box-shadow]"
              >
                <Icon className="w-5 h-5 text-primary-300 mb-5" aria-hidden="true" />
                <h3 className="text-base font-semibold text-dark-text mb-2">{service.title}</h3>
                <p className="text-sm leading-6 text-dark-muted">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
