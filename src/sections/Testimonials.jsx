import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Testimonials() {
  const testimonials = portfolioData.testimonials;

  return (
    <section id="testimonials" className="py-24 bg-dark-bg/40 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold text-primary-400 uppercase tracking-widest mb-3">Endorsements</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-dark-text">
            What Professionals Say About Me
          </p>
          <div className="w-12 h-1 bg-primary-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-dark-card border border-dark-border/80 flex flex-col justify-between hover:border-primary-500/20 transition-all duration-300 relative group"
            >
              {/* Quote Icon Accent */}
              <FaQuoteLeft className="absolute top-6 right-6 w-8 h-8 text-primary-500/10 group-hover:text-primary-500/20 transition-colors duration-300" />

              <div>
                {/* 5 Stars Rating Indicator */}
                <div className="flex gap-1 mb-6 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="w-3.5 h-3.5" />
                  ))}
                </div>

                {/* Testimonial Quote text */}
                <p className="text-dark-muted text-sm italic leading-relaxed mb-8 text-left">
                  "{test.text}"
                </p>
              </div>

              {/* Author Profile */}
              <div className="flex items-center gap-4 pt-4 border-t border-dark-border/40">
                <img 
                  src={test.avatar} 
                  alt={test.name}
                  loading="lazy" 
                  className="w-12 h-12 rounded-full object-cover border border-dark-border"
                />
                <div className="text-left">
                  <h4 className="font-bold text-dark-text text-sm">{test.name}</h4>
                  <p className="text-xs text-dark-muted">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
