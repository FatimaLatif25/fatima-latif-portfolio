import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { name, socials } = portfolioData.hero;

  const currentYear = new Date().getFullYear();

  const handleQuickLink = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="border-t border-dark-border bg-dark-bg/60 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left: Branding & Copyright */}
        <div className="text-center md:text-left">
          <p className="text-dark-text font-semibold text-lg flex items-center justify-center md:justify-start gap-2">
            <span className="w-6 h-6 rounded bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center text-dark-text text-xs font-mono">
              FL
            </span>
            {name}
          </p>
          <p className="text-xs text-dark-muted mt-2">
            &copy; {currentYear} {name}. All rights reserved.
          </p>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-dark-muted">
          <a href="#home" onClick={(e) => handleQuickLink(e, '#home')} className="hover:text-dark-text transition-colors duration-200">Home</a>
          <a href="#about" onClick={(e) => handleQuickLink(e, '#about')} className="hover:text-dark-text transition-colors duration-200">About</a>
          <a href="#skills" onClick={(e) => handleQuickLink(e, '#skills')} className="hover:text-dark-text transition-colors duration-200">Skills</a>
          <a href="#experience" onClick={(e) => handleQuickLink(e, '#experience')} className="hover:text-dark-text transition-colors duration-200">Experience</a>
          <a href="#education" onClick={(e) => handleQuickLink(e, '#education')} className="hover:text-dark-text transition-colors duration-200">Education</a>
          <a href="#projects" onClick={(e) => handleQuickLink(e, '#projects')} className="hover:text-dark-text transition-colors duration-200">Projects</a>
          <a href="#services" onClick={(e) => handleQuickLink(e, '#services')} className="hover:text-dark-text transition-colors duration-200">Services</a>
          <a href="#contact" onClick={(e) => handleQuickLink(e, '#contact')} className="hover:text-dark-text transition-colors duration-200">Contact</a>
        </div>

        {/* Right: Social Links */}
        <div className="flex gap-4">
          <a 
            href={socials.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-10 h-10 rounded-full border border-dark-border bg-dark-card/50 flex items-center justify-center text-dark-muted hover:text-dark-text hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10 transition-all duration-300"
            aria-label="GitHub"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a 
            href={socials.linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-10 h-10 rounded-full border border-dark-border bg-dark-card/50 flex items-center justify-center text-dark-muted hover:text-dark-text hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a 
            href={`mailto:${socials.email}`} 
            className="w-10 h-10 rounded-full border border-dark-border bg-dark-card/50 flex items-center justify-center text-dark-muted hover:text-dark-text hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10 transition-all duration-300"
            aria-label="Email"
          >
            <FaEnvelope className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
