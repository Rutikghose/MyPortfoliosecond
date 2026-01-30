// Centralized, ATS-friendly resume data derived from resume_source.md.
// This file is the single source of truth for all portfolio content.

export const personalInfo = {
  name: 'Rutik Ghose',
  role: 'Full-Stack Developer (Fresher)',
  email: 'rutikghose901@gmail.com',
  phone: '9960824259',
  github: 'https://github.com/Rutikghose',
  linkedIn: 'https://linkedin.com/in/rutik-ghose-452783329',
  summary:
    'Full-Stack Developer with hands-on experience building scalable web applications using React.js, Node.js, Express.js, and MongoDB. Strong understanding of REST APIs, authentication, database design, and frontend-backend integration. Passionate about clean code, performance optimization, and solving real-world problems.',
};

export const skills = {
  programming: ['Java', 'JavaScript', 'PHP', 'Python', 'SQL'],
  frontend: ['HTML', 'CSS', 'React.js'],
  backend: ['Node.js', 'Express.js'],
  databases: ['MongoDB', 'MongoDB Atlas', 'SQL'],
  apisAndAuth: ['REST APIs', 'CRUD', 'JWT Authentication'],
  tools: ['Git', 'GitHub', 'Version Control'],
};

export const projects = [
  {
    title: 'College Campus Portal',
    role: 'Full-Stack Developer',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'Full-stack campus portal that centralizes attendance, library access, college events, and campus navigation for students and faculty.',
    features: [
      'Designed REST APIs and implemented MongoDB database operations for campus modules.',
      'Built a responsive React.js user interface for attendance, library, events, and navigation.',
      'Ensured smooth and secure frontend-backend communication across multiple features.',
    ],
    github: 'https://github.com/yourusername/college-campus-portal',
  },
  {
    title: 'SkillLink Website',
    role: 'Full-Stack Developer',
    techStack: ['React.js', 'Node.js', 'MongoDB'],
    description:
      'Service-based web platform that connects users with professionals and skilled service providers.',
    features: [
      'Implemented authentication, role-based access control, and profile management for users and professionals.',
      'Integrated email notifications and secure backend APIs for critical user flows.',
      'Managed user data and services using MongoDB and scalable API design.',
    ],
    github: 'https://github.com/yourusername/skilllink',
  },
  {
    title: 'Listings Website',
    role: 'Full-Stack Developer',
    techStack: ['Node.js', 'Express.js', 'MongoDB'],
    description:
      'CRUD-based listings platform with support for map-based exploration of items and locations.',
    features: [
      'Developed RESTful APIs for creating, reading, updating, and deleting listings.',
      'Handled server-side data validation and implemented basic security best practices.',
      'Integrated map features to help users visually locate and explore listings.',
    ],
    github: 'https://github.com/yourusername/listings-website',
  },
];

export const experience = {
  title: 'Academic Projects – Full-Stack Developer',
  bullets: [
    'Worked on multiple real-world full-stack applications using the MERN stack.',
    'Applied authentication, database design, and API integration concepts in projects.',
    'Used Git and GitHub for version control, collaboration, and project delivery.',
  ],
};

export const education = [
  {
    degree: 'B.Tech – Computer Science and Engineering',
    institution:
      'Government College of Engineering, Chhatrapati Sambhajinagar',
    details: 'CGPA: 8.1 (Pursuing)',
  },
  {
    degree: 'Diploma – Information Technology',
    institution:
      'Puranmal Lahoti Government Polytechnic, Latur',
    details: 'Percentage: 91.25%',
  },
];

export const achievements = [
  'Winner – College Level Hackathon (IoT-Based Driver Alarm System).',
  'MERN Stack 30-Day Coding Training Certificate.',
  'Web Development Training (Diploma Level).',
  'Strong academic performance and practical coding skills.',
];

