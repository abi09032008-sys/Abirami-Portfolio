export interface SkillItem {
  name: string;
  iconKey:
    | 'java'
    | 'c'
    | 'python'
    | 'html'
    | 'css'
    | 'javascript'
    | 'webdesign'
    | 'vscode'
    | 'github'
    | 'problem'
    | 'programming'
    | 'chatgpt'
    | 'gemini'
    | 'communication'
    | 'teamwork'
    | 'time'
    | 'learning';
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface EducationEntry {
  id: string;
  level: string;
  degreeOrBoard: string;
  department?: string;
  institution: string;
  location?: string;
  durationOrYear: string;
  currentYear?: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface InternshipEntry {
  id: string;
  organization: string;
  role: string;
  duration: string;
  technologies: string[];
  responsibilities: string;
  outcomes: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  status: string;
}

export interface HackathonEntry {
  id: string;
  topic: string;
  category: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  summary: string;
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export const portfolioData = {
  profile: {
    logoName: 'ABIRAMI.M',
    shortName: 'Abirami',
    headline: "Hello, I'm ABIRAMI.M",
    shortIntro:
      'An Aspiring Web Developer and Second-Year Computer Science and Engineering Student.',
    description:
      'I am passionate about learning new technologies and creating modern, user-friendly websites.',
    college: 'PET Engineering College',
    location: 'Vallioor',
    degree: 'Bachelor of Engineering (B.E.)',
    department: 'Computer Science and Engineering',
    currentYear: 'Second Year',
    defaultAvatar: '/src/assets/images/student_portrait_placeholder_1797587763205.jpg',
    defaultLinkedInUrl: '',
    defaultGitHubUrl: '',
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    intro:
      'I am ABIRAMI.M, a second-year Computer Science and Engineering student at PET Engineering College, Vallioor. I am passionate about web development and interested in learning new technologies.',
    objective:
      'I am a hardworking and enthusiastic student with good problem-solving and teamwork skills. My career objective is to become a skilled web developer and gain practical industry experience.',
    projectsCompletedCount: 0,
    certificationsEarnedCount: 0,
  },

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      items: [
        { name: 'Java', iconKey: 'java' },
        { name: 'C', iconKey: 'c' },
        { name: 'Python', iconKey: 'python' },
      ],
    },
    {
      id: 'frameworks',
      title: 'Frameworks & Libraries',
      items: [],
    },
    {
      id: 'databases',
      title: 'Databases',
      items: [],
    },
    {
      id: 'web',
      title: 'Web Design & Frontend (In Training)',
      items: [
        { name: 'HTML', iconKey: 'html' },
        { name: 'CSS', iconKey: 'css' },
        { name: 'JavaScript', iconKey: 'javascript' },
        { name: 'Web Design Tools', iconKey: 'webdesign' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      items: [
        { name: 'Visual Studio Code', iconKey: 'vscode' },
        { name: 'GitHub', iconKey: 'github' },
      ],
    },
    {
      id: 'core',
      title: 'Core Engineering Skills',
      items: [
        { name: 'Problem Solving', iconKey: 'problem' },
        { name: 'Basic Programming', iconKey: 'programming' },
      ],
    },
    {
      id: 'ai',
      title: 'AI Tools & Technologies',
      items: [
        { name: 'ChatGPT', iconKey: 'chatgpt' },
        { name: 'Gemini', iconKey: 'gemini' },
      ],
    },
    {
      id: 'soft',
      title: 'Professional & Soft Skills',
      items: [
        { name: 'Communication', iconKey: 'communication' },
        { name: 'Teamwork', iconKey: 'teamwork' },
        { name: 'Time Management', iconKey: 'time' },
        { name: 'Quick Learning', iconKey: 'learning' },
      ],
    },
  ] as SkillCategory[],

  projects: [] as ProjectEntry[],

  hackathons: [
    {
      id: 'ai-sign-care',
      topic: 'AI Sign Care',
      category: 'Hackathon Topic',
    },
  ] as HackathonEntry[],

  education: [
    {
      id: 'be-cse',
      level: 'Undergraduate Degree',
      degreeOrBoard: 'Bachelor of Engineering (B.E.)',
      department: 'Computer Science and Engineering',
      institution: 'PET Engineering College',
      location: 'Vallioor',
      durationOrYear: '4 Years Course',
      currentYear: 'Second Year',
      scoreLabel: 'CGPA',
      scoreValue: '0 (Currently Pursuing)',
    },
    {
      id: 'hsc',
      level: 'Higher Secondary',
      degreeOrBoard: 'Higher Secondary Certificate (12th Standard)',
      institution: 'TVS Government Higher Secondary School',
      durationOrYear: '2023 – 2024',
      scoreLabel: 'Percentage',
      scoreValue: '69.8%',
    },
    {
      id: 'sslc',
      level: 'Secondary School',
      degreeOrBoard: 'Secondary School Certificate (10th Standard)',
      institution: 'TVS Government Higher Secondary School',
      durationOrYear: '2021 – 2022',
      scoreLabel: 'Percentage',
      scoreValue: '69.2%',
    },
  ] as EducationEntry[],

  internships: [
    {
      id: 'idm-tech',
      organization: 'IDM TECHNOLOGY',
      role: 'Web Design Trainee',
      duration: 'Currently Ongoing',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Web Design Tools'],
      responsibilities:
        'Learning website design, creating web pages, practicing frontend development, and working on practical projects.',
      outcomes:
        'Gaining practical knowledge of web design, improving technical skills, creativity, and problem-solving abilities.',
    },
  ] as InternshipEntry[],

  certificationsAndTraining: [
    {
      id: 'bootcamp',
      title: 'Web Design Boot Camp',
      status: 'Currently Learning',
    },
    {
      id: 'tech-dev',
      title: 'Technical Skills Development',
      status: 'Ongoing Training',
    },
    {
      id: 'practical-web',
      title: 'Practical Website Design Training',
      status: 'Ongoing Practice',
    },
  ] as TrainingItem[],

  resumeSummary:
    'Second-year Computer Science and Engineering undergraduate at PET Engineering College, Vallioor, currently training as a Web Design Trainee at IDM Technology. Building foundational skills in Java, C, Python, HTML, CSS, and JavaScript with a strong commitment to problem solving, teamwork, and continuous learning for entry-level IT and web development internships.',
};

/**
 * Exact count of technical languages, web technologies, and tools listed.
 */
export function getTechnologiesLearnedCount(): number {
  const countedCategoryIds = new Set(['languages', 'frameworks', 'databases', 'web', 'tools', 'ai']);
  const uniqueNames = new Set<string>();
  for (const cat of portfolioData.skillCategories) {
    if (countedCategoryIds.has(cat.id)) {
      for (const item of cat.items) {
        uniqueNames.add(item.name);
      }
    }
  }
  return uniqueNames.size;
}
