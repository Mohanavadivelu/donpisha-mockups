/**
 * Canonical Skills Catalog — Donpisha AI (ドンピシャ AI)
 * Structured by Domain -> Category -> Skills so it can power UI autofill/autocomplete
 * in mockups and directly seed the `skill_domains`, `skill_categories`, and `skills`
 * tables during application development.
 */
(function (root) {
  const SKILLS_CATALOG = [
    // =========================================================================
    // 1. Software & IT Engineering
    // =========================================================================
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.1',
      category: 'Programming Languages',
      skills: [
        'C', 'C++', 'C#', 'Java', 'Python', 'JavaScript', 'TypeScript', 'Kotlin',
        'Swift', 'Objective-C', 'Dart', 'Go', 'Rust', 'Ruby', 'PHP', 'Scala',
        'Perl', 'R', 'MATLAB', 'Lua', 'Shell Scripting', 'Bash', 'PowerShell',
        'SQL', 'Assembly', 'Groovy', 'Julia', 'Solidity'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.2',
      category: 'Frontend Development',
      skills: [
        'HTML5', 'CSS3', 'React.js', 'Angular', 'Vue.js', 'Next.js', 'Nuxt.js',
        'Svelte', 'jQuery', 'Bootstrap', 'Tailwind CSS', 'Material UI', 'Redux',
        'Zustand', 'Webpack', 'Vite', 'Responsive Web Design',
        'Progressive Web Apps', 'Web Components', 'Web Accessibility'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.3',
      category: 'Backend Development',
      skills: [
        'Node.js', 'Express.js', 'Spring Boot', 'Spring Framework', 'Django',
        'Flask', 'FastAPI', 'ASP.NET Core', 'Laravel', 'Ruby on Rails', 'NestJS',
        'Quarkus', 'Micronaut', 'Hibernate', 'REST API Development', 'GraphQL',
        'gRPC', 'Microservices Architecture', 'Event-Driven Architecture',
        'Distributed Systems', 'API Gateway', 'Authentication', 'OAuth 2.0',
        'OpenID Connect'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.4',
      category: 'Mobile Application Development',
      skills: [
        'Android Development', 'Android SDK', 'Android NDK', 'Android Jetpack',
        'Jetpack Compose', 'Kotlin Multiplatform', 'iOS Development', 'SwiftUI',
        'UIKit', 'Flutter', 'React Native', 'Xamarin', '.NET MAUI',
        'Mobile UI Development', 'Mobile Application Architecture',
        'Mobile Security', 'Mobile Performance Optimization'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.5',
      category: 'Embedded Systems & Automotive',
      skills: [
        'Embedded C', 'Embedded C++', 'Embedded Linux', 'QNX',
        'Android Automotive OS', 'Android Open Source Project (AOSP)',
        'Automotive Middleware', 'Device Drivers', 'Linux Kernel Development',
        'RTOS', 'FreeRTOS', 'Zephyr RTOS', 'AUTOSAR', 'Classic AUTOSAR',
        'Adaptive AUTOSAR', 'CAN Protocol', 'CAN FD', 'LIN Protocol',
        'Automotive Ethernet', 'SOME/IP', 'UDS', 'DoIP', 'Bluetooth',
        'Bluetooth HFP', 'Bluetooth A2DP', 'Wi-Fi', 'USB', 'Apple CarPlay',
        'Android Auto', 'MirrorLink', 'Device Connection Management',
        'Automotive Diagnostics', 'Hardware Abstraction Layer (HAL)',
        'BSP Development', 'Firmware Development', 'Bootloader Development',
        'Yocto Project', 'Buildroot', 'I2C', 'SPI', 'UART', 'GPIO', 'PCIe',
        'DMA', 'POSIX', 'D-Bus', 'Qt/QML'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.6',
      category: 'Database Technologies',
      skills: [
        'MySQL', 'PostgreSQL', 'Oracle Database', 'Microsoft SQL Server',
        'SQLite', 'MongoDB', 'Cassandra', 'Redis', 'DynamoDB', 'MariaDB',
        'Firebase', 'CouchDB', 'Elasticsearch', 'InfluxDB', 'Neo4j', 'ChromaDB',
        'Pinecone', 'Weaviate', 'Database Design', 'Database Optimization',
        'SQL Query Optimization', 'Data Modeling'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.7',
      category: 'Cloud Computing',
      skills: [
        'AWS', 'Microsoft Azure', 'Google Cloud Platform', 'Oracle Cloud',
        'IBM Cloud', 'AWS EC2', 'AWS Lambda', 'AWS S3', 'AWS ECS', 'AWS EKS',
        'Azure Functions', 'Azure DevOps', 'Google Kubernetes Engine',
        'Cloud Architecture', 'Serverless Computing', 'Cloud Security',
        'Cloud Migration', 'Infrastructure as Code'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.8',
      category: 'DevOps & CI/CD',
      skills: [
        'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'GitLab CI/CD',
        'CircleCI', 'TeamCity', 'Ansible', 'Terraform', 'Puppet', 'Chef',
        'Helm', 'Argo CD', 'Prometheus', 'Grafana', 'ELK Stack', 'SonarQube',
        'Nexus', 'JFrog Artifactory', 'CI/CD Pipeline Development',
        'Release Management', 'Build Automation', 'Configuration Management'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.9',
      category: 'Software Testing & Automation',
      skills: [
        'Unit Testing', 'Integration Testing', 'System Testing',
        'Regression Testing', 'Functional Testing', 'Acceptance Testing',
        'Test Automation', 'Selenium', 'Appium', 'Playwright', 'Cypress',
        'Robot Framework', 'JUnit', 'TestNG', 'Mockito', 'Google Test',
        'Google Mock', 'PyTest', 'Cucumber', 'Postman', 'REST Assured',
        'API Testing', 'Performance Testing', 'Load Testing', 'Stress Testing',
        'Security Testing', 'Static Code Analysis', 'Code Coverage',
        'Test-Driven Development', 'Behavior-Driven Development',
        'Hardware-in-the-Loop Testing', 'Software-in-the-Loop Testing'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.10',
      category: 'Artificial Intelligence & Machine Learning',
      skills: [
        'Machine Learning', 'Deep Learning', 'Generative AI',
        'Large Language Models (LLMs)', 'Natural Language Processing',
        'Computer Vision', 'Speech Recognition',
        'Automatic Speech Recognition (ASR)', 'Text-to-Speech (TTS)',
        'Reinforcement Learning', 'Neural Networks', 'Transformers',
        'Retrieval-Augmented Generation (RAG)', 'Vector Databases', 'LangChain',
        'LlamaIndex', 'PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn',
        'Hugging Face', 'OpenCV', 'ONNX', 'Ollama', 'MLflow',
        'Model Fine-Tuning', 'Prompt Engineering', 'Model Quantization',
        'Edge AI', 'AI Agents', 'Model Context Protocol (MCP)'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.11',
      category: 'Software Architecture & Design',
      skills: [
        'Object-Oriented Programming', 'Functional Programming',
        'SOLID Principles', 'Design Patterns', 'Domain-Driven Design',
        'Clean Architecture', 'Hexagonal Architecture', 'MVC', 'MVVM', 'MVP',
        'Layered Architecture', 'System Design', 'High-Level Design',
        'Low-Level Design', 'UML', 'Software Modeling', 'Design Documentation',
        'Performance Engineering', 'Memory Management', 'Multithreading',
        'Concurrency', 'Parallel Programming'
      ]
    },
    {
      domainCode: '1',
      domain: 'Software & IT Engineering',
      domainShort: 'Software & IT',
      categoryCode: '1.12',
      category: 'Development Tools',
      skills: [
        'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Perforce', 'SVN', 'Jira',
        'Confluence', 'Visual Studio', 'Visual Studio Code', 'Android Studio',
        'IntelliJ IDEA', 'Eclipse', 'CLion', 'Qt Creator', 'QNX Momentics',
        'GDB', 'LLDB', 'Wireshark', 'Postman', 'Swagger / OpenAPI', 'Figma',
        'MATLAB Simulink'
      ]
    },

    // =========================================================================
    // 2. Mechanical Engineering
    // =========================================================================
    {
      domainCode: '2',
      domain: 'Mechanical Engineering',
      domainShort: 'Mechanical',
      categoryCode: '2.1',
      category: 'CAD Software',
      skills: [
        'AutoCAD', 'SolidWorks', 'CATIA', 'Creo', 'Siemens NX',
        'Autodesk Inventor', 'Fusion 360', 'Onshape', 'Solid Edge', 'Revit',
        'MicroStation', 'DraftSight', 'FreeCAD', 'Rhino 3D', 'SketchUp'
      ]
    },
    {
      domainCode: '2',
      domain: 'Mechanical Engineering',
      domainShort: 'Mechanical',
      categoryCode: '2.2',
      category: 'Mechanical Design',
      skills: [
        'Product Design', 'Machine Design', 'Mechanical Component Design',
        '3D Modeling', '2D Drafting', 'Assembly Design', 'Sheet Metal Design',
        'Plastic Component Design', 'Injection Molding Design',
        'Die Casting Design', 'Tool Design', 'Fixture Design', 'Jig Design',
        'Geometric Dimensioning and Tolerancing (GD&T)',
        'Tolerance Stack-Up Analysis', 'Design for Manufacturing (DFM)',
        'Design for Assembly (DFA)', 'Design for Reliability',
        'Design Optimization', 'Reverse Engineering', 'Concept Development',
        'Engineering Drawing'
      ]
    },
    {
      domainCode: '2',
      domain: 'Mechanical Engineering',
      domainShort: 'Mechanical',
      categoryCode: '2.3',
      category: 'Manufacturing Engineering',
      skills: [
        'CNC Machining', 'CNC Programming', 'Milling', 'Turning', 'Grinding',
        'Welding', 'Casting', 'Forging', 'Injection Molding',
        'Sheet Metal Fabrication', 'Metal Forming', 'Additive Manufacturing',
        '3D Printing', 'Laser Cutting', 'Waterjet Cutting', 'Stamping',
        'Machining Process Planning', 'Lean Manufacturing', 'Six Sigma',
        'Kaizen', '5S', 'Value Stream Mapping', 'Production Planning',
        'Process Optimization', 'Industrial Engineering'
      ]
    },
    {
      domainCode: '2',
      domain: 'Mechanical Engineering',
      domainShort: 'Mechanical',
      categoryCode: '2.4',
      category: 'Analysis & Simulation',
      skills: [
        'Finite Element Analysis (FEA)', 'Computational Fluid Dynamics (CFD)',
        'Structural Analysis', 'Thermal Analysis', 'Vibration Analysis',
        'Fatigue Analysis', 'Stress Analysis', 'Modal Analysis',
        'Dynamic Analysis', 'Kinematic Analysis', 'Computational Mechanics',
        'ANSYS', 'Abaqus', 'COMSOL Multiphysics', 'MSC Nastran', 'HyperMesh',
        'LS-DYNA', 'MATLAB', 'Simulink', 'Altair Inspire',
        'SolidWorks Simulation'
      ]
    },
    {
      domainCode: '2',
      domain: 'Mechanical Engineering',
      domainShort: 'Mechanical',
      categoryCode: '2.5',
      category: 'Materials Engineering',
      skills: [
        'Material Selection', 'Metallurgy', 'Material Science',
        'Composite Materials', 'Polymer Engineering', 'Steel',
        'Aluminium Alloys', 'Titanium Alloys', 'Heat Treatment',
        'Surface Engineering', 'Corrosion Engineering', 'Failure Analysis',
        'Fracture Mechanics', 'Material Testing', 'Hardness Testing',
        'Tensile Testing', 'Non-Destructive Testing (NDT)'
      ]
    },
    {
      domainCode: '2',
      domain: 'Mechanical Engineering',
      domainShort: 'Mechanical',
      categoryCode: '2.6',
      category: 'Automotive Mechanical Engineering',
      skills: [
        'Automotive Design', 'Vehicle Dynamics', 'Powertrain Engineering',
        'Engine Design', 'Transmission Systems', 'Suspension Design',
        'Brake Systems', 'Steering Systems', 'Chassis Design',
        'Body-in-White (BIW)', 'Automotive HVAC', 'Thermal Management',
        'Electric Vehicle Engineering', 'Battery Pack Design',
        'Electric Motor Design', 'Vehicle Integration', 'Crashworthiness',
        'Noise, Vibration and Harshness (NVH)', 'Aerodynamics', 'Fuel Systems',
        'Exhaust Systems', 'Automotive Testing', 'Homologation'
      ]
    },
    {
      domainCode: '2',
      domain: 'Mechanical Engineering',
      domainShort: 'Mechanical',
      categoryCode: '2.7',
      category: 'Quality & Reliability',
      skills: [
        'Quality Control', 'Quality Assurance', 'APQP', 'PPAP', 'FMEA',
        'DFMEA', 'PFMEA', 'Control Plan', 'Statistical Process Control (SPC)',
        'Measurement Systems Analysis (MSA)', 'Root Cause Analysis',
        '8D Problem Solving', 'Corrective and Preventive Action (CAPA)',
        'ISO 9001', 'IATF 16949', 'ISO 14001', 'Six Sigma',
        'Reliability Engineering', 'Failure Mode Analysis'
      ]
    },
    {
      domainCode: '2',
      domain: 'Mechanical Engineering',
      domainShort: 'Mechanical',
      categoryCode: '2.8',
      category: 'Industrial & Maintenance Engineering',
      skills: [
        'Preventive Maintenance', 'Predictive Maintenance',
        'Corrective Maintenance', 'Total Productive Maintenance (TPM)',
        'Equipment Maintenance', 'Plant Engineering', 'Industrial Automation',
        'PLC Programming', 'SCADA', 'HMI', 'Robotics', 'Pneumatics',
        'Hydraulics', 'Process Control', 'Electrical Maintenance',
        'Manufacturing Operations', 'Facility Management', 'Safety Engineering'
      ]
    },

    // =========================================================================
    // 3. Finance & Accounting
    // =========================================================================
    {
      domainCode: '3',
      domain: 'Finance & Accounting',
      domainShort: 'Finance',
      categoryCode: '3.1',
      category: 'Financial Accounting',
      skills: [
        'Financial Accounting', 'General Ledger', 'Accounts Payable',
        'Accounts Receivable', 'Bank Reconciliation', 'Journal Entries',
        'Financial Statements', 'Balance Sheet Preparation', 'Income Statement',
        'Cash Flow Statement', 'Fixed Asset Accounting',
        'Depreciation Accounting', 'Accrual Accounting', 'Revenue Recognition',
        'Cost Accounting', 'Management Accounting', 'Financial Reporting',
        'Month-End Closing', 'Year-End Closing', 'Consolidation Accounting'
      ]
    },
    {
      domainCode: '3',
      domain: 'Finance & Accounting',
      domainShort: 'Finance',
      categoryCode: '3.2',
      category: 'Financial Analysis',
      skills: [
        'Financial Analysis', 'Financial Modeling', 'Financial Forecasting',
        'Budgeting', 'Variance Analysis', 'Profitability Analysis',
        'Cost-Benefit Analysis', 'Ratio Analysis', 'Cash Flow Analysis',
        'Scenario Analysis', 'Sensitivity Analysis', 'Business Valuation',
        'Equity Valuation', 'Company Valuation', 'Investment Analysis',
        'Capital Budgeting', 'Working Capital Management', 'Financial Planning',
        'Financial Risk Analysis'
      ]
    },
    {
      domainCode: '3',
      domain: 'Finance & Accounting',
      domainShort: 'Finance',
      categoryCode: '3.3',
      category: 'Banking & Investment',
      skills: [
        'Investment Banking', 'Corporate Banking', 'Retail Banking',
        'Commercial Banking', 'Wealth Management', 'Asset Management',
        'Portfolio Management', 'Equity Research', 'Fixed Income Analysis',
        'Mutual Fund Analysis', 'Stock Market Analysis', 'Derivatives',
        'Options Trading', 'Futures Trading', 'Foreign Exchange (Forex)',
        'Treasury Management', 'Capital Markets', 'Securities Analysis',
        'Mergers and Acquisitions (M&A)', 'Private Equity', 'Venture Capital',
        'Alternative Investments'
      ]
    },
    {
      domainCode: '3',
      domain: 'Finance & Accounting',
      domainShort: 'Finance',
      categoryCode: '3.4',
      category: 'Taxation',
      skills: [
        'Direct Taxation', 'Indirect Taxation', 'Income Tax', 'Corporate Tax',
        'Goods and Services Tax (GST)', 'Tax Deducted at Source (TDS)',
        'Tax Planning', 'Tax Compliance', 'Tax Auditing', 'Transfer Pricing',
        'International Taxation', 'Tax Return Filing', 'Tax Reconciliation',
        'Customs Duty', 'Tax Reporting'
      ]
    },
    {
      domainCode: '3',
      domain: 'Finance & Accounting',
      domainShort: 'Finance',
      categoryCode: '3.5',
      category: 'Audit & Compliance',
      skills: [
        'Internal Audit', 'External Audit', 'Statutory Audit',
        'Financial Audit', 'Operational Audit', 'Risk-Based Audit',
        'Compliance Management', 'Regulatory Compliance', 'SOX Compliance',
        'Internal Controls', 'Fraud Detection', 'Fraud Investigation',
        'Corporate Governance', 'Risk Management',
        'Anti-Money Laundering (AML)', 'Know Your Customer (KYC)', 'Basel III',
        'IFRS', 'Indian Accounting Standards (Ind AS)', 'US GAAP'
      ]
    },
    {
      domainCode: '3',
      domain: 'Finance & Accounting',
      domainShort: 'Finance',
      categoryCode: '3.6',
      category: 'Corporate Finance',
      skills: [
        'Corporate Finance', 'Capital Structure', 'Capital Allocation',
        'Debt Management', 'Equity Financing', 'Fundraising',
        'Financial Due Diligence', 'Business Planning',
        'Strategic Financial Planning', 'Treasury Operations',
        'Cash Management', 'Liquidity Management', 'Investor Relations',
        'Dividend Analysis', 'Financial Strategy'
      ]
    },
    {
      domainCode: '3',
      domain: 'Finance & Accounting',
      domainShort: 'Finance',
      categoryCode: '3.7',
      category: 'Finance Tools & Software',
      skills: [
        'Microsoft Excel', 'Advanced Excel', 'VBA', 'Power BI', 'Tableau',
        'SAP FICO', 'SAP S/4HANA Finance', 'Oracle Financials', 'Tally Prime',
        'QuickBooks', 'Zoho Books', 'Xero', 'Hyperion', 'Anaplan',
        'Bloomberg Terminal', 'LSEG Workspace (formerly Refinitiv Eikon)',
        'S&P Capital IQ', 'FactSet', 'Alteryx', 'Python for Finance',
        'SQL for Finance', 'R for Finance'
      ]
    },

    // =========================================================================
    // 4. Cross-Functional & Professional Skills
    // =========================================================================
    {
      domainCode: '4',
      domain: 'Cross-Functional & Professional Skills',
      domainShort: 'Professional',
      categoryCode: '4.1',
      category: 'Cross-Functional & Professional Skills',
      skills: [
        'Project Management', 'Program Management', 'Technical Leadership',
        'Team Leadership', 'Stakeholder Management', 'Requirement Analysis',
        'Documentation', 'Technical Writing', 'Problem Solving',
        'Critical Thinking', 'Analytical Thinking', 'Decision Making',
        'Communication', 'Presentation Skills', 'Negotiation',
        'Conflict Resolution', 'Time Management', 'Resource Planning',
        'Strategic Planning', 'Process Improvement', 'Risk Management',
        'Agile Methodology', 'Scrum', 'Kanban', 'Waterfall Methodology',
        'Change Management', 'Vendor Management',
        'Customer Relationship Management', 'Business Analysis',
        'People Management', 'Mentoring', 'Cross-Functional Collaboration'
      ]
    }
  ];

  // Build deduplicated flat lookup index (for instant autocomplete + DB seed export)
  const seen = new Map();
  const SKILLS_FLAT = [];

  SKILLS_CATALOG.forEach((group) => {
    group.skills.forEach((name) => {
      const key = name.toLowerCase();
      if (seen.has(key)) {
        const existing = seen.get(key);
        if (!existing.categories.includes(group.category)) {
          existing.categories.push(group.category);
        }
        return;
      }
      const entry = {
        id: key.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        name,
        domainCode: group.domainCode,
        domain: group.domain,
        domainShort: group.domainShort,
        categoryCode: group.categoryCode,
        category: group.category,
        categories: [group.category],
        searchText: `${name} ${group.category} ${group.domain}`.toLowerCase()
      };
      seen.set(key, entry);
      SKILLS_FLAT.push(entry);
    });
  });

  const SKILL_DOMAINS = [
    { code: 'all', label: 'All Skills' },
    { code: '1', label: 'Software & IT' },
    { code: '2', label: 'Mechanical' },
    { code: '3', label: 'Finance' },
    { code: '4', label: 'Professional' }
  ];

  root.SKILLS_CATALOG = SKILLS_CATALOG;
  root.SKILLS_FLAT = SKILLS_FLAT;
  root.SKILL_DOMAINS = SKILL_DOMAINS;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SKILLS_CATALOG, SKILLS_FLAT, SKILL_DOMAINS };
  }
})(typeof window !== 'undefined' ? window : globalThis);
