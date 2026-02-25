// ============================================
// JOB DATASET - 60 Realistic Indian Tech Jobs
// ============================================

const JOBS_DATA = [
  {
    id: "job-001",
    title: "SDE Intern",
    company: "Infosys",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Java", "Python", "Data Structures", "SQL"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "₹25k–₹35k/month Internship",
    applyUrl: "https://careers.infosys.com/jobs/sde-intern-blr-001",
    description: "Join India's leading IT services company as a Software Development Engineer Intern. You will work on real client projects, learn enterprise-grade development practices, and gain exposure to agile methodologies. Mentorship from senior engineers and potential full-time conversion based on performance."
  },
  {
    id: "job-002",
    title: "Graduate Engineer Trainee",
    company: "TCS",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["C++", "Java", "Communication", "Problem Solving"],
    source: "Naukri",
    postedDaysAgo: 1,
    salaryRange: "3–5 LPA",
    applyUrl: "https://www.tcs.com/careers/get-graduate-trainee-hyd",
    description: "TCS is hiring fresh engineering graduates for their prestigious training program. Selected candidates undergo comprehensive technical training before deployment to client projects. Excellent career growth trajectory with opportunities in cloud, AI, and digital transformation projects."
  },
  {
    id: "job-003",
    title: "Junior Backend Developer",
    company: "Wipro",
    location: "Pune",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    source: "Indeed",
    postedDaysAgo: 3,
    salaryRange: "4–6 LPA",
    applyUrl: "https://careers.wipro.com/junior-backend-pune-003",
    description: "Build scalable backend services for global clients at Wipro. You will design and implement RESTful APIs, work with NoSQL databases, and collaborate with cross-functional teams. Ideal for developers with foundational backend knowledge seeking enterprise exposure."
  },
  {
    id: "job-004",
    title: "Frontend Intern",
    company: "Accenture",
    location: "Gurugram",
    mode: "Remote",
    experience: "Fresher",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "₹20k–₹30k/month Internship",
    applyUrl: "https://www.accenture.com/in-en/careers/frontend-intern-gurugram",
    description: "Work remotely with Accenture's digital team on cutting-edge web applications. Learn modern frontend frameworks, accessibility standards, and responsive design principles. Great opportunity to build a portfolio while working on projects for Fortune 500 clients."
  },
  {
    id: "job-005",
    title: "QA Intern",
    company: "Capgemini",
    location: "Chennai",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Manual Testing", "Selenium", "JIRA", "Test Cases"],
    source: "Naukri",
    postedDaysAgo: 5,
    salaryRange: "₹18k–₹25k/month Internship",
    applyUrl: "https://www.capgemini.com/in-en/careers/qa-intern-chennai",
    description: "Start your quality assurance career at Capgemini. Learn both manual and automated testing methodologies, work with industry-standard tools, and ensure software quality for enterprise applications. Comprehensive training program included."
  },
  {
    id: "job-006",
    title: "Data Analyst Intern",
    company: "Cognizant",
    location: "Kolkata",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["SQL", "Python", "Excel", "Data Visualization"],
    source: "Indeed",
    postedDaysAgo: 4,
    salaryRange: "₹22k–₹28k/month Internship",
    applyUrl: "https://careers.cognizant.com/data-analyst-intern-kol",
    description: "Analyze business data and generate actionable insights at Cognizant. Work with SQL databases, create dashboards, and support data-driven decision making. Perfect for statistics and mathematics graduates passionate about data."
  },
  {
    id: "job-007",
    title: "Java Developer (0-1)",
    company: "IBM",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["Java", "Spring Boot", "Microservices", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "6–10 LPA",
    applyUrl: "https://www.ibm.com/careers/in-en/java-developer-blr",
    description: "Join IBM's software development team building enterprise Java applications. Work with Spring Boot, microservices architecture, and cloud-native technologies. Strong focus on code quality, testing, and continuous integration practices."
  },
  {
    id: "job-008",
    title: "Python Developer (Fresher)",
    company: "Oracle",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Python", "Django", "PostgreSQL", "Docker"],
    source: "Naukri",
    postedDaysAgo: 6,
    salaryRange: "5–8 LPA",
    applyUrl: "https://careers.oracle.com/python-fresher-hyd",
    description: "Develop Python-based applications and automation tools at Oracle. Work on database technologies, web frameworks, and cloud infrastructure. Ideal for candidates with strong Python fundamentals and eagerness to learn enterprise systems."
  },
  {
    id: "job-009",
    title: "React Developer (1-3)",
    company: "SAP",
    location: "Pune",
    mode: "Remote",
    experience: "1-3",
    skills: ["React", "Redux", "TypeScript", "Jest"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "10–18 LPA",
    applyUrl: "https://jobs.sap.com/react-developer-pune",
    description: "Build modern web interfaces for SAP's enterprise products. Work with React ecosystem, implement state management solutions, and ensure high test coverage. Remote-friendly culture with flexible working hours."
  },
  {
    id: "job-010",
    title: "SDE Intern",
    company: "Dell",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["C#", ".NET", "Azure", "SQL Server"],
    source: "Indeed",
    postedDaysAgo: 3,
    salaryRange: "₹28k–₹40k/month Internship",
    applyUrl: "https://jobs.dell.com/sde-intern-bengaluru",
    description: "Intern with Dell's engineering team working on cloud-based solutions. Gain hands-on experience with Microsoft stack technologies, agile development, and enterprise software lifecycle. High conversion rate to full-time roles."
  },
  {
    id: "job-011",
    title: "Frontend Developer",
    company: "Amazon",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "0-1",
    skills: ["JavaScript", "React", "CSS", "Webpack"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "8–12 LPA",
    applyUrl: "https://www.amazon.jobs/en/jobs/frontend-hyd-011",
    description: "Create customer-facing interfaces for Amazon's e-commerce platform. Work on high-traffic applications, optimize performance, and implement A/B testing. Fast-paced environment with exceptional learning opportunities."
  },
  {
    id: "job-012",
    title: "Backend Engineer",
    company: "Flipkart",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Java", "Spring", "Kafka", "Redis"],
    source: "Naukri",
    postedDaysAgo: 1,
    salaryRange: "12–20 LPA",
    applyUrl: "https://www.flipkartcareers.com/backend-engineer-blur",
    description: "Build scalable systems powering India's largest e-commerce platform. Work on distributed systems, handle millions of requests, and solve complex engineering challenges. Competitive compensation and stock options."
  },
  {
    id: "job-013",
    title: "Data Engineer Intern",
    company: "Swiggy",
    location: "Bengaluru",
    mode: "Remote",
    experience: "Fresher",
    skills: ["Python", "SQL", "Airflow", "BigQuery"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "₹30k–₹45k/month Internship",
    applyUrl: "https://careers.swiggy.com/data-engineer-intern",
    description: "Join Swiggy's data team building pipelines for food delivery analytics. Work with modern data stack, cloud warehouses, and real-time streaming. Great exposure to high-scale data problems in the on-demand economy."
  },
  {
    id: "job-014",
    title: "Software Engineer",
    company: "Razorpay",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["Node.js", "React", "PostgreSQL", "AWS"],
    source: "Indeed",
    postedDaysAgo: 2,
    salaryRange: "8–14 LPA",
    applyUrl: "https://razorpay.com/jobs/software-engineer-fresher",
    description: "Build fintech solutions powering payments for millions of Indian businesses. Work on secure, scalable systems handling financial transactions. Fast-growing startup environment with significant ownership and impact."
  },
  {
    id: "job-015",
    title: "Android Developer",
    company: "PhonePe",
    location: "Bengaluru",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Kotlin", "Android SDK", "MVVM", "Coroutines"],
    source: "Naukri",
    postedDaysAgo: 3,
    salaryRange: "12–18 LPA",
    applyUrl: "https://www.phonepe.com/careers/android-developer",
    description: "Develop Android apps for India's leading digital payments platform. Work on UPI integration, security features, and performance optimization. Join a team building products used by hundreds of millions."
  },
  {
    id: "job-016",
    title: "QA Engineer",
    company: "Paytm",
    location: "Noida",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["Selenium", "Java", "TestNG", "API Testing"],
    source: "LinkedIn",
    postedDaysAgo: 5,
    salaryRange: "5–9 LPA",
    applyUrl: "https://paytm.com/careers/qa-engineer-noida",
    description: "Ensure quality of Paytm's super app serving millions of users. Write automated test suites, perform API testing, and maintain CI/CD pipelines. Opportunity to work across multiple product verticals."
  },
  {
    id: "job-017",
    title: "Full Stack Developer",
    company: "Zoho",
    location: "Chennai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "JavaScript", "MySQL", "Servlet"],
    source: "Indeed",
    postedDaysAgo: 1,
    salaryRange: "6–10 LPA",
    applyUrl: "https://www.zoho.com/careers/fullstack-developer-chennai",
    description: "Build business software products at one of India's most respected product companies. Work end-to-end on features, from database design to UI implementation. No-meeting culture focused on deep work."
  },
  {
    id: "job-018",
    title: "Frontend Engineer",
    company: "Freshworks",
    location: "Chennai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "Ember.js", "CSS", "Accessibility"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "10–16 LPA",
    applyUrl: "https://www.freshworks.com/company/careers/frontend-chennai",
    description: "Create delightful user experiences for Freshworks' SaaS products. Work on design systems, component libraries, and accessibility standards. Product-focused engineering with emphasis on UX quality."
  },
  {
    id: "job-019",
    title: "Backend Intern",
    company: "Juspay",
    location: "Bengaluru",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Haskell", "PureScript", "Functional Programming", "Nix"],
    source: "Naukri",
    postedDaysAgo: 7,
    salaryRange: "₹35k–₹50k/month Internship",
    applyUrl: "https://www.juspay.in/careers/backend-intern",
    description: "Learn functional programming while building payment infrastructure. Juspay uses Haskell and PureScript for high-assurance systems. Unique opportunity for candidates interested in functional programming paradigms."
  },
  {
    id: "job-020",
    title: "iOS Developer",
    company: "CRED",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Swift", "UIKit", "SwiftUI", "Core Data"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "15–25 LPA",
    applyUrl: "https://cred.club/careers/ios-developer",
    description: "Build premium iOS experiences for CRED's members. Work on fintech features with exceptional design polish. High-growth environment with focus on code quality and user delight."
  },
  {
    id: "job-021",
    title: "DevOps Engineer",
    company: "TechNova Solutions",
    location: "Pune",
    mode: "Remote",
    experience: "0-1",
    skills: ["Docker", "Kubernetes", "AWS", "Terraform"],
    source: "Indeed",
    postedDaysAgo: 3,
    salaryRange: "5–9 LPA",
    applyUrl: "https://technova.com/careers/devops-engineer",
    description: "Manage cloud infrastructure and CI/CD pipelines for growing tech company. Work with containerization, infrastructure as code, and monitoring tools. Remote-first culture with flexible schedules."
  },
  {
    id: "job-022",
    title: "Machine Learning Intern",
    company: "DataMind AI",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "TensorFlow", "Scikit-learn", "Pandas"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "₹25k–₹40k/month Internship",
    applyUrl: "https://datamind.ai/careers/ml-intern",
    description: "Work on cutting-edge ML models for computer vision and NLP applications. Learn from experienced data scientists and contribute to production AI systems. Research-oriented environment with publication opportunities."
  },
  {
    id: "job-023",
    title: "UI/UX Designer",
    company: "PixelCraft Studios",
    location: "Mumbai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "4–7 LPA",
    applyUrl: "https://pixelcraft.in/careers/uiux-designer",
    description: "Design beautiful interfaces for web and mobile applications. Conduct user research, create wireframes, and build interactive prototypes. Collaborative studio environment with diverse client projects."
  },
  {
    id: "job-024",
    title: "Cloud Engineer",
    company: "CloudFirst Technologies",
    location: "Gurugram",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["AWS", "Azure", "Python", "CloudFormation"],
    source: "Indeed",
    postedDaysAgo: 5,
    salaryRange: "8–14 LPA",
    applyUrl: "https://cloudfirst.tech/careers/cloud-engineer",
    description: "Architect and manage cloud solutions for enterprise clients. Design scalable infrastructure, implement security best practices, and optimize cloud costs. Multi-cloud environment with certification support."
  },
  {
    id: "job-025",
    title: "SDET",
    company: "QualityFirst Systems",
    location: "Chennai",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Java", "Selenium", "Cucumber", "CI/CD"],
    source: "Naukri",
    postedDaysAgo: 1,
    salaryRange: "7–12 LPA",
    applyUrl: "https://qualityfirst.io/careers/sdet",
    description: "Build test automation frameworks and ensure software quality. Work on BDD practices, continuous testing, and quality gates. Strong engineering culture with emphasis on test-driven development."
  },
  {
    id: "job-026",
    title: "Technical Writer",
    company: "DocuTech India",
    location: "Remote",
    mode: "Remote",
    experience: "0-1",
    skills: ["Technical Writing", "Markdown", "API Documentation", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 6,
    salaryRange: "4–7 LPA",
    applyUrl: "https://docutech.in/careers/technical-writer",
    description: "Create clear documentation for developer tools and APIs. Work with engineering teams to document features, write tutorials, and maintain knowledge bases. Fully remote position with async communication."
  },
  {
    id: "job-027",
    title: "Product Analyst",
    company: "GrowthPulse",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["SQL", "Excel", "Product Metrics", "A/B Testing"],
    source: "Indeed",
    postedDaysAgo: 3,
    salaryRange: "6–10 LPA",
    applyUrl: "https://growthpulse.io/careers/product-analyst",
    description: "Analyze product data and drive growth initiatives. Define metrics, build dashboards, and provide insights for product decisions. Fast-paced startup environment with direct impact on product strategy."
  },
  {
    id: "job-028",
    title: "Security Engineer",
    company: "SecureNet Labs",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Penetration Testing", "Vulnerability Assessment", "Python", "Burp Suite"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "8–15 LPA",
    applyUrl: "https://securenet.io/careers/security-engineer",
    description: "Protect applications and infrastructure from security threats. Conduct penetration tests, code reviews, and security audits. Work with cutting-edge security tools and methodologies."
  },
  {
    id: "job-029",
    title: "Blockchain Developer",
    company: "ChainLogic",
    location: "Pune",
    mode: "Remote",
    experience: "0-1",
    skills: ["Solidity", "Ethereum", "Web3.js", "Smart Contracts"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "6–12 LPA",
    applyUrl: "https://chainlogic.xyz/careers/blockchain-dev",
    description: "Build decentralized applications and smart contracts. Work on DeFi protocols, NFT platforms, and Web3 infrastructure. Remote-friendly team with global clients and crypto-native culture."
  },
  {
    id: "job-030",
    title: "Site Reliability Engineer",
    company: "UpTime Systems",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Linux", "Prometheus", "Grafana", "Go"],
    source: "Indeed",
    postedDaysAgo: 1,
    salaryRange: "10–18 LPA",
    applyUrl: "https://uptimesys.com/careers/sre",
    description: "Ensure reliability and performance of production systems. Build monitoring solutions, manage incidents, and improve system resilience. Follow SRE best practices from Google-inspired culture."
  },
  {
    id: "job-031",
    title: "Node.js Developer",
    company: "ServerScale",
    location: "Mumbai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Node.js", "Express", "MongoDB", "Redis"],
    source: "Naukri",
    postedDaysAgo: 5,
    salaryRange: "5–9 LPA",
    applyUrl: "https://serverscale.io/careers/nodejs-dev",
    description: "Build high-performance backend services with Node.js. Work on real-time applications, API development, and microservices architecture. Growing company with modern tech stack."
  },
  {
    id: "job-032",
    title: "Data Scientist",
    company: "Insight Analytics",
    location: "Gurugram",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Python", "R", "Machine Learning", "Statistics"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "10–18 LPA",
    applyUrl: "https://insightanalytics.co/careers/data-scientist",
    description: "Solve complex business problems using data science and ML. Build predictive models, perform statistical analysis, and communicate insights to stakeholders. Consultancy environment with diverse projects."
  },
  {
    id: "job-033",
    title: "Mobile App Developer",
    company: "AppVenture",
    location: "Chennai",
    mode: "Remote",
    experience: "0-1",
    skills: ["Flutter", "Dart", "Firebase", "REST APIs"],
    source: "Indeed",
    postedDaysAgo: 4,
    salaryRange: "5–10 LPA",
    applyUrl: "https://appventure.dev/careers/mobile-dev",
    description: "Build cross-platform mobile apps using Flutter framework. Work on consumer-facing applications with beautiful UI/UX. Remote team with focus on work-life balance."
  },
  {
    id: "job-034",
    title: "Database Administrator",
    company: "DataVault Solutions",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Oracle", "PostgreSQL", "Performance Tuning", "Backup & Recovery"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "7–13 LPA",
    applyUrl: "https://datavault.in/careers/dba",
    description: "Manage and optimize enterprise database systems. Ensure data integrity, implement disaster recovery, and tune performance. Critical role supporting business operations."
  },
  {
    id: "job-035",
    title: "Systems Engineer",
    company: "InfraCore Technologies",
    location: "Pune",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Linux", "Shell Scripting", "Networking", "VMware"],
    source: "LinkedIn",
    postedDaysAgo: 6,
    salaryRange: "3–6 LPA",
    applyUrl: "https://infracore.tech/careers/systems-engineer",
    description: "Maintain and troubleshoot enterprise IT infrastructure. Work on server administration, network configuration, and virtualization. Great entry point for infrastructure careers."
  },
  {
    id: "job-036",
    title: "API Developer",
    company: "Connectify",
    location: "Bengaluru",
    mode: "Remote",
    experience: "1-3",
    skills: ["GraphQL", "REST", "Node.js", "API Gateway"],
    source: "Indeed",
    postedDaysAgo: 1,
    salaryRange: "9–15 LPA",
    applyUrl: "https://connectify.io/careers/api-developer",
    description: "Design and build APIs powering integrations across platforms. Work on GraphQL and REST architectures, API security, and developer experience. API-first company with strong engineering culture."
  },
  {
    id: "job-037",
    title: "Web Developer",
    company: "WebWeavers",
    location: "Kolkata",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["HTML", "CSS", "JavaScript", "PHP"],
    source: "Naukri",
    postedDaysAgo: 7,
    salaryRange: "2.5–4.5 LPA",
    applyUrl: "https://webweavers.in/careers/web-developer",
    description: "Build responsive websites and web applications for diverse clients. Work with modern frontend technologies and CMS platforms. Agency environment with variety of projects."
  },
  {
    id: "job-038",
    title: "AI/ML Engineer",
    company: "NeuralForge",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Python", "PyTorch", "NLP", "Computer Vision"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "12–22 LPA",
    applyUrl: "https://neuralforge.ai/careers/ml-engineer",
    description: "Develop production ML systems for enterprise clients. Work on deep learning, NLP, and computer vision applications. Research-driven company with focus on innovation."
  },
  {
    id: "job-039",
    title: "Salesforce Developer",
    company: "CloudCrafters",
    location: "Hyderabad",
    mode: "Remote",
    experience: "0-1",
    skills: ["Apex", "Visualforce", "Lightning", "SOQL"],
    source: "Indeed",
    postedDaysAgo: 3,
    salaryRange: "5–10 LPA",
    applyUrl: "https://cloudcrafters.co/careers/salesforce-dev",
    description: "Customize and extend Salesforce platforms for clients. Build Apex triggers, Lightning components, and integrations. High demand skill with excellent career prospects."
  },
  {
    id: "job-040",
    title: "Embedded Systems Engineer",
    company: "IoT Innovations",
    location: "Chennai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["C", "C++", "Microcontrollers", "RTOS"],
    source: "Naukri",
    postedDaysAgo: 5,
    salaryRange: "4–8 LPA",
    applyUrl: "https://iotinnovations.in/careers/embedded-engineer",
    description: "Develop firmware for IoT devices and embedded systems. Work on hardware-software integration, sensor interfaces, and low-power optimization. Hands-on role with physical products."
  },
  {
    id: "job-041",
    title: "PHP Developer",
    company: "CodeCraft Agency",
    location: "Ahmedabad",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["PHP", "Laravel", "MySQL", "jQuery"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "3–6 LPA",
    applyUrl: "https://codecraft.in/careers/php-developer",
    description: "Build web applications using PHP and Laravel framework. Work on e-commerce sites, CMS solutions, and custom business applications. Growing agency with international clients."
  },
  {
    id: "job-042",
    title: "React Native Developer",
    company: "MobileFirst Apps",
    location: "Pune",
    mode: "Remote",
    experience: "1-3",
    skills: ["React Native", "JavaScript", "iOS", "Android"],
    source: "Indeed",
    postedDaysAgo: 2,
    salaryRange: "8–14 LPA",
    applyUrl: "https://mobilefirst.io/careers/react-native",
    description: "Build native mobile apps using React Native. Work on cross-platform solutions with native module integration. Remote team building apps for startups and enterprises."
  },
  {
    id: "job-043",
    title: "Business Analyst",
    company: "StratEdge Consulting",
    location: "Mumbai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Requirements Gathering", "SQL", "Documentation", "Agile"],
    source: "Naukri",
    postedDaysAgo: 6,
    salaryRange: "5–9 LPA",
    applyUrl: "https://stratedge.com/careers/business-analyst",
    description: "Bridge business needs and technical solutions. Gather requirements, create documentation, and support project delivery. Consulting environment with exposure to multiple industries."
  },
  {
    id: "job-044",
    title: "Network Engineer",
    company: "NetCore Solutions",
    location: "Delhi",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Cisco", "Routing", "Switching", "Network Security"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "6–11 LPA",
    applyUrl: "https://netcore.in/careers/network-engineer",
    description: "Design and maintain enterprise network infrastructure. Configure routers, switches, and firewalls. Ensure network security and optimal performance."
  },
  {
    id: "job-045",
    title: "Go Developer",
    company: "SpeedStack Systems",
    location: "Bengaluru",
    mode: "Remote",
    experience: "1-3",
    skills: ["Go", "Gin", "gRPC", "Microservices"],
    source: "Indeed",
    postedDaysAgo: 1,
    salaryRange: "12–20 LPA",
    applyUrl: "https://speedstack.dev/careers/go-developer",
    description: "Build high-performance backend services with Go. Work on distributed systems, microservices, and cloud-native applications. Modern tech stack with focus on performance."
  },
  {
    id: "job-046",
    title: "UI Developer",
    company: "DesignTech",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "0-1",
    skills: ["HTML5", "CSS3", "Sass", "JavaScript"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "4–7 LPA",
    applyUrl: "https://designtech.co/careers/ui-developer",
    description: "Transform designs into pixel-perfect web interfaces. Work with modern CSS, animations, and responsive design. Collaborative team focused on design excellence."
  },
  {
    id: "job-047",
    title: "Data Engineer",
    company: "PipelinePro",
    location: "Chennai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Python", "Spark", "Kafka", "Snowflake"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "9–16 LPA",
    applyUrl: "https://pipelinepro.io/careers/data-engineer",
    description: "Build data pipelines and warehouses for analytics. Work with big data technologies, ETL processes, and cloud data platforms. Data-driven company with modern stack."
  },
  {
    id: "job-048",
    title: "Angular Developer",
    company: "FrontEdge",
    location: "Pune",
    mode: "Remote",
    experience: "1-3",
    skills: ["Angular", "TypeScript", "RxJS", "NgRx"],
    source: "Indeed",
    postedDaysAgo: 5,
    salaryRange: "8–14 LPA",
    applyUrl: "https://frontedge.tech/careers/angular-dev",
    description: "Develop enterprise web applications with Angular. Work on complex SPAs, state management, and performance optimization. Remote-friendly with strong engineering practices."
  },
  {
    id: "job-049",
    title: "Support Engineer",
    company: "HelpDesk Pro",
    location: "Jaipur",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Linux", "SQL", "Troubleshooting", "Customer Support"],
    source: "Naukri",
    postedDaysAgo: 7,
    salaryRange: "2.5–4.5 LPA",
    applyUrl: "https://helpdeskpro.in/careers/support-engineer",
    description: "Provide technical support for enterprise software products. Troubleshoot issues, document solutions, and ensure customer satisfaction. Great entry point into tech careers."
  },
  {
    id: "job-050",
    title: "Ruby on Rails Developer",
    company: "RailsFactory",
    location: "Chennai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Ruby", "Rails", "PostgreSQL", "Sidekiq"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "8–15 LPA",
    applyUrl: "https://railsfactory.com/careers/rails-dev",
    description: "Build web applications with Ruby on Rails. Work on SaaS products, API development, and background job processing. Established product company with Rails expertise."
  },
  {
    id: "job-051",
    title: "Cybersecurity Analyst",
    company: "ShieldSec",
    location: "Bengaluru",
    mode: "Onsite",
    experience: "0-1",
    skills: ["SIEM", "Threat Analysis", "Incident Response", "Python"],
    source: "Indeed",
    postedDaysAgo: 1,
    salaryRange: "5–10 LPA",
    applyUrl: "https://shieldsec.io/careers/security-analyst",
    description: "Monitor and respond to security threats and incidents. Analyze logs, investigate alerts, and implement security controls. Growing cybersecurity firm with training programs."
  },
  {
    id: "job-052",
    title: "Vue.js Developer",
    company: "VueVenture",
    location: "Remote",
    mode: "Remote",
    experience: "0-1",
    skills: ["Vue.js", "Nuxt", "JavaScript", "Tailwind"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "5–9 LPA",
    applyUrl: "https://vueventure.dev/careers/vue-dev",
    description: "Build modern web apps with Vue.js and Nuxt. Work on SPAs, SSR applications, and component libraries. Fully distributed team with async workflow."
  },
  {
    id: "job-053",
    title: "ETL Developer",
    company: "DataSync Solutions",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Informatica", "SQL", "Data Warehousing", "SSIS"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "7–12 LPA",
    applyUrl: "https://datasync.in/careers/etl-developer",
    description: "Design and implement ETL processes for data integration. Work with enterprise ETL tools, data quality, and warehouse optimization. Consulting environment with diverse clients."
  },
  {
    id: "job-054",
    title: "Scrum Master",
    company: "AgileWorks",
    location: "Pune",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Scrum", "Agile", "JIRA", "Facilitation"],
    source: "Indeed",
    postedDaysAgo: 5,
    salaryRange: "8–14 LPA",
    applyUrl: "https://agileworks.co/careers/scrum-master",
    description: "Facilitate agile ceremonies and coach development teams. Remove impediments, track progress, and foster continuous improvement. Certified Scrum Masters preferred."
  },
  {
    id: "job-055",
    title: "Power BI Developer",
    company: "VisualData Corp",
    location: "Chennai",
    mode: "Remote",
    experience: "0-1",
    skills: ["Power BI", "DAX", "SQL", "Data Modeling"],
    source: "Naukri",
    postedDaysAgo: 3,
    salaryRange: "5–9 LPA",
    applyUrl: "https://visualdata.co/careers/powerbi-dev",
    description: "Create interactive dashboards and reports with Power BI. Transform data into insights, build data models, and optimize DAX queries. Remote role with flexible hours."
  },
  {
    id: "job-056",
    title: "Solutions Architect",
    company: "ArchiTech Systems",
    location: "Mumbai",
    mode: "Hybrid",
    experience: "3-5",
    skills: ["System Design", "Cloud Architecture", "Microservices", "AWS"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "18–30 LPA",
    applyUrl: "https://architech.io/careers/solutions-architect",
    description: "Design scalable technical solutions for enterprise clients. Lead architecture decisions, evaluate technologies, and guide development teams. Senior role with significant impact."
  },
  {
    id: "job-057",
    title: "Test Automation Engineer",
    company: "AutoTest Labs",
    location: "Gurugram",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Selenium", "Python", "Robot Framework", "CI/CD"],
    source: "Indeed",
    postedDaysAgo: 6,
    salaryRange: "5–9 LPA",
    applyUrl: "https://autotest.io/careers/automation-engineer",
    description: "Build and maintain automated test suites. Work on web and API testing, integrate with CI/CD pipelines, and ensure release quality. Modern testing practices with code-first approach."
  },
  {
    id: "job-058",
    title: "Magento Developer",
    company: "EcomExperts",
    location: "Ahmedabad",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Magento", "PHP", "MySQL", "JavaScript"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "6–11 LPA",
    applyUrl: "https://ecomexperts.in/careers/magento-dev",
    description: "Develop and customize e-commerce solutions on Magento platform. Build themes, extensions, and integrations for online stores. E-commerce focused agency with diverse clients."
  },
  {
    id: "job-059",
    title: "IT Support Specialist",
    company: "TechCare Services",
    location: "Kochi",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Windows", "Active Directory", "Office 365", "Hardware"],
    source: "LinkedIn",
    postedDaysAgo: 8,
    salaryRange: "2–4 LPA",
    applyUrl: "https://techcare.in/careers/it-support",
    description: "Provide IT support for hardware, software, and network issues. Manage user accounts, troubleshoot problems, and maintain IT assets. Entry-level role with training provided."
  },
  {
    id: "job-060",
    title: "Principal Engineer",
    company: "ScaleUp Technologies",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "3-5",
    skills: ["System Architecture", "Java", "Distributed Systems", "Leadership"],
    source: "Indeed",
    postedDaysAgo: 0,
    salaryRange: "25–40 LPA",
    applyUrl: "https://scaleup.tech/careers/principal-engineer",
    description: "Lead technical initiatives and mentor engineering teams. Define architecture, establish best practices, and drive technical excellence. Senior leadership role at fast-growing startup."
  }
];

// ============================================
// LOCAL STORAGE UTILITIES
// ============================================

const STORAGE_KEY = "jobTracker_savedJobs";
const PREFERENCES_KEY = "jobTrackerPreferences";
const DIGEST_KEY_PREFIX = "jobTrackerDigest_";
const STATUS_KEY = "jobTrackerStatus";
const STATUS_HISTORY_KEY = "jobTrackerStatusHistory";
const TEST_STATUS_KEY = "jobTrackerTestStatus";

function getSavedJobs() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveJob(jobId) {
  const saved = getSavedJobs();
  if (!saved.includes(jobId)) {
    saved.push(jobId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }
}

function unsaveJob(jobId) {
  const saved = getSavedJobs();
  const index = saved.indexOf(jobId);
  if (index > -1) {
    saved.splice(index, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }
}

function isJobSaved(jobId) {
  return getSavedJobs().includes(jobId);
}

// ============================================
// STATUS UTILITIES
// ============================================

function getJobStatuses() {
  const statuses = localStorage.getItem(STATUS_KEY);
  return statuses ? JSON.parse(statuses) : {};
}

function getJobStatus(jobId) {
  const statuses = getJobStatuses();
  return statuses[jobId] || "Not Applied";
}

function setJobStatus(jobId, status) {
  const statuses = getJobStatuses();
  const oldStatus = statuses[jobId];
  statuses[jobId] = status;
  localStorage.setItem(STATUS_KEY, JSON.stringify(statuses));
  
  // Record status change in history
  if (oldStatus !== status) {
    recordStatusChange(jobId, status);
  }
}

function recordStatusChange(jobId, status) {
  const history = getStatusHistory();
  const job = JOBS_DATA.find(j => j.id === jobId);
  if (!job) return;
  
  history.unshift({
    jobId: jobId,
    title: job.title,
    company: job.company,
    status: status,
    date: new Date().toISOString()
  });
  
  // Keep only last 20 updates
  if (history.length > 20) {
    history.pop();
  }
  
  localStorage.setItem(STATUS_HISTORY_KEY, JSON.stringify(history));
}

function getStatusHistory() {
  const history = localStorage.getItem(STATUS_HISTORY_KEY);
  return history ? JSON.parse(history) : [];
}

function getStatusColor(status) {
  switch (status) {
    case "Applied": return "blue";
    case "Rejected": return "red";
    case "Selected": return "green";
    default: return "neutral";
  }
}

// ============================================
// TEST CHECKLIST UTILITIES
// ============================================

const TEST_ITEMS = [
  {
    id: "test-01",
    label: "Preferences persist after refresh",
    tooltip: "Set preferences on /settings, refresh the page, and verify they are still there."
  },
  {
    id: "test-02",
    label: "Match score calculates correctly",
    tooltip: "Check that job cards show match scores based on your preferences. Higher scores indicate better matches."
  },
  {
    id: "test-03",
    label: "Show only matches toggle works",
    tooltip: "Enable the toggle on /dashboard and verify only jobs above your threshold are shown."
  },
  {
    id: "test-04",
    label: "Save job persists after refresh",
    tooltip: "Save a job on /dashboard, refresh, and check it appears in /saved."
  },
  {
    id: "test-05",
    label: "Apply opens in new tab",
    tooltip: "Click Apply on any job card and verify it opens in a new browser tab."
  },
  {
    id: "test-06",
    label: "Status update persists after refresh",
    tooltip: "Change a job's status, refresh the page, and verify the status is still set."
  },
  {
    id: "test-07",
    label: "Status filter works correctly",
    tooltip: "Use the status filter dropdown to show only jobs with a specific status."
  },
  {
    id: "test-08",
    label: "Digest generates top 10 by score",
    tooltip: "Go to /digest, generate a digest, and verify it contains the top 10 highest scoring jobs."
  },
  {
    id: "test-09",
    label: "Digest persists for the day",
    tooltip: "Generate a digest, refresh the page, and verify the same digest is shown without regenerating."
  },
  {
    id: "test-10",
    label: "No console errors on main pages",
    tooltip: "Open browser DevTools (F12), navigate through all pages, and verify no errors appear in the console."
  }
];

function getTestStatus() {
  const status = localStorage.getItem(TEST_STATUS_KEY);
  return status ? JSON.parse(status) : {};
}

function isTestChecked(testId) {
  const status = getTestStatus();
  return status[testId] === true;
}

function setTestChecked(testId, checked) {
  const status = getTestStatus();
  status[testId] = checked;
  localStorage.setItem(TEST_STATUS_KEY, JSON.stringify(status));
}

function getCheckedCount() {
  const status = getTestStatus();
  return Object.values(status).filter(v => v === true).length;
}

function areAllTestsPassed() {
  return getCheckedCount() === TEST_ITEMS.length;
}

function resetTestStatus() {
  localStorage.removeItem(TEST_STATUS_KEY);
}

// ============================================
// PREFERENCES UTILITIES
// ============================================

function getPreferences() {
  const prefs = localStorage.getItem(PREFERENCES_KEY);
  return prefs ? JSON.parse(prefs) : null;
}

function savePreferences(preferences) {
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
}

function hasPreferences() {
  return getPreferences() !== null;
}

function getDefaultPreferences() {
  return {
    roleKeywords: "",
    preferredLocations: [],
    preferredMode: [],
    experienceLevel: "",
    skills: "",
    minMatchScore: 40
  };
}

// ============================================
// DIGEST UTILITIES
// ============================================

function getTodayDateString() {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

function getDigestKey(date) {
  return `${DIGEST_KEY_PREFIX}${date}`;
}

function getTodayDigest() {
  const today = getTodayDateString();
  const digestKey = getDigestKey(today);
  const digest = localStorage.getItem(digestKey);
  return digest ? JSON.parse(digest) : null;
}

function saveDigest(jobs) {
  const today = getTodayDateString();
  const digestKey = getDigestKey(today);
  const digest = {
    date: today,
    jobs: jobs.map(job => ({
      id: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
      experience: job.experience,
      matchScore: calculateMatchScore(job),
      applyUrl: job.applyUrl
    }))
  };
  localStorage.setItem(digestKey, JSON.stringify(digest));
  return digest;
}

function generateDigest() {
  // Get all jobs sorted by matchScore desc, then postedDaysAgo asc
  const sortedJobs = [...JOBS_DATA].sort((a, b) => {
    const scoreA = calculateMatchScore(a);
    const scoreB = calculateMatchScore(b);
    if (scoreB !== scoreA) {
      return scoreB - scoreA; // Higher score first
    }
    return a.postedDaysAgo - b.postedDaysAgo; // More recent first
  });
  
  // Take top 10
  const topJobs = sortedJobs.slice(0, 10);
  return saveDigest(topJobs);
}

function formatDigestForEmail(digest) {
  const date = new Date(digest.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  let content = `Top 10 Jobs For You — 9AM Digest\n`;
  content += `${date}\n`;
  content += `="".repeat(50)\n\n`;
  
  digest.jobs.forEach((job, index) => {
    content += `${index + 1}. ${job.title}\n`;
    content += `   Company: ${job.company}\n`;
    content += `   Location: ${job.location}\n`;
    content += `   Experience: ${job.experience}\n`;
    content += `   Match Score: ${job.matchScore}%\n`;
    content += `   Apply: ${job.applyUrl}\n\n`;
  });
  
  content += `—\n`;
  content += `This digest was generated based on your preferences.\n`;
  
  return content;
}

function copyDigestToClipboard(digest) {
  const text = formatDigestForEmail(digest);
  return navigator.clipboard.writeText(text);
}

function createEmailDraft(digest) {
  const subject = encodeURIComponent("My 9AM Job Digest");
  const body = encodeURIComponent(formatDigestForEmail(digest));
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
}

// ============================================
// FILTER STATE
// ============================================

let currentFilters = {
  keyword: "",
  location: "",
  mode: "",
  experience: "",
  source: "",
  sort: "latest",
  showOnlyMatches: false,
  status: ""
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

function getUniqueValues(field) {
  const values = JOBS_DATA.map(job => job[field]);
  return [...new Set(values)].sort();
}

function formatPostedTime(days) {
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

// ============================================
// MATCH SCORE ENGINE
// ============================================

function calculateMatchScore(job) {
  const prefs = getPreferences();
  if (!prefs) return 0;

  let score = 0;
  const roleKeywords = prefs.roleKeywords ? prefs.roleKeywords.split(',').map(k => k.trim().toLowerCase()).filter(k => k) : [];
  const userSkills = prefs.skills ? prefs.skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s) : [];

  // +25 if any roleKeyword appears in job.title (case-insensitive)
  if (roleKeywords.length > 0) {
    const titleLower = job.title.toLowerCase();
    if (roleKeywords.some(kw => titleLower.includes(kw))) {
      score += 25;
    }
  }

  // +15 if any roleKeyword appears in job.description
  if (roleKeywords.length > 0) {
    const descLower = job.description.toLowerCase();
    if (roleKeywords.some(kw => descLower.includes(kw))) {
      score += 15;
    }
  }

  // +15 if job.location matches preferredLocations
  if (prefs.preferredLocations && prefs.preferredLocations.length > 0) {
    if (prefs.preferredLocations.includes(job.location)) {
      score += 15;
    }
  }

  // +10 if job.mode matches preferredMode
  if (prefs.preferredMode && prefs.preferredMode.length > 0) {
    if (prefs.preferredMode.includes(job.mode)) {
      score += 10;
    }
  }

  // +10 if job.experience matches experienceLevel
  if (prefs.experienceLevel && job.experience === prefs.experienceLevel) {
    score += 10;
  }

  // +15 if overlap between job.skills and user.skills (any match)
  if (userSkills.length > 0) {
    const jobSkillsLower = job.skills.map(s => s.toLowerCase());
    if (userSkills.some(skill => jobSkillsLower.includes(skill))) {
      score += 15;
    }
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  // +5 if source is LinkedIn
  if (job.source === "LinkedIn") {
    score += 5;
  }

  // Cap score at 100
  return Math.min(score, 100);
}

function getMatchScoreColor(score) {
  if (score >= 80) return "green";
  if (score >= 60) return "amber";
  if (score >= 40) return "neutral";
  return "grey";
}

function filterJobs() {
  const prefs = getPreferences();
  let filtered = JOBS_DATA.filter(job => {
    // Keyword search filter
    if (currentFilters.keyword) {
      const keyword = currentFilters.keyword.toLowerCase();
      const matchesTitle = job.title.toLowerCase().includes(keyword);
      const matchesCompany = job.company.toLowerCase().includes(keyword);
      const matchesSkills = job.skills.some(s => s.toLowerCase().includes(keyword));
      if (!matchesTitle && !matchesCompany && !matchesSkills) return false;
    }
    // Location filter
    if (currentFilters.location && job.location !== currentFilters.location) return false;
    // Mode filter
    if (currentFilters.mode && job.mode !== currentFilters.mode) return false;
    // Experience filter
    if (currentFilters.experience && job.experience !== currentFilters.experience) return false;
    // Source filter
    if (currentFilters.source && job.source !== currentFilters.source) return false;
    // Status filter
    if (currentFilters.status) {
      const jobStatus = getJobStatus(job.id);
      if (jobStatus !== currentFilters.status) return false;
    }
    // Show only matches filter
    if (currentFilters.showOnlyMatches && prefs) {
      const score = calculateMatchScore(job);
      if (score < prefs.minMatchScore) return false;
    }
    return true;
  });

  // Sorting
  if (currentFilters.sort === "latest") {
    filtered.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
  } else if (currentFilters.sort === "match-score") {
    filtered.sort((a, b) => calculateMatchScore(b) - calculateMatchScore(a));
  } else if (currentFilters.sort === "salary-high") {
    filtered.sort((a, b) => {
      const getMaxSalary = (salary) => {
        const match = salary.match(/(\d+)/g);
        return match ? parseInt(match[match.length - 1]) : 0;
      };
      return getMaxSalary(b.salaryRange) - getMaxSalary(a.salaryRange);
    });
  } else if (currentFilters.sort === "salary-low") {
    filtered.sort((a, b) => {
      const getMinSalary = (salary) => {
        const match = salary.match(/(\d+)/g);
        return match ? parseInt(match[0]) : 0;
      };
      return getMinSalary(a.salaryRange) - getMinSalary(b.salaryRange);
    });
  }

  return filtered;
}

// ============================================
// RENDER FUNCTIONS
// ============================================

function createJobCard(job) {
  const saved = isJobSaved(job.id);
  const matchScore = calculateMatchScore(job);
  const scoreColor = getMatchScoreColor(matchScore);
  const showScore = hasPreferences();
  const status = getJobStatus(job.id);
  const statusColor = getStatusColor(status);
  
  return `
    <div class="job-card" data-job-id="${job.id}">
      <div class="job-card__header">
        <h3 class="job-card__title">${job.title}</h3>
        <span class="job-card__company">${job.company}</span>
      </div>
      <div class="job-card__meta">
        <span class="job-card__location">${job.location}</span>
        <span class="job-card__separator">•</span>
        <span class="job-card__mode">${job.mode}</span>
      </div>
      <div class="job-card__details">
        <span class="job-card__experience">${job.experience}</span>
        <span class="job-card__salary">${job.salaryRange}</span>
      </div>
      <div class="job-card__footer">
        <span class="job-card__source badge badge--${job.source.toLowerCase()}">${job.source}</span>
        <span class="job-card__posted">${formatPostedTime(job.postedDaysAgo)}</span>
      </div>
      ${showScore ? `<div class="job-card__score"><span class="match-badge match-badge--${scoreColor}">${matchScore}% match</span></div>` : ''}
      <div class="job-card__status">
        <span class="status-badge status-badge--${statusColor}">${status}</span>
        <select class="status-select" data-action="status" data-job-id="${job.id}">
          <option value="Not Applied" ${status === 'Not Applied' ? 'selected' : ''}>Not Applied</option>
          <option value="Applied" ${status === 'Applied' ? 'selected' : ''}>Applied</option>
          <option value="Rejected" ${status === 'Rejected' ? 'selected' : ''}>Rejected</option>
          <option value="Selected" ${status === 'Selected' ? 'selected' : ''}>Selected</option>
        </select>
      </div>
      <div class="job-card__actions">
        <button class="btn btn--secondary btn--sm" data-action="view" data-job-id="${job.id}">View</button>
        <button class="btn ${saved ? 'btn--primary' : 'btn--ghost'} btn--sm" data-action="save" data-job-id="${job.id}">
          ${saved ? 'Saved' : 'Save'}
        </button>
        <button class="btn btn--primary btn--sm" data-action="apply" data-url="${job.applyUrl}">Apply</button>
      </div>
    </div>
  `;
}

function createFilterBar() {
  const locations = getUniqueValues("location");
  const modes = getUniqueValues("mode");
  const experiences = getUniqueValues("experience");
  const sources = getUniqueValues("source");
  const prefs = getPreferences();
  const minScore = prefs ? prefs.minMatchScore : 40;

  return `
    <div class="filter-bar">
      <div class="filter-bar__row">
        <div class="filter-bar__search">
          <input type="text" class="field__input" id="filterKeyword" placeholder="Search jobs, companies, skills..." value="${currentFilters.keyword}">
        </div>
        <div class="filter-bar__dropdowns">
          <select class="field__input" id="filterLocation">
            <option value="">All Locations</option>
            ${locations.map(loc => `<option value="${loc}" ${currentFilters.location === loc ? 'selected' : ''}>${loc}</option>`).join('')}
          </select>
          <select class="field__input" id="filterMode">
            <option value="">All Modes</option>
            ${modes.map(mode => `<option value="${mode}" ${currentFilters.mode === mode ? 'selected' : ''}>${mode}</option>`).join('')}
          </select>
          <select class="field__input" id="filterExperience">
            <option value="">All Experience</option>
            ${experiences.map(exp => `<option value="${exp}" ${currentFilters.experience === exp ? 'selected' : ''}>${exp}</option>`).join('')}
          </select>
          <select class="field__input" id="filterSource">
            <option value="">All Sources</option>
            ${sources.map(src => `<option value="${src}" ${currentFilters.source === src ? 'selected' : ''}>${src}</option>`).join('')}
          </select>
          <select class="field__input" id="filterStatus">
            <option value="">All Status</option>
            <option value="Not Applied" ${currentFilters.status === 'Not Applied' ? 'selected' : ''}>Not Applied</option>
            <option value="Applied" ${currentFilters.status === 'Applied' ? 'selected' : ''}>Applied</option>
            <option value="Rejected" ${currentFilters.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
            <option value="Selected" ${currentFilters.status === 'Selected' ? 'selected' : ''}>Selected</option>
          </select>
          <select class="field__input" id="filterSort">
            <option value="latest" ${currentFilters.sort === 'latest' ? 'selected' : ''}>Latest First</option>
            <option value="match-score" ${currentFilters.sort === 'match-score' ? 'selected' : ''}>Match Score</option>
            <option value="salary-high" ${currentFilters.sort === 'salary-high' ? 'selected' : ''}>Salary: High to Low</option>
            <option value="salary-low" ${currentFilters.sort === 'salary-low' ? 'selected' : ''}>Salary: Low to High</option>
          </select>
        </div>
      </div>
      ${hasPreferences() ? `
      <div class="filter-bar__toggle">
        <label class="toggle-label">
          <input type="checkbox" id="showOnlyMatches" ${currentFilters.showOnlyMatches ? 'checked' : ''}>
          <span class="toggle-text">Show only jobs above my threshold (${minScore}%)</span>
        </label>
      </div>
      ` : ''}
    </div>
  `;
}

function createEmptyState(message = "No jobs match your search.", subtext = "Try adjusting your filters or search criteria.") {
  return `
    <div class="empty-state">
      <div class="empty-state__icon">📭</div>
      <h3 class="empty-state__title">${message}</h3>
      <p class="empty-state__text">${subtext}</p>
    </div>
  `;
}

function createJobModal(job) {
  return `
    <div class="modal-overlay" id="jobModal">
      <div class="modal">
        <div class="modal__header">
          <h2 class="modal__title">${job.title}</h2>
          <button class="modal__close" data-action="closeModal">&times;</button>
        </div>
        <div class="modal__body">
          <div class="modal__company">${job.company}</div>
          <div class="modal__meta">
            <span>${job.location}</span>
            <span>•</span>
            <span>${job.mode}</span>
            <span>•</span>
            <span>${job.experience}</span>
          </div>
          <div class="modal__section">
            <h4>Description</h4>
            <p>${job.description}</p>
          </div>
          <div class="modal__section">
            <h4>Skills Required</h4>
            <div class="skills-list">
              ${job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
          </div>
          <div class="modal__section">
            <h4>Salary</h4>
            <p>${job.salaryRange}</p>
          </div>
          <div class="modal__section">
            <h4>Source</h4>
            <span class="badge badge--${job.source.toLowerCase()}">${job.source}</span>
            <span class="modal__posted">Posted ${formatPostedTime(job.postedDaysAgo)}</span>
          </div>
        </div>
        <div class="modal__footer">
          <button class="btn btn--secondary" data-action="closeModal">Close</button>
          <button class="btn btn--primary" data-action="apply" data-url="${job.applyUrl}">Apply Now</button>
        </div>
      </div>
    </div>
  `;
}

// ============================================
// EVENT HANDLERS
// ============================================

function handleFilterChange() {
  currentFilters.keyword = document.getElementById("filterKeyword")?.value || "";
  currentFilters.location = document.getElementById("filterLocation")?.value || "";
  currentFilters.mode = document.getElementById("filterMode")?.value || "";
  currentFilters.experience = document.getElementById("filterExperience")?.value || "";
  currentFilters.source = document.getElementById("filterSource")?.value || "";
  currentFilters.status = document.getElementById("filterStatus")?.value || "";
  currentFilters.sort = document.getElementById("filterSort")?.value || "latest";
  currentFilters.showOnlyMatches = document.getElementById("showOnlyMatches")?.checked || false;
  
  const path = window.location.pathname;
  if (path === "/dashboard" || path === "/") {
    renderDashboard();
  }
}

function handleJobAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.getAttribute("data-action");
  const jobId = button.getAttribute("data-job-id");
  const url = button.getAttribute("data-url");

  if (action === "view" && jobId) {
    const job = JOBS_DATA.find(j => j.id === jobId);
    if (job) {
      showJobModal(job);
    }
  } else if (action === "save" && jobId) {
    if (isJobSaved(jobId)) {
      unsaveJob(jobId);
      button.textContent = "Save";
      button.classList.remove("btn--primary");
      button.classList.add("btn--ghost");
    } else {
      saveJob(jobId);
      button.textContent = "Saved";
      button.classList.remove("btn--ghost");
      button.classList.add("btn--primary");
    }
  } else if (action === "apply" && url) {
    window.open(url, "_blank");
  } else if (action === "closeModal") {
    closeModal();
  }
}

function showJobModal(job) {
  const existingModal = document.getElementById("jobModal");
  if (existingModal) {
    existingModal.remove();
  }
  
  const modalHtml = createJobModal(job);
  document.body.insertAdjacentHTML("beforeend", modalHtml);
  
  document.getElementById("jobModal").addEventListener("click", (e) => {
    if (e.target.id === "jobModal") {
      closeModal();
    }
  });
}

function closeModal() {
  const modal = document.getElementById("jobModal");
  if (modal) {
    modal.remove();
  }
}

// ============================================
// ROUTE RENDERERS
// ============================================

function renderDashboard() {
  const filteredJobs = filterJobs();
  const prefs = getPreferences();
  
  let bannerHtml = '';
  if (!hasPreferences()) {
    bannerHtml = `
      <div class="preferences-banner">
        <span class="preferences-banner__icon">💡</span>
        <span class="preferences-banner__text">Set your preferences to activate intelligent matching.</span>
        <button class="btn btn--secondary btn--sm" data-route-target="/settings">Set Preferences</button>
      </div>
    `;
  }
  
  let jobsHtml;
  if (filteredJobs.length > 0) {
    jobsHtml = filteredJobs.map(job => createJobCard(job)).join('');
  } else if (currentFilters.showOnlyMatches && prefs) {
    jobsHtml = createEmptyState(
      "No roles match your criteria.",
      "Adjust filters or lower your match threshold."
    );
  } else {
    jobsHtml = createEmptyState();
  }

  return `
    <div class="route-body">
      ${bannerHtml}
      ${createFilterBar()}
      <div class="jobs-grid">
        ${jobsHtml}
      </div>
    </div>
  `;
}

function renderSettings() {
  const prefs = getPreferences() || getDefaultPreferences();
  const locations = getUniqueValues("location");
  const experiences = getUniqueValues("experience");
  
  return `
    <div class="route-body">
      <form class="preferences-form" id="preferencesForm">
        <div class="stack stack--24">
          <div class="stack stack--16">
            <label class="field">
              <span class="field__label">Role keywords</span>
              <input class="field__input" type="text" id="roleKeywords" placeholder="e.g. Frontend Engineer, Data Analyst" value="${prefs.roleKeywords}" />
              <span class="field__hint">Describe the roles you want to track, separated by commas.</span>
            </label>
            
            <label class="field">
              <span class="field__label">Preferred locations</span>
              <select class="field__input" id="preferredLocations" multiple size="4">
                ${locations.map(loc => `<option value="${loc}" ${prefs.preferredLocations.includes(loc) ? 'selected' : ''}>${loc}</option>`).join('')}
              </select>
              <span class="field__hint">Hold Ctrl/Cmd to select multiple cities.</span>
            </label>
            
            <div class="field">
              <span class="field__label">Preferred mode</span>
              <div class="checkbox-group">
                <label class="checkbox-label">
                  <input type="checkbox" name="preferredMode" value="Remote" ${prefs.preferredMode.includes('Remote') ? 'checked' : ''}>
                  <span>Remote</span>
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" name="preferredMode" value="Hybrid" ${prefs.preferredMode.includes('Hybrid') ? 'checked' : ''}>
                  <span>Hybrid</span>
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" name="preferredMode" value="Onsite" ${prefs.preferredMode.includes('Onsite') ? 'checked' : ''}>
                  <span>Onsite</span>
                </label>
              </div>
            </div>
            
            <label class="field">
              <span class="field__label">Experience level</span>
              <select class="field__input" id="experienceLevel">
                <option value="">Select experience</option>
                ${experiences.map(exp => `<option value="${exp}" ${prefs.experienceLevel === exp ? 'selected' : ''}>${exp}</option>`).join('')}
              </select>
            </label>
            
            <label class="field">
              <span class="field__label">Skills</span>
              <input class="field__input" type="text" id="skills" placeholder="e.g. React, Python, SQL" value="${prefs.skills}" />
              <span class="field__hint">List your skills, separated by commas.</span>
            </label>
            
            <div class="field">
              <span class="field__label">Minimum match score: <span id="minScoreValue">${prefs.minMatchScore}</span>%</span>
              <input type="range" class="slider" id="minMatchScore" min="0" max="100" value="${prefs.minMatchScore}">
              <span class="field__hint">Only show jobs above this threshold when "Show only matches" is enabled.</span>
            </div>
          </div>
          
          <div class="preferences-form__actions">
            <button type="submit" class="btn btn--primary">Save Preferences</button>
            <button type="button" class="btn btn--ghost" id="clearPreferences">Clear</button>
          </div>
          
          <p class="helper-text" id="preferencesMessage"></p>
        </div>
      </form>
    </div>
  `;
}

function renderSaved() {
  const savedIds = getSavedJobs();
  const savedJobs = JOBS_DATA.filter(job => savedIds.includes(job.id));
  
  const jobsHtml = savedJobs.length > 0
    ? savedJobs.map(job => createJobCard(job)).join('')
    : createEmptyState("No saved jobs yet.");

  return `
    <div class="route-body">
      <div class="jobs-grid">
        ${jobsHtml}
      </div>
    </div>
  `;
}

function renderDigest() {
  // Check if preferences are set
  if (!hasPreferences()) {
    return `
      <div class="route-body">
        <div class="digest-blocking">
          <div class="digest-blocking__icon">⚙️</div>
          <h3 class="digest-blocking__title">Set preferences to generate a personalized digest.</h3>
          <button class="btn btn--primary" data-route-target="/settings">Go to Settings</button>
        </div>
      </div>
    `;
  }
  
  let digest = getTodayDigest();
  const isGenerated = digest !== null;
  
  if (!isGenerated) {
    // Show generate button
    return `
      <div class="route-body">
        <div class="digest-empty">
          <div class="digest-empty__icon">📬</div>
          <h3 class="digest-empty__title">No digest generated yet today.</h3>
          <p class="digest-empty__text">Generate your personalized job digest based on your preferences.</p>
          <button class="btn btn--primary" id="generateDigestBtn">Generate Today's 9AM Digest (Simulated)</button>
          <p class="digest-note">Demo Mode: Daily 9AM trigger simulated manually.</p>
        </div>
      </div>
    `;
  }
  
  // Check if digest has jobs
  if (digest.jobs.length === 0) {
    return `
      <div class="route-body">
        <div class="digest-empty">
          <div class="digest-empty__icon">📭</div>
          <h3 class="digest-empty__title">No matching roles today.</h3>
          <p class="digest-empty__text">Check again tomorrow for new opportunities.</p>
          <p class="digest-note">Demo Mode: Daily 9AM trigger simulated manually.</p>
        </div>
      </div>
    `;
  }
  
  // Render digest
  const date = new Date(digest.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  const jobsHtml = digest.jobs.map((job, index) => {
    const scoreColor = getMatchScoreColor(job.matchScore);
    return `
      <div class="digest-job">
        <div class="digest-job__number">${index + 1}</div>
        <div class="digest-job__content">
          <h4 class="digest-job__title">${job.title}</h4>
          <p class="digest-job__company">${job.company}</p>
          <div class="digest-job__meta">
            <span>${job.location}</span>
            <span>•</span>
            <span>${job.experience}</span>
          </div>
          <div class="digest-job__footer">
            <span class="match-badge match-badge--${scoreColor}">${job.matchScore}% match</span>
            <button class="btn btn--secondary btn--sm" data-action="apply" data-url="${job.applyUrl}">Apply</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  // Get recent status updates
  const statusHistory = getStatusHistory().slice(0, 5);
  const statusUpdatesHtml = statusHistory.length > 0 ? `
    <div class="digest-status-updates">
      <h3 class="digest-status-updates__title">Recent Status Updates</h3>
      <div class="digest-status-list">
        ${statusHistory.map(update => {
          const statusColor = getStatusColor(update.status);
          const updateDate = new Date(update.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
          });
          return `
            <div class="digest-status-item">
              <div class="digest-status-item__info">
                <span class="digest-status-item__title">${update.title}</span>
                <span class="digest-status-item__company">${update.company}</span>
              </div>
              <span class="status-badge status-badge--${statusColor}">${update.status}</span>
              <span class="digest-status-item__date">${updateDate}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  ` : '';
  
  return `
    <div class="route-body">
      <div class="digest-container">
        <div class="digest-header">
          <h2 class="digest-header__title">Top 10 Jobs For You — 9AM Digest</h2>
          <p class="digest-header__date">${date}</p>
        </div>
        <div class="digest-jobs">
          ${jobsHtml}
        </div>
        ${statusUpdatesHtml}
        <div class="digest-footer">
          <p>This digest was generated based on your preferences.</p>
          <p class="digest-note">Demo Mode: Daily 9AM trigger simulated manually.</p>
        </div>
        <div class="digest-actions">
          <button class="btn btn--secondary" id="copyDigestBtn">
            <span>Copy Digest to Clipboard</span>
          </button>
          <button class="btn btn--primary" id="emailDigestBtn">
            <span>Create Email Draft</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderTestChecklist() {
  const checkedCount = getCheckedCount();
  const totalCount = TEST_ITEMS.length;
  const allPassed = checkedCount === totalCount;
  
  const itemsHtml = TEST_ITEMS.map(item => {
    const isChecked = isTestChecked(item.id);
    return `
      <label class="test-checklist__item" title="${item.tooltip}">
        <input type="checkbox" class="test-checklist__checkbox" data-test-id="${item.id}" ${isChecked ? 'checked' : ''}>
        <span class="test-checklist__label">${item.label}</span>
        <span class="test-checklist__tooltip-trigger" title="${item.tooltip}">ⓘ</span>
      </label>
    `;
  }).join('');
  
  return `
    <div class="route-body">
      <div class="test-checklist-container">
        <div class="test-summary">
          <div class="test-summary__score">
            <span class="test-summary__count">Tests Passed: ${checkedCount} / ${totalCount}</span>
            ${!allPassed ? `
              <span class="test-summary__warning">⚠️ Resolve all issues before shipping.</span>
            ` : `
              <span class="test-summary__success">✓ All tests passed! Ready to ship.</span>
            `}
          </div>
          <div class="test-summary__progress">
            <div class="test-summary__progress-bar" style="width: ${(checkedCount / totalCount) * 100}%"></div>
          </div>
        </div>
        
        <div class="test-checklist">
          ${itemsHtml}
        </div>
        
        <div class="test-actions">
          <button class="btn btn--ghost" id="resetTestStatusBtn">Reset Test Status</button>
          ${allPassed ? `
            <button class="btn btn--primary" data-route-target="/jt/08-ship">Proceed to Ship</button>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

function renderShip() {
  // Check if all tests are passed
  if (!areAllTestsPassed()) {
    return `
      <div class="route-body">
        <div class="ship-locked">
          <div class="ship-locked__icon">🔒</div>
          <h3 class="ship-locked__title">Complete all tests before shipping.</h3>
          <p class="ship-locked__text">All 10 checklist items must be verified before proceeding.</p>
          <button class="btn btn--primary" data-route-target="/jt/07-test">Go to Test Checklist</button>
        </div>
      </div>
    `;
  }
  
  return `
    <div class="route-body">
      <div class="ship-ready">
        <div class="ship-ready__icon">🚀</div>
        <h3 class="ship-ready__title">Ready to Ship!</h3>
        <p class="ship-ready__text">All tests have passed. The application is ready for deployment.</p>
        <div class="ship-ready__summary">
          <h4>Test Summary</h4>
          <ul>
            <li>✓ Preferences persist after refresh</li>
            <li>✓ Match score calculates correctly</li>
            <li>✓ Show only matches toggle works</li>
            <li>✓ Save job persists after refresh</li>
            <li>✓ Apply opens in new tab</li>
            <li>✓ Status update persists after refresh</li>
            <li>✓ Status filter works correctly</li>
            <li>✓ Digest generates top 10 by score</li>
            <li>✓ Digest persists for the day</li>
            <li>✓ No console errors on main pages</li>
          </ul>
        </div>
        <button class="btn btn--primary" data-route-target="/dashboard">Back to Dashboard</button>
      </div>
    </div>
  `;
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-copy-target]");
  if (!button) return;

  const targetId = button.getAttribute("data-copy-target");
  if (!targetId) return;

  const target = document.getElementById(targetId);
  if (!target) return;

  const value = target.value ?? target.textContent ?? "";
  if (!value) return;

  const hint = button.parentElement?.querySelector(".prompt__hint");

  navigator.clipboard
    .writeText(value)
    .then(() => {
      if (hint) {
        hint.textContent = "Prompt copied. Reuse it exactly to keep the system consistent.";
      }
    })
    .catch(() => {
      if (hint) {
        hint.textContent = "We could not copy this automatically. Select the text and copy it manually.";
      }
    });
});

const ROUTES = {
  "/": {
    title: "Home",
    heading: "Stop Missing The Right Jobs.",
    subtitle: "Precision-matched job discovery delivered daily at 9AM.",
    body: `
      <div class="route-body stack stack--24">
        <p class="landing-lead">
          Precision-matched job discovery delivered daily at 9AM. Configure your preferences once, then let the system do the scanning.
        </p>
        <button class="btn btn--primary" type="button" data-route-target="/dashboard">
          Browse Jobs
        </button>
      </div>
    `,
  },
  "/dashboard": {
    title: "Dashboard",
    heading: "Job Dashboard",
    subtitle: "Discover 60+ curated tech opportunities from top Indian companies.",
    render: renderDashboard,
  },
  "/saved": {
    title: "Saved",
    heading: "Saved Jobs",
    subtitle: "Your bookmarked opportunities for quick access.",
    render: renderSaved,
  },
  "/digest": {
    title: "Digest",
    heading: "Daily Digest",
    subtitle: "Your personalized 9AM job summary.",
    render: renderDigest,
  },
  "/settings": {
    title: "Settings",
    heading: "Notification Preferences",
    subtitle: "Configure your job matching preferences.",
    render: renderSettings,
  },
  "/proof": {
    title: "Proof",
    heading: "Proof of Work",
    subtitle: "This section will be built in the next step.",
    body: `
      <div class="route-body">
        <p class="card__copy">
          This page will collect artifacts and evidence of the system working as expected—runs, screenshots, and checklists.
        </p>
      </div>
    `,
  },
  "/jt/07-test": {
    title: "Test Checklist",
    heading: "Built-In Test Checklist",
    subtitle: "Verify all features before shipping.",
    render: renderTestChecklist,
  },
  "/jt/08-ship": {
    title: "Ship",
    heading: "Ready to Ship",
    subtitle: "Deployment readiness check.",
    render: renderShip,
  },
  "404": {
    title: "Page Not Found",
    heading: "Page Not Found",
    subtitle: "The page you are looking for does not exist.",
    body: `
      <div class="route-body">
        <p class="card__copy">
          Check the address for typos or return to the main views using the navigation above.
        </p>
      </div>
    `,
  },
};

function resolveRoute(pathname) {
  if (ROUTES[pathname]) {
    return { key: pathname, config: ROUTES[pathname] };
  }
  if (pathname === "") {
    return { key: "/", config: ROUTES["/"] };
  }
  return { key: "404", config: ROUTES["404"] };
}

function setActiveNav(pathKey) {
  const links = document.querySelectorAll("[data-nav-link]");
  links.forEach((link) => {
    if (!(link instanceof HTMLAnchorElement)) return;
    const linkPath = link.getAttribute("href");
    if (!linkPath) return;
    if (linkPath === pathKey) {
      link.classList.add("primary-nav__link--active");
    } else {
      link.classList.remove("primary-nav__link--active");
    }
  });
}

function renderRoute(pathname, options) {
  const { key, config } = resolveRoute(pathname);

  const titleEl = document.getElementById("pageTitle");
  const subtitleEl = document.getElementById("pageSubtitle");
  const routeHeadingEl = document.getElementById("routeHeading");
  const routeSubtitleEl = document.getElementById("routeSubtitle");
  const routeBodyEl = document.getElementById("routeBody");

  if (titleEl) {
    titleEl.textContent = config.heading;
  }

  if (subtitleEl) {
    subtitleEl.textContent = config.subtitle;
  }

  if (routeHeadingEl) {
    routeHeadingEl.textContent = config.heading;
  }

  if (routeSubtitleEl) {
    routeSubtitleEl.textContent = config.subtitle;
  }

  if (routeBodyEl) {
    if (config.render) {
      routeBodyEl.innerHTML = config.render();
      attachFilterListeners();
    } else {
      routeBodyEl.innerHTML = config.body || "";
    }
  }

  if (typeof document !== "undefined") {
    document.title = `Job Notification App – ${config.title}`;
  }

  setActiveNav(key === "404" ? "" : key);

  const nav = document.getElementById("primaryNav");
  const toggle = document.querySelector(".nav-toggle");
  if (nav && toggle) {
    nav.classList.remove("primary-nav--open");
    toggle.setAttribute("aria-expanded", "false");
  }

  const shouldReplace = options && options.replace;
  if (typeof window !== "undefined" && key !== "404") {
    const targetPath = pathname === "" ? "/" : pathname;
    const currentPath = window.location.pathname;
    if (!shouldReplace && currentPath !== targetPath) {
      window.history.pushState({}, "", targetPath);
    } else if (shouldReplace && currentPath !== targetPath) {
      window.history.replaceState({}, "", targetPath);
    }
  }
}

function attachFilterListeners() {
  const filterIds = ["filterKeyword", "filterLocation", "filterMode", "filterExperience", "filterSource", "filterStatus", "filterSort"];
  filterIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("change", handleFilterChange);
      if (id === "filterKeyword") {
        el.addEventListener("keyup", (e) => {
          if (e.key === "Enter") handleFilterChange();
        });
      }
    }
  });
  
  const showOnlyMatchesEl = document.getElementById("showOnlyMatches");
  if (showOnlyMatchesEl) {
    showOnlyMatchesEl.addEventListener("change", handleFilterChange);
  }
  
  // Attach status select listeners
  document.querySelectorAll('.status-select').forEach(select => {
    select.addEventListener('change', handleStatusChange);
  });
  
  // Attach preferences form listeners
  attachPreferencesListeners();
  
  // Attach test checklist listeners
  attachTestChecklistListeners();
}

function attachTestChecklistListeners() {
  const checklist = document.querySelector('.test-checklist');
  if (checklist) {
    checklist.addEventListener('change', handleTestChecklistChange);
  }
  
  const resetBtn = document.getElementById('resetTestStatusBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', handleResetTestStatus);
  }
}

function attachPreferencesListeners() {
  const form = document.getElementById("preferencesForm");
  if (form) {
    form.addEventListener("submit", handlePreferencesSubmit);
  }
  
  const clearBtn = document.getElementById("clearPreferences");
  if (clearBtn) {
    clearBtn.addEventListener("click", handleClearPreferences);
  }
  
  const slider = document.getElementById("minMatchScore");
  if (slider) {
    slider.addEventListener("input", (e) => {
      const valueEl = document.getElementById("minScoreValue");
      if (valueEl) valueEl.textContent = e.target.value;
    });
  }
}

function handlePreferencesSubmit(e) {
  e.preventDefault();
  
  const roleKeywords = document.getElementById("roleKeywords")?.value || "";
  
  const locationsSelect = document.getElementById("preferredLocations");
  const preferredLocations = locationsSelect ? 
    Array.from(locationsSelect.selectedOptions).map(opt => opt.value) : [];
  
  const modeCheckboxes = document.querySelectorAll('input[name="preferredMode"]:checked');
  const preferredMode = Array.from(modeCheckboxes).map(cb => cb.value);
  
  const experienceLevel = document.getElementById("experienceLevel")?.value || "";
  const skills = document.getElementById("skills")?.value || "";
  const minMatchScore = parseInt(document.getElementById("minMatchScore")?.value || "40");
  
  const preferences = {
    roleKeywords,
    preferredLocations,
    preferredMode,
    experienceLevel,
    skills,
    minMatchScore
  };
  
  savePreferences(preferences);
  
  const messageEl = document.getElementById("preferencesMessage");
  if (messageEl) {
    messageEl.textContent = "Preferences saved successfully!";
    messageEl.style.color = "var(--color-success)";
    setTimeout(() => {
      messageEl.textContent = "";
    }, 3000);
  }
}

function handleClearPreferences() {
  localStorage.removeItem(PREFERENCES_KEY);
  
  const form = document.getElementById("preferencesForm");
  if (form) form.reset();
  
  const valueEl = document.getElementById("minScoreValue");
  if (valueEl) valueEl.textContent = "40";
  
  const messageEl = document.getElementById("preferencesMessage");
  if (messageEl) {
    messageEl.textContent = "Preferences cleared.";
    messageEl.style.color = "rgba(0,0,0,0.6)";
    setTimeout(() => {
      messageEl.textContent = "";
    }, 3000);
  }
}

function handleDigestAction(event) {
  const button = event.target.closest("#generateDigestBtn, #copyDigestBtn, #emailDigestBtn");
  if (!button) return;
  
  if (button.id === "generateDigestBtn") {
    event.preventDefault();
    generateDigest();
    // Re-render the digest page
    renderRoute("/digest", { replace: true });
  } else if (button.id === "copyDigestBtn") {
    event.preventDefault();
    const digest = getTodayDigest();
    if (digest) {
      copyDigestToClipboard(digest).then(() => {
        button.textContent = "Copied!";
        setTimeout(() => {
          button.innerHTML = "<span>Copy Digest to Clipboard</span>";
        }, 2000);
      });
    }
  } else if (button.id === "emailDigestBtn") {
    event.preventDefault();
    const digest = getTodayDigest();
    if (digest) {
      createEmailDraft(digest);
    }
  }
}

function handleStatusChange(event) {
  const select = event.target;
  const jobId = select.getAttribute("data-job-id");
  const newStatus = select.value;
  
  if (jobId && newStatus) {
    setJobStatus(jobId, newStatus);
    showToast(`Status updated: ${newStatus}`);
    
    // Update the badge color
    const card = select.closest('.job-card');
    if (card) {
      const badge = card.querySelector('.status-badge');
      if (badge) {
        const color = getStatusColor(newStatus);
        badge.className = `status-badge status-badge--${color}`;
        badge.textContent = newStatus;
      }
    }
  }
}

function showToast(message) {
  // Remove existing toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }
  
  // Create new toast
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // Animate in
  requestAnimationFrame(() => {
    toast.classList.add('toast--visible');
  });
  
  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('toast--visible');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

function handleTestChecklistChange(event) {
  const checkbox = event.target.closest('.test-checklist__checkbox');
  if (!checkbox) return;
  
  const testId = checkbox.getAttribute('data-test-id');
  const isChecked = checkbox.checked;
  
  if (testId) {
    setTestChecked(testId, isChecked);
    
    // Update the UI without full re-render
    const checkedCount = getCheckedCount();
    const totalCount = TEST_ITEMS.length;
    const allPassed = checkedCount === totalCount;
    
    // Update counter
    const counterEl = document.querySelector('.test-summary__count');
    if (counterEl) {
      counterEl.textContent = `Tests Passed: ${checkedCount} / ${totalCount}`;
    }
    
    // Update warning/success message
    const messageEl = document.querySelector('.test-summary__score');
    if (messageEl) {
      const warningEl = messageEl.querySelector('.test-summary__warning, .test-summary__success');
      if (warningEl) {
        if (allPassed) {
          warningEl.className = 'test-summary__success';
          warningEl.textContent = '✓ All tests passed! Ready to ship.';
        } else {
          warningEl.className = 'test-summary__warning';
          warningEl.textContent = '⚠️ Resolve all issues before shipping.';
        }
      }
    }
    
    // Update progress bar
    const progressBar = document.querySelector('.test-summary__progress-bar');
    if (progressBar) {
      progressBar.style.width = `${(checkedCount / totalCount) * 100}%`;
    }
    
    // Show/hide Proceed to Ship button
    const actionsEl = document.querySelector('.test-actions');
    if (actionsEl && allPassed) {
      const existingShipBtn = actionsEl.querySelector('[data-route-target="/jt/08-ship"]');
      if (!existingShipBtn) {
        const shipBtn = document.createElement('button');
        shipBtn.className = 'btn btn--primary';
        shipBtn.setAttribute('data-route-target', '/jt/08-ship');
        shipBtn.textContent = 'Proceed to Ship';
        actionsEl.appendChild(shipBtn);
      }
    } else if (actionsEl && !allPassed) {
      const shipBtn = actionsEl.querySelector('[data-route-target="/jt/08-ship"]');
      if (shipBtn) {
        shipBtn.remove();
      }
    }
  }
}

function handleResetTestStatus() {
  resetTestStatus();
  // Re-render the page
  renderRoute("/jt/07-test", { replace: true });
  showToast("Test status reset");
}

document.addEventListener("click", (event) => {
  handleJobAction(event);
  handleDigestAction(event);
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-nav-link]");
  if (!link || !(link instanceof HTMLAnchorElement)) return;

  const href = link.getAttribute("href");
  if (!href) return;

  const currentPath = window.location.pathname || "/";
  if (currentPath === href) {
    event.preventDefault();
    return;
  }

  event.preventDefault();
  renderRoute(href);
});

document.addEventListener("click", (event) => {
  const routeTarget = event.target.closest("[data-route-target]");
  if (!routeTarget) return;

  const targetPath = routeTarget.getAttribute("data-route-target");
  if (!targetPath) return;

  event.preventDefault();
  renderRoute(targetPath);
});

window.addEventListener("popstate", () => {
  renderRoute(window.location.pathname, { replace: true });
});

window.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("primaryNav");
  const toggle = document.querySelector(".nav-toggle");

  if (nav && toggle) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("primary-nav--open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  renderRoute(window.location.pathname || "/", { replace: true });
});

