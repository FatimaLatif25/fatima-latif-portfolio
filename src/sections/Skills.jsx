import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { categories } = portfolioData.skills;
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const activeCategoryData = categories.find((category) => category.id === activeCategory);

  return (
    <section id="skills" className="py-12 md:py-14 bg-dark-bg/45 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div className="max-w-3xl mb-8" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.35 }}>
          <p className="text-sm md:text-base font-semibold text-primary-300 uppercase tracking-[0.14em] mb-3">Skills & tools</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark-text">The tools behind the work</h2>
          <p className="text-dark-muted mt-4 max-w-2xl leading-7">A practical toolkit for building responsive interfaces, connecting services, and maintaining production applications.</p>
        </motion.div>

        <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label="Skill categories">
          {categories.map((category) => (
            <button
              key={category.id}
              id={`skill-tab-${category.id}`}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              aria-controls="skill-panel"
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 ${
                activeCategory === category.id
                  ? 'bg-primary-500 text-dark-bg border-primary-500'
                  : 'bg-dark-card border-dark-border text-dark-muted hover:text-dark-text hover:border-primary-500/50'
              }`}
            >
              {category.title}
              <span className="ml-2 opacity-65">{category.items.length}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategoryData.id}
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${activeCategoryData.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
          >
            {activeCategoryData.items.map((skill) => {
              const Icon = skill.icon;
              return (
                <motion.div key={skill.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -2 }} transition={{ duration: 0.2 }} className="flex items-center gap-3.5 rounded-xl border border-dark-border bg-dark-card px-4 py-4 shadow-sm hover:shadow-md hover:border-primary-200 transition-[border-color,box-shadow]">
                  <span className="w-10 h-10 shrink-0 rounded-lg bg-dark-bg border border-dark-border flex items-center justify-center text-lg" style={{ color: skill.color }} aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="text-sm font-medium text-dark-text">{skill.name}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
