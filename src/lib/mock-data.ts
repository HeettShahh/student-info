// Centralized mock data for the entire app

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  experience: string;
  posted: string;
  description: string;
  skills: string[];
  applicants: number;
  isHot?: boolean;
  isNew?: boolean;
  responsibilities?: string[];
  requirements?: string[];
  niceToHave?: string[];
  benefits?: string[];
  companyDescription?: string;
  companyInfo?: { size: string; industry: string; founded: string; website: string };
  deadline?: string;
}

export const allJobs: Job[] = [
  {
    id: '1', title: 'Senior Frontend Developer', company: 'TechCorp Inc.', location: 'San Francisco, CA',
    type: 'Full-time', salary: '$120K - $180K', experience: '5+ years', posted: '2 hours ago',
    description: 'We are looking for a Senior Frontend Developer to join our team and help build the next generation of our product. You will work closely with our design and backend teams to create beautiful, performant, and accessible user interfaces.',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'], applicants: 45, isNew: true, isHot: true,
    responsibilities: ['Lead frontend initiatives', 'Mentor junior developers', 'Architect scalable solutions', 'Conduct code reviews', 'Optimize performance', 'Collaborate with designers'],
    requirements: ['5+ years frontend experience', 'Expert React & TypeScript', 'State management experience', 'Web performance optimization', 'Testing frameworks', 'Strong communication'],
    niceToHave: ['GraphQL experience', 'Design systems knowledge', 'CI/CD experience', 'Open source contributions'],
    benefits: ['Competitive salary & equity', 'Health/dental/vision', 'Unlimited PTO', 'Remote-friendly', '401(k) matching', 'Learning budget'],
    companyDescription: 'TechCorp is a leading technology company focused on building innovative solutions for the modern enterprise.',
    companyInfo: { size: '5,000-10,000', industry: 'Technology', founded: '2010', website: 'techcorp.com' }, deadline: '30 days left',
  },
  {
    id: '2', title: 'Product Designer', company: 'DesignHub', location: 'New York, NY',
    type: 'Full-time', salary: '$90K - $130K', experience: '3+ years', posted: '5 hours ago',
    description: 'Join our design team to create beautiful and intuitive user experiences for millions of users.',
    skills: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping'], applicants: 78, isNew: true,
    responsibilities: ['Design user interfaces', 'Create prototypes', 'Conduct user research', 'Build design systems'],
    requirements: ['3+ years design experience', 'Figma proficiency', 'Portfolio required', 'User research skills'],
    benefits: ['Competitive pay', 'Creative freedom', 'Flexible hours', 'Design tools budget'],
    companyDescription: 'DesignHub is a creative agency specializing in digital product design.',
    companyInfo: { size: '50-200', industry: 'Design', founded: '2018', website: 'designhub.com' },
  },
  {
    id: '3', title: 'Backend Engineer', company: 'CloudScale', location: 'Remote',
    type: 'Full-time', salary: '$130K - $170K', experience: '4+ years', posted: '1 day ago',
    description: 'Build scalable backend systems that power our cloud infrastructure serving millions of requests.',
    skills: ['Python', 'AWS', 'Kubernetes', 'PostgreSQL'], applicants: 62,
    responsibilities: ['Build APIs', 'Manage databases', 'Scale infrastructure', 'Write tests'],
    requirements: ['4+ years backend', 'Python expertise', 'Cloud experience', 'Database design'],
    companyDescription: 'CloudScale provides enterprise-grade cloud infrastructure solutions.',
    companyInfo: { size: '200-500', industry: 'Cloud Computing', founded: '2015', website: 'cloudscale.com' },
  },
  {
    id: '4', title: 'Data Science Intern', company: 'AI Labs', location: 'Boston, MA',
    type: 'Internship', salary: '$30/hr', experience: '0-1 years', posted: '2 days ago',
    description: 'Great opportunity for students to learn and apply machine learning in real-world projects.',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'], applicants: 156, isHot: true,
    companyInfo: { size: '50-100', industry: 'AI Research', founded: '2019', website: 'ailabs.com' },
  },
  {
    id: '5', title: 'DevOps Engineer', company: 'FastDeploy', location: 'Austin, TX',
    type: 'Contract', salary: '$80/hr', experience: '3+ years', posted: '3 days ago',
    description: 'Help us automate and improve our deployment pipeline with modern DevOps practices.',
    skills: ['Docker', 'CI/CD', 'Terraform', 'Linux'], applicants: 34,
    companyInfo: { size: '20-50', industry: 'DevOps', founded: '2020', website: 'fastdeploy.com' },
  },
  {
    id: '6', title: 'Mobile Developer', company: 'AppVenture', location: 'Seattle, WA',
    type: 'Full-time', salary: '$110K - $150K', experience: '3+ years', posted: '4 days ago',
    description: 'Build cross-platform mobile applications that delight millions of users worldwide.',
    skills: ['React Native', 'iOS', 'Android', 'JavaScript'], applicants: 89,
    companyInfo: { size: '100-300', industry: 'Mobile Apps', founded: '2016', website: 'appventure.com' },
  },
  {
    id: '7', title: 'Full Stack Developer', company: 'WebFlow Studios', location: 'Remote',
    type: 'Full-time', salary: '$100K - $140K', experience: '3+ years', posted: '5 days ago',
    description: 'Build end-to-end web applications using modern JavaScript frameworks and cloud services.',
    skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'], applicants: 95,
    companyInfo: { size: '30-80', industry: 'Web Development', founded: '2017', website: 'webflowstudios.com' },
  },
  {
    id: '8', title: 'UI Engineer', company: 'PixelPerfect', location: 'Los Angeles, CA',
    type: 'Full-time', salary: '$95K - $135K', experience: '2+ years', posted: '6 days ago',
    description: 'Create pixel-perfect, responsive UI components for our design platform.',
    skills: ['React', 'CSS', 'TypeScript', 'Storybook'], applicants: 41,
    companyInfo: { size: '50-150', industry: 'Design Tools', founded: '2019', website: 'pixelperfect.com' },
  },
  {
    id: '9', title: 'Machine Learning Engineer', company: 'DeepMind Labs', location: 'San Jose, CA',
    type: 'Full-time', salary: '$150K - $220K', experience: '4+ years', posted: '1 week ago',
    description: 'Develop and deploy ML models at scale for cutting-edge AI applications.',
    skills: ['Python', 'PyTorch', 'TensorFlow', 'MLOps'], applicants: 112, isHot: true,
    companyInfo: { size: '500-2000', industry: 'AI/ML', founded: '2014', website: 'deepmindlabs.com' },
  },
  {
    id: '10', title: 'Security Engineer', company: 'CyberShield', location: 'Washington, DC',
    type: 'Full-time', salary: '$125K - $175K', experience: '5+ years', posted: '1 week ago',
    description: 'Protect critical infrastructure and applications from cyber threats.',
    skills: ['Security', 'Python', 'Penetration Testing', 'Cloud Security'], applicants: 28,
    companyInfo: { size: '100-500', industry: 'Cybersecurity', founded: '2012', website: 'cybershield.com' },
  },
  {
    id: '11', title: 'React Developer', company: 'StartupX', location: 'Denver, CO',
    type: 'Full-time', salary: '$85K - $120K', experience: '2+ years', posted: '1 week ago',
    description: 'Join a fast-growing startup building the future of e-commerce.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'], applicants: 67,
    companyInfo: { size: '10-30', industry: 'E-commerce', founded: '2021', website: 'startupx.com' },
  },
  {
    id: '12', title: 'QA Automation Engineer', company: 'TestPro', location: 'Remote',
    type: 'Contract', salary: '$70/hr', experience: '3+ years', posted: '2 weeks ago',
    description: 'Build and maintain automated testing frameworks for web and mobile applications.',
    skills: ['Cypress', 'Selenium', 'JavaScript', 'CI/CD'], applicants: 43,
    companyInfo: { size: '20-60', industry: 'QA Services', founded: '2018', website: 'testpro.com' },
  },
];

export interface Community {
  id: string;
  name: string;
  description: string;
  purpose: string;
  topics: string[];
  tags: string[];
  memberCount: number;
  postCount: number;
  avatar: string;
  isJoined: boolean;
  createdBy: string;
  createdAt: string;
  isPublic: boolean;
}

export const mockCommunities: Community[] = [
  {
    id: '1', name: 'React Developers', description: 'A community for React enthusiasts to share knowledge, tips, and best practices.',
    purpose: 'Knowledge sharing and networking for React developers worldwide.',
    topics: ['React', 'Frontend', 'JavaScript', 'Web Development'], tags: ['React', 'JavaScript', 'Frontend', 'TypeScript'],
    memberCount: 12500, postCount: 3400, avatar: 'RD', isJoined: true, createdBy: 'Alex Johnson', createdAt: '2023-01-15', isPublic: true,
  },
  {
    id: '2', name: 'AI & Machine Learning', description: 'Discuss the latest in AI, ML, deep learning, and data science.',
    purpose: 'Explore cutting-edge AI/ML research and applications together.',
    topics: ['AI', 'Machine Learning', 'Deep Learning', 'Data Science'], tags: ['Python', 'TensorFlow', 'PyTorch', 'ML'],
    memberCount: 8900, postCount: 2100, avatar: 'AI', isJoined: false, createdBy: 'Lisa Park', createdAt: '2023-03-20', isPublic: true,
  },
  {
    id: '3', name: 'Career Growth & Mentorship', description: 'Connect with mentors, share career advice, and grow professionally.',
    purpose: 'Help professionals navigate their career paths with guidance from experienced mentors.',
    topics: ['Career', 'Mentorship', 'Professional Development', 'Networking'], tags: ['Career', 'Mentorship', 'Leadership', 'Growth'],
    memberCount: 15200, postCount: 4500, avatar: 'CG', isJoined: true, createdBy: 'Emily Watson', createdAt: '2022-11-10', isPublic: true,
  },
  {
    id: '4', name: 'DevOps & Cloud', description: 'Share DevOps practices, cloud architecture patterns, and infrastructure automation.',
    purpose: 'Bridge the gap between development and operations teams.',
    topics: ['DevOps', 'Cloud', 'AWS', 'Kubernetes'], tags: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
    memberCount: 6700, postCount: 1800, avatar: 'DC', isJoined: false, createdBy: 'David Kim', createdAt: '2023-05-01', isPublic: true,
  },
  {
    id: '5', name: 'UX Design Collective', description: 'A space for designers to critique work, share resources, and discuss trends.',
    purpose: 'Elevate the design community through collaboration and feedback.',
    topics: ['UX', 'UI', 'Design', 'Accessibility'], tags: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping'],
    memberCount: 9400, postCount: 2800, avatar: 'UX', isJoined: false, createdBy: 'Michael Rodriguez', createdAt: '2023-02-14', isPublic: true,
  },
  {
    id: '6', name: 'Startup Founders Hub', description: 'Connect with fellow founders, share experiences, and find co-founders.',
    purpose: 'Support startup founders through their entrepreneurial journey.',
    topics: ['Startups', 'Entrepreneurship', 'Funding', 'Growth'], tags: ['Startup', 'Business', 'Venture Capital', 'Product'],
    memberCount: 4200, postCount: 1200, avatar: 'SF', isJoined: false, createdBy: 'Sarah Chen', createdAt: '2023-07-01', isPublic: true,
  },
];
