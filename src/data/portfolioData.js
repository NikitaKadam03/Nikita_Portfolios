export const personalInfo = {
  name: 'Nikita Kadam',
  title: 'Software Engineer',
  experience: '2.5+ Years Experience',
  email: 'nikitakadam9022@gmail.com',
  phone: '+91-9763776098',
  linkedin: 'https://linkedin.com/in/nikita-kadam-024371247',
  location: 'Pune, Maharashtra',
  availability: 'Open to Relocation (Pune, Bengaluru, Mumbai, Hyderabad) · Remote / Hybrid Available',
  typingRoles: [
    'Full Stack Developer',
    'React Developer',
    'Next.js Developer',
    'MERN Stack Developer',
  ],
}

export const aboutSummary = {
  intro:
    'Software Engineer with 2.5+ years of professional experience across FinTech, Agri-Tech, ERP, and Business Management domains.',
  highlights: [
    'Core expertise in MERN stack (MongoDB, Express.js, React.js, Node.js), Next.js, TypeScript, Payment Gateway integration, and enterprise application architecture.',
    'Built Merchant Management Systems, Admin Dashboards, ERP platforms, and business-critical web portals with measurable business outcomes.',
    'Managed complete SDLC from requirement gathering and UI/UX design to RESTful API development, deployment, and hosting configuration.',
    'Delivered 10+ live client applications and 4+ full-stack MERN production platforms.',
    'Additional technical knowledge in C#, ASP.NET Core, Blazor, and DevExpress for enterprise .NET applications.',
  ],
  stats: [
    { label: 'Years Experience', value: '2.5+' },
    { label: 'Live Applications', value: '10+' },
    { label: 'MERN Platforms', value: '4+' },
    { label: 'Production Modules', value: '9+' },
  ],
}

export const skills = {
  Frontend: [
    'React.js',
    'Next.js',
    'JavaScript',
    'TypeScript',
    'Redux Toolkit',
    'HTML',
    'CSS',
    'Tailwind CSS',
  ],
  Backend: ['Node.js', 'Express.js'],
  Database: ['MongoDB'],
  Tools: ['Git', 'GitHub', 'Postman', 'VS Code'],
}

export const experience = [
  {
    id: 1,
    company: 'Skylith Infotech Pvt. Ltd.',
    location: 'Pune, Maharashtra',
    role: 'Software Engineer — Full Stack Developer',
    duration: 'Apr 2026 — Present',
    contributions: [
      'Architected and engineered enterprise-grade FinTech Payment Web Applications using Next.js, React.js, Node.js, Express.js, MongoDB, and Cashfree Payment Gateway APIs.',
      'Engineered 9+ business-critical platform modules: Merchant Management, Transaction Management, Settlement Management, Risk & Fraud Management, Branch Management, Support Ticket Management, Audit Logs, and Administrative Role Management (RBAC).',
      'Designed fully responsive Admin Panels and Merchant Dashboards with consistent cross-browser UX (Chrome, Firefox, Safari, Edge).',
      'Integrated and optimized REST API consumption for real-time data rendering using efficient state management and response caching strategies.',
      'Contributed to Krushi Seva Agri-Tech Application: product management, GST calculation engine, automated invoice generation, order processing, and shipment tracking modules.',
      'Developed merchant-facing web portals for transaction monitoring, settlement tracking, payment link generation, and multi-branch management.',
      'Performed comprehensive API testing and debugging using Swagger and Postman.',
      'Collaborated cross-functionally with product owners, UX designers, and backend engineers in an Agile/sprint environment.',
    ],
  },
  {
    id: 2,
    company: 'Om Software',
    location: 'Ahmednagar, Maharashtra',
    role: 'Junior Software Developer',
    duration: 'Feb 2025 — Mar 2026',
    contributions: [
      'Independently owned the end-to-end SDLC for 10+ live client web applications across education, manufacturing, and IT sectors.',
      'Modernized a legacy Aluminium Extrusion ERP System using C#, ASP.NET Core, and Blazor with RBAC, three-tier navigation, live ticket management, real-time notifications, dark/light theme, and calendar integration.',
      'Developed and deployed responsive, SEO-optimized business websites for 8+ corporate clients using React.js, HTML5, CSS3, Tailwind CSS, and Bootstrap.',
      'Managed domain configuration, DNS routing, and cPanel/Hostinger hosting setup for all client deployments.',
      'Designed XtraReports-based Master Modules and enterprise reporting workflows for .NET applications following MVC architecture.',
      'Maintained direct client communication for requirement gathering and design proposal presentations.',
    ],
  },
  {
    id: 3,
    company: 'Indiway SoftTech',
    location: 'Ahmednagar',
    role: 'Freelance Full Stack Developer',
    duration: 'Nov 2024 — Jan 2025',
    contributions: [
      'Architected and delivered a production-grade Billing Management System from scratch using React.js, Node.js, Express.js, and MySQL.',
      'Built modules for customer management, product catalog, voucher processing, billing workflow automation, and financial reporting.',
      'Designed RESTful APIs to connect frontend and backend components for seamless process automation.',
    ],
  },
  {
    id: 4,
    company: 'Essert Tech Edu.Tech',
    location: 'Pune',
    role: 'React.js Developer Intern',
    duration: 'Apr 2024 — Oct 2024',
    contributions: [
      'Engineered responsive frontend interfaces for three production-grade applications using React.js, Tailwind CSS, and SQL.',
      'Crypto Trading Platform: Real-time price feeds and portfolio tracking UI.',
      'Lawyer Case Management System: Case lifecycle and client management.',
      'Construction Management System: Project and resource tracking.',
      'Enhanced UI/UX consistency and frontend rendering performance across all three applications through component optimization and reusable design patterns.',
    ],
  },
]

export const projects = [
  {
    id: 1,
    name: 'Merchant Payment Web Application',
    domain: 'Production · FinTech',
    description:
      'An enterprise FinTech merchant portal engineered to consolidate the full payment operations lifecycle—transaction processing, settlement reconciliation, and merchant administration—into a single, unified platform.',
    techStack: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Cashfree Payment Gateway'],
    features: [
      'Cashfree Payment Gateway integration for live transaction processing and settlement reconciliation',
      'Real-time transaction monitoring dashboard with filter, search, date-range, and export capabilities',
      'Settlement management with payout tracking, reconciliation status, and downloadable reports',
      'Dynamic payment link generation, management, and merchant distribution interface',
      'Multi-branch business management with branch-level transaction isolation',
      'JWT-secured multi-role access control: merchant, branch manager, platform admin',
    ],
    impact:
      'Consolidated merchant payment operations into a single platform, reducing operational steps and improving self-service capabilities.',
    image: '/merchantwebapplication.png',
    imageAlt: 'Merchant Payment Web Application dashboard preview',
    githubUrl: '#',
    liveUrl: '#',
    gradient: 'from-blue-600/20 to-cyan-600/20',
  },
  {
    id: 2,
    name: 'Merchant Payment Application Admin Panel',
    domain: 'Production · FinTech',
    description:
      'A comprehensive administrative operations console for managing the complete payment platform ecosystem—merchants, settlements, fraud rules, and compliance—from a single dashboard.',
    techStack: ['React.js', 'Next.js', 'Node.js', 'REST APIs'],
    features: [
      'Merchant onboarding, KYC verification, lifecycle management, and status control',
      'Risk & Fraud Management module with configurable detection rules and alert management',
      'System-wide audit trail with granular action logging for compliance and security auditing',
      'Support & Ticket Management system for full merchant issue lifecycle resolution',
      'Settlement and Transaction Management with filtering, export, and reconciliation',
      'Granular RBAC with custom permission sets per administrative role',
    ],
    impact:
      'Enabled operations teams to manage merchant portfolios, monitor fraud risk, reconcile settlements, and resolve support issues from one centralized dashboard.',
    image: '/adminmerchantdashboard.png',
    imageAlt: 'Merchant Payment Application Admin Panel dashboard preview',
    githubUrl: '#',
    liveUrl: '#',
    gradient: 'from-indigo-600/20 to-blue-600/20',
  },
  {
    id: 3,
    name: 'Skypay Admin',
    domain: 'Production · FinTech',
    description:
      'Developed a large-scale FinTech Admin Panel with role-based access, platform management, merchant onboarding, fraud monitoring, reporting, transaction management, audit logs, cashback management, support ticket handling, content management, and system monitoring.',
    techStack: ['Next.js', 'React.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'REST APIs'],
    moduleTags: [
      'Administrative Roles',
      'Audit Log',
      'Authentication',
      'Cashback Rewards',
      'Content Manager',
      'Dashboard',
      'Financial',
      'Merchant Vendor',
      'Offers Campaigns',
      'Merchant Onboarding',
      'Platform',
      'Reports & Analytics',
      'Risk & Fraud',
      'Support & Tickets',
      'System Monitoring',
      'Transactions',
      'User Management',
    ],
    impact:
      'Centralized platform operations across 17+ admin modules, enabling scalable merchant management, fraud prevention, and real-time system oversight.',
    image: '/skypayadmin.png',
    imageAlt: 'Skypay Admin FinTech dashboard preview',
    githubUrl: '#',
    liveUrl: '#',
    gradient: 'from-purple-600/20 to-blue-600/20',
  },
  {
    id: 4,
    name: 'Krushi Seva Agri-Tech Application',
    domain: 'Production · Agri-Tech',
    description:
      'A full-stack agricultural commerce platform enabling farmers and agri-businesses to manage product catalogs, process orders, automate billing, and track shipments from a single web application.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Product catalog management with categorization, pricing, and inventory tracking',
      'Shopping cart with a real-time GST calculation engine',
      'Automated invoice generation with structured billing records',
      'Order processing and fulfillment workflow management',
      'Shipment tracking and delivery status visibility',
    ],
    impact:
      'Automated the complete agricultural commerce workflow—from product browsing through GST invoicing and shipment tracking—replacing manual billing processes.',
    image: '/spandan.png',
    imageAlt: 'Krushi Seva Agri-Tech Application preview',
    githubUrl: '#',
    liveUrl: 'https://www.spandanenterprises.com/',
    gradient: 'from-emerald-600/20 to-teal-600/20',
  },
  {
    id: 5,
    name: 'Billing Management System',
    domain: 'Production · Business Management · Freelance',
    description:
      'A complete SME business billing platform designed, built, and delivered end-to-end as a freelance engagement, covering the full billing lifecycle from customer management through financial reporting.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    features: [
      'Customer relationship management and account administration',
      'Product catalog and inventory management',
      'Voucher and discount processing workflows',
      'Billing workflow automation and invoice generation',
      'Financial reporting and business analytics dashboard',
    ],
    impact:
      'Replaced the client\'s manual invoicing process with an automated billing platform—delivered independently from requirements through live production deployment.',
    githubUrl: '#',
    liveUrl: '#',
    gradient: 'from-violet-600/20 to-purple-600/20',
  },
  {
    id: 6,
    name: 'Aluminium Extrusion ERP System',
    domain: 'Production · Manufacturing ERP',
    description:
      'An Enterprise Resource Planning system for aluminium extrusion manufacturing businesses. Modernized a legacy architecture with enhanced UI/UX, new feature modules, and automated reporting.',
    techStack: ['C#', 'ASP.NET Core', 'Blazor', 'DevExpress', 'XtraReports', 'MySQL'],
    features: [
      'Secure role-based authentication and multi-level authorization',
      'Three-tier navigation architecture with personalization (pinned/favorite pages)',
      'Live ticket generator and real-time notification system',
      'XtraReports-based report generation and scheduled exports',
      'Dark/light theme switching, screen management, and daily calendar integration',
    ],
    impact:
      'Re-engineered ERP UI/UX, reducing user navigation complexity and enabling automated report generation for manufacturing domain users.',
    image: '/ERPExtrusion.png',
    imageAlt: 'Aluminium Extrusion ERP System preview',
    githubUrl: '#',
    liveUrl: 'https://aluminiumextrusionerp.in',
    gradient: 'from-orange-600/20 to-amber-600/20',
  },
]

export const liveWebsites = [
  { name: 'Ahmednagar College Portal', url: 'https://aca.edu.in', domain: 'Education', previewImage: null },
  { name: 'Galco Aluminium', url: 'https://galcoaluminium.com', domain: 'Manufacturing', previewImage: '/galcoaluminium.png' },
  { name: 'Gal Aluminium (3D UI)', url: 'https://galaluminium.in', domain: 'Manufacturing', previewImage: '/galaluminium.png' },
  { name: 'Chandan Glass', url: 'https://chandanglass.com', domain: 'Manufacturing', previewImage: '/chandanglass.png' },
  { name: 'Galimex', url: 'https://galimex.in', domain: 'Industrial Products', previewImage: '/galimex.png' },
  { name: 'Om Software Website', url: 'https://om-softwares.net', domain: 'IT Services', previewImage: '/omsoftware.png' },
  { name: 'Aluminium ERP Product Site', url: 'https://aluminiumextrusionerp.in', domain: 'ERP / SaaS', previewImage: '/ERPExtrusion.png' },
  { name: 'Vardhaman Polyfilms', url: 'https://vardhamanpolyfilms.com', domain: 'Manufacturing', previewImage: '/vardhmanpolyfilms.png' },
  { name: 'CG Aluminium Extrusions', url: 'https://cgaluminiumextrusions.com', domain: 'Manufacturing', previewImage: '/cgaluminium.png' },
  { name: 'Prachi Computers', url: 'https://pcc.net.in', domain: 'IT Services', previewImage: '/prachicomp.png' },
]

export const education = [
  {
    degree: 'M.Sc. Computer Science',
    institution: 'BPHP Society of A. Nagar College, SPPU University',
    duration: '2024 — 2025',
    score: 'CGPA: 8.35/10',
  },
  {
    degree: 'B.Sc. Computer Science',
    institution: 'PVP Senior College, Loni, SPPU University',
    duration: '2020 — 2023',
    score: '79%',
  },
]

export const certifications = [
  'Front-End Development Certification — Apna College (2024)',
  'C Language Certification — AICPE India',
  'Front-End Developer Internship Certificate — Essert Tech, Pune',
]

export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
]
