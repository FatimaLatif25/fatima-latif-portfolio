import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { summary, journey, passion, goals, stats } = portfolioData.about;

  return (
    <section id="about" className="py-12 md:py-14 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <p className="text-sm md:text-base font-semibold text-primary-400 uppercase tracking-[0.14em] mb-3">About me</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark-text">
            My Passion & Professional Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          
          {/* Left Column: Stats & Vision */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-5 rounded-xl glassmorphism glassmorphism-hover text-center"
              >
                <span className="text-3xl sm:text-4xl font-bold text-primary-300 block mb-1">
                  {stat.value}
                </span>
                <span className="text-xs text-dark-muted font-medium uppercase tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="col-span-2 p-5 rounded-xl bg-primary-50 border border-primary-100 text-left mt-1"
            >
              <h3 className="text-sm font-semibold text-dark-text uppercase tracking-wider mb-2">How I work</h3>
              <p className="text-sm text-dark-muted leading-relaxed">
                I work with product and backend teams to build clear user journeys, reusable interfaces, and maintainable frontend systems.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 space-y-4 text-left">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-5 sm:p-6 rounded-xl glassmorphism"
            >
              <h3 className="text-lg font-bold text-dark-text mb-3">Professional Summary</h3>
              <p className="text-dark-muted text-sm sm:text-base leading-relaxed">
                {summary}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-5 sm:p-6 rounded-xl glassmorphism"
            >
              <h3 className="text-lg font-bold text-dark-text mb-3">Career Journey & Passion</h3>
              <p className="text-dark-muted text-sm sm:text-base leading-relaxed">
                {journey}
                <span className="block mt-3">{passion}</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-5 sm:p-6 rounded-xl glassmorphism"
            >
              <h3 className="text-lg font-bold text-dark-text mb-3">Looking Forward</h3>
              <p className="text-dark-muted text-sm sm:text-base leading-relaxed">
                {goals}
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
