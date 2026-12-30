export const PORTFOLIO_DATA = {
  profile: {
    name: 'Kajal Bamane',
    initials: 'KB',
    title: 'Aspiring Data Analyst',
    tagline: 'Turning Data into Meaningful Insights.',
    photoUrl: '/assets/kajal-photo.png',
    photoAlt: 'Kajal Bamane — Aspiring Data Analyst',
    isPlaceholderPhoto: false,
    resumeUrl: '/resume/Kajal_Bamane_Resume.pdf',
    resumeFileName: 'Kajal_Bamane_Resume.pdf',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    badge: 'MCA Graduate',
    headline: 'Bridging Software Foundations with Data-Driven Decision Making',
    paragraphs: [
      'I am an MCA Graduate with a strong passion for transforming raw, complex datasets into clear, actionable insights that support informed decision making.',
      'My technical focus spans Data Analytics, Python, SQL, and Machine Learning—combining structured database querying, exploratory data analysis, interactive visual storytelling, and predictive modeling.',
    ],
    pillars: [
      {
        title: 'Data Analytics & BI',
        description:
          'Cleaning, transforming, and visualizing datasets to uncover trends, KPIs, and business insights.',
        icon: 'BarChart3',
      },
      {
        title: 'Python & SQL',
        description:
          'Writing structured queries and analytical workflows to manipulate, aggregate, and explore data.',
        icon: 'Database',
      },
      {
        title: 'Machine Learning & AI',
        description:
          'Applying predictive modeling and modern Generative AI concepts to solve analytical problems.',
        icon: 'BrainCircuit',
      },
    ],
  },

  skillCategories: [
    { id: 'all', label: 'All Skills' },
    { id: 'analytics', label: 'Data & BI' },
    { id: 'python', label: 'Python Ecosystem' },
    { id: 'ai', label: 'ML & AI' },
  ],

  skills: [
    { name: 'Python', category: 'python', tag: 'Core Language', icon: 'Code2' },
    { name: 'SQL', category: 'analytics', tag: 'Database Querying', icon: 'Database' },
    { name: 'Excel', category: 'analytics', tag: 'Spreadsheets & Pivot', icon: 'FileSpreadsheet' },
    { name: 'Power BI', category: 'analytics', tag: 'Interactive Dashboards', icon: 'BarChart3' },
    { name: 'Pandas', category: 'python', tag: 'Data Manipulation', icon: 'Table2' },
    { name: 'NumPy', category: 'python', tag: 'Numerical Computing', icon: 'Sigma' },
    { name: 'Matplotlib', category: 'python', tag: 'Data Visualization', icon: 'LineChart' },
    { name: 'Seaborn', category: 'python', tag: 'Statistical Plots', icon: 'AreaChart' },
    { name: 'Machine Learning', category: 'ai', tag: 'Predictive Modeling', icon: 'BrainCircuit' },
    { name: 'Generative AI', category: 'ai', tag: 'Modern AI Workflows', icon: 'Sparkles' },
  ],

  projects: [
    {
      id: 'customer-churn-retention',
      title: 'AI-Powered Customer Churn Prediction & Retention Analytics',
      category: 'Machine Learning & GenAI',
      description:
        'Developed an end-to-end AI-powered customer churn prediction application using Machine Learning to identify high-risk customers, analyze churn patterns, and generate actionable customer retention strategies using Google Gemini AI.',
      features: [
        'Customer Churn Risk Prediction',
        'High-Risk and Low-Risk Customer Identification',
        'Interactive Analytics and Visualizations',
        'Gemini AI-powered Customer Analysis',
        'AI-generated Retention Strategies',
        'Batch Customer Prediction and History Management',
      ],
      technologies: [
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'Random Forest',
        'Streamlit',
        'Plotly',
        'Joblib',
        'Google Gemini AI',
      ],
      imageUrl: '/assets/project-churn-placeholder.svg',
      imageAlt: 'AI-Powered Customer Churn Prediction & Retention Analytics preview placeholder',
      isPlaceholderImage: true,
      liveDemoUrl: 'https://customer-churn-insights-kb.streamlit.app/',
      githubUrl:
        'https://github.com/KajalBamane/AI-Powered-Customer-Churn-Prediction-Retention-Analytics',
    },
    {
      id: 'ecommerce-sales',
      title: 'E-commerce Sales Performance Dashboard',
      category: 'Business Intelligence & Visualization',
      description:
        'Interactive sales analytics dashboard built to track revenue trends, product category performance, and regional order patterns—turning raw transaction data into clear business visuals.',
      technologies: ['Power BI', 'SQL', 'Excel', 'Data Visualization'],
      imageUrl: '/assets/sales-dashboard.png',
      imageAlt: 'E-commerce Sales Performance Dashboard screenshot',
      isPlaceholderImage: false,
      githubUrl: 'https://github.com/KajalBamane',
    },
  ],

  experience: [
    {
      id: 'vardhan-software',
      role: 'Software Development Engineer Intern',
      organization: 'Vardhan Software Solutions',
      type: 'Internship',
      focusAreas: ['Software Engineering', 'Problem Solving', 'Application Workflows'],
      summary:
        'Gained hands-on industry exposure to software development workflows, structured problem solving, and collaborative engineering practices.',
    },
    {
      id: 'arrowstack-technologies',
      role: 'Data Analytics Virtual Internship',
      organization: 'Arrowstack Technologies',
      type: 'Virtual Internship',
      focusAreas: ['Data Analytics', 'Exploratory Analysis', 'Insight Reporting'],
      summary:
        'Practiced structured data analysis workflows, dataset exploration, and translating analytical findings into clear stakeholder-ready insights.',
    },
  ],

  certifications: [
    {
      id: 'nptel-java',
      title: 'NPTEL Programming in Java',
      issuer: 'NPTEL',
      domain: 'Programming Foundations',
    },
    {
      id: 'nptel-ai',
      title: 'NPTEL Artificial Intelligence',
      issuer: 'NPTEL',
      domain: 'Artificial Intelligence',
    },
    {
      id: 'deloitte-data-analytics',
      title: 'Deloitte Data Analytics Job Simulation',
      issuer: 'Deloitte',
      domain: 'Data Analytics & Visualization',
    },
  ],

  contact: {
    headline: "Let's Connect",
    subtext:
      'Open to entry-level Data Analyst roles, internships, and analytical collaborations. Feel free to reach out through any of the platforms below.',
    links: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/kajal-bamane-270ba92b2',
        url: 'https://www.linkedin.com/in/kajal-bamane-270ba92b2',
        icon: 'Linkedin',
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/KajalBamane',
        url: 'https://github.com/KajalBamane',
        icon: 'Github',
      },
      {
        id: 'email',
        label: 'Email',
        handle: 'kbamane2003@gmail.com',
        url: 'mailto:kbamane2003@gmail.com',
        icon: 'Mail',
      },
    ],
  },
};
