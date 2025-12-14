export const userData = {
  profile: {
    name: "Neelam Suneetha",
    role: "Frontend Developer",
    tagline: "Crafting Digital Experiences",
    description:
      "Passionate frontend developer with 2+ years of experience in building scalable, user-centric web applications. Specialized in React ecosystem, TypeScript, and modern CSS frameworks. I transform complex requirements into elegant, performant solutions that users love.",
    photo: new URL("../assets/picture/sunig.jpg", import.meta.url).href,
    location: "Hyderabad, India",
    email: "neelam.suneetha@example.com",
    phone: "+91 98765 43210",
  },

  education: [
    { 
      level: "B.Tech in Computer Science Engineering", 
      branch: "CSE", 
      institute: "Jawaharlal Nehru Technological University", 
      year: "2018 - 2022",
      grade: "8.5 CGPA",
      description: "Specialized in Web Technologies, Data Structures, and Software Engineering. Final year project on 'Real-time Collaborative Code Editor' using WebSockets and React."
    },
    { 
      level: "Intermediate (12th)", 
      institute: "Sri Chaitanya Junior College", 
      year: "2016 - 2018",
      grade: "94%",
      description: "Focused on Mathematics, Physics, and Chemistry. Secured district rank in JEE Mains."
    },
    { 
      level: "SSC (10th)", 
      institute: "Montessori High School", 
      year: "2015 - 2016",
      grade: "9.8 GPA",
      description: "All-rounder student with excellence in academics and extracurricular activities."
    },
  ],

  skills: {
    frontend: ["React.js", "TypeScript", "JavaScript (ES6+)", "Next.js", "Redux/Zustand", "React Query"],
    styling: ["Tailwind CSS", "SCSS/SASS", "Styled Components", "CSS3", "Responsive Design", "Animations"],
    tools: ["Git/GitHub", "VS Code", "Webpack", "Vite", "npm/yarn", "Postman"],
    concepts: ["RESTful APIs", "State Management", "Performance Optimization", "Accessibility (a11y)", "Testing (Jest)", "Agile/Scrum"]
  },

  projects: [
    {
      title: "E-Commerce Dashboard",
      description: "Built a comprehensive admin dashboard for managing products, orders, and customers with real-time analytics. Implemented advanced filtering, sorting, and data visualization using Recharts.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "React Query", "Recharts"],
      github: "https://github.com/neelamdev/ecommerce-dashboard",
      live: "https://ecommerce-dashboard-demo.netlify.app",
      highlights: ["Real-time updates", "Advanced filtering", "Data visualization", "Responsive design"]
    },
    {
      title: "Task Management App",
      description: "Developed a Trello-like task management application with drag-and-drop functionality, real-time collaboration, and team workspaces. Supports multiple project boards and priority management.",
      technologies: ["React", "Redux", "SCSS", "DnD Kit", "Firebase"],
      github: "https://github.com/neelamdev/task-manager",
      live: "https://task-manager-neelam.vercel.app",
      highlights: ["Drag & drop", "Real-time sync", "Team collaboration", "Priority system"]
    },
    {
      title: "Weather Forecast Application",
      description: "Created an intuitive weather app with 7-day forecasts, location-based detection, and beautiful weather animations. Features hourly breakdown and weather alerts.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "OpenWeather API"],
      github: "https://github.com/neelamdev/weather-app",
      live: "https://weather-neelam.netlify.app",
      highlights: ["Geolocation", "Animated UI", "7-day forecast", "Weather alerts"]
    },
    {
      title: "Personal Portfolio Website",
      description: "Designed and developed a modern, responsive portfolio website showcasing projects and skills with smooth animations and interactive elements.",
      technologies: ["React", "Tailwind CSS", "Framer Motion", "Three.js"],
      github: "https://github.com/neelamdev/portfolio",
      live: "https://neelamdev.com",
      highlights: ["3D elements", "Smooth animations", "Dark mode", "SEO optimized"]
    },
  ],

  softSkills: [
    { name: "Communication", description: "Clear and effective verbal and written communication with team members and stakeholders" },
    { name: "Teamwork", description: "Collaborative approach to problem-solving and knowledge sharing" },
    { name: "Problem Solving", description: "Analytical thinking and creative solutions to complex challenges" },
    { name: "Time Management", description: "Efficiently managing multiple tasks and meeting deadlines" },
    { name: "Adaptability", description: "Quick learner, embracing new technologies and methodologies" },
    { name: "Attention to Detail", description: "Meticulous code quality and pixel-perfect implementations" }
  ],

  experience: [
    {
      role: "Frontend Developer",
      company: "Tech Solutions Pvt Ltd",
      duration: "Jan 2023 - Present",
      description: "Leading frontend development for client projects, implementing responsive designs and optimizing application performance.",
      responsibilities: [
        "Developed and maintained 5+ client-facing web applications",
        "Reduced page load time by 40% through optimization techniques",
        "Mentored 2 junior developers in React best practices",
        "Collaborated with designers to implement pixel-perfect UIs"
      ]
    },
    {
      role: "Junior Frontend Developer",
      company: "StartupXYZ",
      duration: "Jul 2022 - Dec 2022",
      description: "Contributed to building modern web applications using React and TypeScript.",
      responsibilities: [
        "Built reusable component library used across 3 projects",
        "Implemented responsive designs for mobile and desktop",
        "Participated in code reviews and sprint planning",
        "Fixed bugs and improved application performance"
      ]
    }
  ],

  about:
    "I'm a frontend developer who loves transforming ideas into beautiful, functional web experiences. With a strong foundation in React and modern web technologies, I focus on writing clean, maintainable code that scales. When I'm not coding, you'll find me exploring new JavaScript frameworks, contributing to open-source projects, or sharing knowledge through tech blogs. I believe in continuous learning and staying updated with the latest industry trends. My goal is to create digital products that not only meet business objectives but also delight users with intuitive interfaces and smooth interactions.",

  social: {
    github: "https://github.com/neelamdev",
    linkedin: "https://linkedin.com/in/neelamsuneetha",
    twitter: "https://twitter.com/neelamdev",
    email: "neelam.suneetha@example.com"
  },

  // Navigation items
  navigation: ['About', 'Skills', 'Projects', 'Education', 'Contact'],

  // Footer quick links
  footerLinks: ['About', 'Skills', 'Projects', 'Education', 'Contact']
};