import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { name, title, experience, intro, resumeUrl, socials } = portfolioData.hero;

  const goToContact = (event) => {
    event.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[88vh] flex items-center overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 pointer-events-none hero-grid" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div
            className="inline-flex items-center gap-2.5 rounded-full border border-primary-500/25 bg-primary-500/10 px-3.5 py-2 text-sm font-medium text-primary-300 mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-primary-400" />
            Open to frontend opportunities
          </div>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.055em] leading-[1.02] text-dark-text mb-6"
          >
            Hi, I’m<br />
            <span className="text-primary-300">{name}</span>
          </h1>

          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-dark-text">{title}</h2>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-dark-muted" />
            <p className="text-sm font-semibold tracking-wide text-primary-300">{experience}</p>
          </div>

          <p
            className="text-base sm:text-lg text-dark-muted max-w-2xl mb-8 leading-8"
          >
            {intro}
          </p>

          <div
            className="flex flex-wrap items-center gap-3 mb-8"
          >
            <a href="#contact" onClick={goToContact} className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-primary-500 hover:bg-primary-400 text-dark-bg font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300">
              Let’s talk <FaArrowRight className="w-3.5 h-3.5" />
            </a>
            <a href={resumeUrl} download className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg border border-dark-border bg-dark-card text-dark-text font-semibold hover:border-primary-400/60 hover:bg-dark-card/80 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300">
              <FaDownload className="w-3.5 h-3.5 text-primary-300" /> Download resume
            </a>
          </div>

          <div className="flex items-center gap-3 text-dark-muted">
            <span className="text-sm mr-1">Find me</span>
            <a href={socials.github} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub profile"><FaGithub /></a>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn profile"><FaLinkedin /></a>
            <a href={`mailto:${socials.email}`} className="text-sm font-medium hover:text-primary-300 transition-colors">Email</a>
          </div>
        </div>

        <aside
          className="lg:col-span-5"
          aria-label="Professional profile overview"
        >
          <div className="profile-panel rounded-2xl border border-primary-700/70 bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 p-6 sm:p-8 text-white shadow-xl shadow-primary-900/20 transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary-900/25">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/20">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100 mb-2">Profile overview</p>
                <h3 className="text-2xl font-semibold tracking-tight text-white">Building useful web products</h3>
              </div>
              <span className="px-3 py-1.5 rounded-md bg-white/15 border border-white/25 text-white text-xs font-semibold whitespace-nowrap">2 years</span>
            </div>

            <div className="py-5 space-y-4">
              {[
                ['01', 'Marketplaces', 'Customer and business workflows'],
                ['02', 'Healthcare', 'Patient and practitioner experiences'],
                ['03', 'Business tools', 'Dashboards and operations']
              ].map(([number, label, detail]) => (
                <div key={number} className="flex items-center gap-4">
                  <span className="text-xs font-mono text-blue-100">{number}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">{label}</p>
                    <p className="text-xs text-blue-100/90 mt-0.5">{detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-white/20">
              <p className="text-xs text-blue-100 mb-3">Working toolkit</p>
              <div className="flex flex-wrap gap-2">
                {['JavaScript', 'React', 'Tailwind CSS', 'Redux Toolkit', 'React Query'].map((tech) => (
                  <span key={tech} className="px-2.5 py-1.5 rounded-md border border-white/25 bg-white/10 text-xs text-white">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
