import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { socials } = portfolioData.hero;

  return (
    <section id="contact" className="py-12 md:py-14 bg-primary-50/50 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.4 }} className="rounded-xl border border-dark-border bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center shadow-sm hover:shadow-md transition-shadow">
          <div className="lg:col-span-7">
            <p className="text-sm md:text-base font-semibold text-primary-300 uppercase tracking-[0.14em] mb-3">Get in touch</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-dark-text">Have a frontend project in mind?</h2>
            <p className="text-dark-muted mt-3 leading-7 max-w-xl">Reach out about a role, product, or collaboration. I’d be glad to connect.</p>
            <div className="flex flex-wrap gap-2.5 mt-5">
              <a href={`mailto:${socials.email}`} className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-500 hover:bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300">
                Email me <FaArrowRight className="w-3 h-3" />
              </a>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg border border-dark-border bg-white px-4 py-2.5 text-sm font-semibold text-dark-text hover:border-primary-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300">
                <FaLinkedin className="w-4 h-4 text-primary-500" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:grid-cols-1">
            <a href={`mailto:${socials.email}`} className="rounded-lg border border-dark-border bg-primary-50/40 px-4 py-3 flex items-center gap-3 hover:border-primary-300 transition-colors">
              <FaEnvelope className="w-4 h-4 text-primary-500 shrink-0" aria-hidden="true" />
              <span className="min-w-0"><span className="block text-[11px] text-dark-muted mb-0.5">Email</span><span className="block text-sm font-medium text-dark-text break-all">{socials.email}</span></span>
            </a>
            <a href={`tel:${socials.phone}`} className="rounded-lg border border-dark-border bg-primary-50/40 px-4 py-3 flex items-center gap-3 hover:border-primary-300 transition-colors">
              <FaPhoneAlt className="w-4 h-4 text-primary-500 shrink-0" aria-hidden="true" />
              <span className="min-w-0"><span className="block text-[11px] text-dark-muted mb-0.5">Phone</span><span className="block text-sm font-medium text-dark-text">{socials.phone}</span></span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
