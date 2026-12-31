import {
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaLaptopCode,
  FaMobileAlt, FaDatabase, FaServer, FaTools, FaLock, FaCode, FaBug,
  FaLayerGroup, FaNetworkWired, FaFileCode
} from 'react-icons/fa';
import {
  SiTailwindcss, SiBootstrap, SiRedux, SiNestjs, SiReactquery,
  SiPostman, SiNpm, SiRubyonrails
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const portfolioData = {
  hero: {
    name: 'Fatima Latif',
    title: 'Frontend Developer',
    experience: '2 Years of Experience',
    intro: 'I build responsive, reliable web experiences for marketplaces, business tools, and healthcare products. My work brings clear interfaces, thoughtful workflows, and dependable API integrations together.',
    resumeUrl: '/Fatima_Latif_Resume.pdf',
    socials: {
      github: 'https://github.com/FatimaLatif25',
      linkedin: 'https://www.linkedin.com/in/fatima-latif-78055723a/',
      email: 'fatemahlateef025@gmail.com',
      phone: '+923026317704'
    }
  },

  about: {
    summary: 'Frontend Developer with 2 years of professional experience developing responsive, scalable web applications. I build reusable components, integrate REST APIs, and create role-based interfaces with a focus on maintainable code and smooth user workflows.',
    journey: 'I have contributed to digital marketplaces, business management systems, healthcare applications, and interactive dashboards. I work closely with cross-functional teams to turn product requirements into reliable software.',
    passion: 'I enjoy making complex processes easier to understand and use. I care about accessibility, responsive behavior, practical performance, and code that other developers can maintain.',
    goals: 'I’m continuing to grow across frontend engineering and full-stack collaboration while building useful, user-centered products.',
    stats: [
      { label: 'Years of Experience', value: '2' },
      { label: 'Professional Roles', value: '2' },
      { label: 'Product Areas', value: '4' },
      { label: 'Focus', value: 'Frontend' }
    ]
  },

  education: [
    { degree: "Bachelor's Degree in Software Engineering", institution: 'University of Gujrat (Main Campus)', duration: '2017 - 2021' },
    { degree: 'Intermediate in Computer Science', institution: 'PGC For Women', duration: '' }
  ],

  skills: {
    categories: [
      {
        id: 'frontend',
        title: 'Frontend',
        items: [
          { name: 'JavaScript (ES6+)', icon: FaJs, color: '#F0C75E' },
          { name: 'React.js', icon: FaReact, color: '#75C8D8' },
          { name: 'HTML5', icon: FaHtml5, color: '#E98A65' },
          { name: 'CSS3', icon: FaCss3Alt, color: '#72A9D1' },
          { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#71C9C5' },
          { name: 'Bootstrap', icon: SiBootstrap, color: '#A48BC9' },
          { name: 'Reusable Components', icon: FaLayerGroup, color: '#D5AF75' },
          { name: 'Responsive Design', icon: FaMobileAlt, color: '#8FB99B' }
        ]
      },
      {
        id: 'data',
        title: 'State & Data',
        items: [
          { name: 'Redux Toolkit', icon: SiRedux, color: '#A58BCF' },
          { name: 'React Context API', icon: FaNetworkWired, color: '#7FC6CF' },
          { name: 'React Query', icon: SiReactquery, color: '#E78B76' },
          { name: 'RESTful APIs', icon: FaDatabase, color: '#88B79A' },
          { name: 'Axios', icon: FaServer, color: '#7EA9CC' },
          { name: 'Fetch API', icon: FaCode, color: '#D5AF75' },
          { name: 'CRUD & Error Handling', icon: FaBug, color: '#D78777' }
        ]
      },
      {
        id: 'application',
        title: 'Application',
        items: [
          { name: 'Role-Based Access', icon: FaLock, color: '#D5AF75' },
          { name: 'JWT Authentication', icon: FaLock, color: '#88B79A' },
          { name: 'React Router', icon: FaNetworkWired, color: '#7EA9CC' },
          { name: 'Custom Hooks', icon: FaCode, color: '#A58BCF' },
          { name: 'Lazy Loading', icon: FaFileCode, color: '#7FC6CF' },
          { name: 'Performance & Debugging', icon: FaBug, color: '#E78B76' }
        ]
      },
      {
        id: 'tools',
        title: 'Tools & Workflow',
        items: [
          { name: 'Git', icon: FaGitAlt, color: '#E98A65' },
          { name: 'GitHub', icon: FaGithub, color: '#D1D5D2' },
          { name: 'Jira', icon: FaTools, color: '#7EA9CC' },
          { name: 'VS Code', icon: VscVscode, color: '#7EA9CC' },
          { name: 'Postman', icon: SiPostman, color: '#E98A65' },
          { name: 'npm', icon: SiNpm, color: '#D78777' },
          { name: 'NestJS', icon: SiNestjs, color: '#D78777' },
          { name: 'Ruby on Rails (Basic)', icon: SiRubyonrails, color: '#D78777' },
          { name: 'Agile / Scrum', icon: FaTools, color: '#88B79A' },
          { name: 'Cross-Browser Support', icon: FaLaptopCode, color: '#D5AF75' }
        ]
      }
    ]
  },

  experience: [
    {
      company: 'Bytes Software Solutions',
      position: 'Frontend Developer',
      duration: 'April 2025 - Present',
      responsibilities: [
        'Develop and maintain responsive, scalable, high-performance web applications using React.js, JavaScript (ES6+), and Tailwind CSS.',
        'Build digital marketplaces, business management platforms, healthcare applications, and role-based dashboards.',
        'Manage client-side state with Redux Toolkit and server state with React Query (TanStack Query).',
        'Integrate RESTful APIs with Axios, including data fetching, caching, error handling, and frontend-backend communication.',
        'Design reusable UI components, custom React Hooks, and modular frontend architecture.',
        'Implement quotation management, invoicing, order processing, reporting, and customer service request workflows.',
        'Build role-based access control, authentication workflows, and protected routes.',
        'Improve application performance, responsiveness, and cross-browser compatibility.',
        'Collaborate with backend developers, UI/UX designers, and cross-functional teams in an Agile environment.',
        'Maintain clean, structured, reusable code and follow modern frontend development practices.'
      ],
      technologies: ['React.js', 'JavaScript ES6+', 'Tailwind CSS', 'Redux Toolkit', 'React Query', 'Axios', 'REST APIs']
    },
    {
      company: 'Cybros.dev',
      position: 'Frontend Developer',
      duration: 'April 2023 - March 2024',
      responsibilities: [
        'Developed dynamic web applications using React.js and Ruby on Rails.',
        'Integrated frontend and backend functionality to deliver scalable solutions.',
        'Built responsive interfaces and improved application workflows.',
        'Collaborated with the team to improve usability and application performance.'
      ],
      technologies: ['React.js', 'Ruby on Rails', 'JavaScript', 'HTML5', 'CSS3']
    }
  ],

  projects: [
    {
      title: 'Amtar Marketplace',
      description: 'A customer-facing digital marketplace for discovering products and services and managing requests with businesses.',
      features: [
        'Explore products and services from suppliers and service providers.',
        'Request and compare quotations, then communicate directly with businesses.',
        'Manage orders and service requests in one place.'
      ],
      techStack: ['React.js', 'JavaScript', 'REST APIs', 'Responsive Design'],
      image: 'amtar_marketplace'
    },
    {
      title: 'Amtar CMS',
      description: 'A business management workspace that helps sellers and service providers manage listings, customer requests, and orders.',
      features: [
        'Manage product and service listings.',
        'Respond to quotation requests and monitor orders.',
        'Create and manage invoices and communicate with customers.'
      ],
      techStack: ['React.js', 'Redux', 'Role-Based Access', 'REST APIs'],
      image: 'amtar_cms'
    },
    {
      title: 'Refill Doctor',
      description: 'A clinical workspace supporting approved healthcare practitioners with day-to-day patient care activities.',
      features: [
        'Manage schedules and conduct patient consultations.',
        'Access relevant patient information.',
        'Create and maintain individual care plans.'
      ],
      techStack: ['React.js', 'Healthcare', 'Role-Based Access', 'REST APIs'],
      image: 'refill_doctor'
    },
    {
      title: 'Refill Health',
      description: 'A patient-facing healthcare application that makes it easier to find and access care services.',
      features: [
        'Discover healthcare professionals and book consultations.',
        'Manage laboratory visits.',
        'Browse available healthcare services.'
      ],
      techStack: ['React.js', 'JavaScript', 'Healthcare', 'Responsive Design'],
      image: 'refill_health'
    }
  ],

  services: [
    {
      title: 'Frontend Application Development',
      description: 'Building maintainable, responsive interfaces with reusable components and modern JavaScript.',
      icon: FaReact
    },
    {
      title: 'Responsive UI Development',
      description: 'Creating accessible layouts that work clearly across mobile, tablet, and desktop screens.',
      icon: FaMobileAlt
    },
    {
      title: 'API & Data Integration',
      description: 'Connecting applications to REST APIs and managing data with Redux Toolkit and React Query.',
      icon: FaServer
    },
    {
      title: 'Dashboards & Workflow Interfaces',
      description: 'Developing role-based dashboards for business operations, marketplaces, and service workflows.',
      icon: FaLaptopCode
    },
    {
      title: 'Frontend Maintenance',
      description: 'Improving existing applications through debugging, performance work, and cross-browser fixes.',
      icon: FaTools
    }
  ]
};
