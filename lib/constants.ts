import type { PortfolioData } from "@/lib/types";

import brainwaveProject from "@/public/brainwaveProject.png";
import DuhuzeProject from "@/public/DuhuzeProject.png";
import IMBONILearn from "@/public/IMBONILearn.png";
import IMConnectProject from "@/public/IMConnectProject.jpg";
import IMMoviesProject from "@/public/IMMoviesProject.png";
import MukingiSSProject from "@/public/MukingiSSProject.png";

export const initialPortfolio: PortfolioData = {
  profile: {
    name: "IBANZE Miracle",
    role: "Full-Stack Developer",
    eyebrow: "Frontend & Web Applications",
    description:
      "I build scalable and user-focused web applications that solve real world problems.",
    footerBlurb: "Making digital solutions that make an impact.",
    resumeUrl: "/IBANZE_Miracle_Resume.pdf",
    portraitUrl: "/profile.png",
  },

  projects: [
    {
      id: "immovies",
      title: "IMMovies",
      description:
        "IMMovies is a sleek front-end app showcasing movie ideas with responsive design and fast interactions.",
      imageUrl: IMMoviesProject.src,
      projectUrl: "https://immovies.vercel.app/",
      repositoryUrl: "https://github.com/miracleibanze/IMMovies",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
    },
    {
      id: "mukingi-secondary-school",
      title: "Mukingi Secondary School",
      description:
        "E-S Mukingi is a responsive school website presenting news, events, and resources for students and staff.",
      imageUrl: MukingiSSProject.src,
      projectUrl: "https://e-s-mukingi.vercel.app/",
      repositoryUrl: "https://github.com/miracleibanze/E.S.Mukingi",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
    },
    {
      id: "brainwave",
      title: "BrainWave App",
      description:
        "BrainWave is a minimalist front-end app focused on calm productivity through simple design and smooth performance.",
      imageUrl: brainwaveProject.src,
      projectUrl: "https://imbrainwave.vercel.app/",
      repositoryUrl: "https://github.com/miracleibanze/Brainwave",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
    },
    {
      id: "imboni-learn",
      title: "IMBONI Learn",
      description:
        "IMBONI Learn is an online learning platform designed to help students discover and master new skills effectively.",
      imageUrl: IMBONILearn.src,
      projectUrl: "https://imboni-learn.vercel.app/",
      repositoryUrl: "https://github.com/miracleibanze/IMBONI-Learn",
      technologies: [
        "Next.js",
        "React.js",
        "Tailwind CSS",
        "TypeScript",
        "Vercel",
      ],
    },
    {
      id: "imconnect",
      title: "IMConnect",
      description:
        "IMConnect is a platform designed for seamless communication and collaboration, offering features like real-time messaging and media sharing.",
      imageUrl: IMConnectProject.src,
      projectUrl: "https://imconnect.netlify.app/",
      repositoryUrl: "https://github.com/miracleibanze/IMConnect-client",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "Socket.io",
        "MongoDB",
        "Tailwind CSS",
      ],
    },
    {
      id: "duhuze-real-estate",
      title: "Duhuze Real Estate",
      description:
        "Duhuze Real Estate is a platform that connects buyers and sellers of properties, making the process simple and transparent.",
      imageUrl: DuhuzeProject.src,
      projectUrl: "https://Duhuze.netlify.app/",
      repositoryUrl: "https://github.com/miracleibanze2/Duhuze",
      technologies: ["React.js", "Tailwind CSS", "JavaScript", "Netlify"],
    },
  ],

  skills: [
    // Frontend Technologies
    {
      id: "html",
      name: "HTML",
      category: "Frontend",
      iconUrl: "",
      problemSolved:
        "I resolved challenges related to broken accessibility by implementing ARIA roles, benefiting users with disabilities.",
      description:
        "HTML5 is the backbone of any web application, enabling the creation of semantic and well-structured content that forms the foundation of user experiences. My journey with HTML started during my high school years, where I developed a strong interest in web development as part of my Computer Science specialization in Mathematics, Computer Science, and Economics. This foundational knowledge has grown into expertise in crafting responsive and accessible designs that cater to users across diverse devices and platforms. By leveraging best practices and semantic HTML, I have significantly improved SEO performance and ensured adherence to accessibility standards. My proficiency in creating intuitive layouts and collaborating with designers to implement pixel-perfect user interfaces has been instrumental in delivering engaging and functional applications.",
      projects: [
        "IMMovies",
        "Mukingi Secondary School",
        "BrainWave app",
        "IMConnect",
      ],
      highlights: [
        "Built multi-page static websites",
        "Improved website SEO by 30% through semantic structure",
        "Collaborated on projects requiring pixel-perfect UI.",
      ],
    },
    {
      id: "css",
      name: "CSS",
      category: "Frontend",
      iconUrl: "",
      problemSolved:
        "Fixed layout inconsistencies across browsers, ensuring seamless rendering in Chrome, Firefox, and Safari.",
      description:
        "CSS is a powerful tool for styling and creating visually engaging web applications. My proficiency in CSS began with foundational lessons in high school, where I first explored its potential during my Computer Science specialization in Mathematics, Computer Science, and Economics. This early exposure laid the groundwork for my advanced knowledge of modern CSS techniques, including responsive design, animations, and layouts like Flexbox and Grid. Over time, I have mastered the art of cross-browser compatibility, ensuring consistent and seamless experiences across diverse platforms. By leveraging CSS3, I have designed interfaces that not only enhance user engagement but also adhere to modern web standards. My expertise in creating visually appealing and functional designs has been a key factor in delivering exceptional user experiences.",
      highlights: [
        "Designed responsive designs that increased user engagement by 40%",
        "Implemented complex animations for better UX.",
      ],
      projects: [
        "IMMovies",
        "Mukingi Secondary School",
        "BrainWave app",
        "IMConnect",
      ],
    },
    {
      id: "sass",
      name: "SASS",
      category: "Frontend",
      iconUrl: "",
      problemSolved:
        "Managed scalable and maintainable CSS architecture for large projects, reducing styling conflicts. Try clicking on ⚙ icon on the top right corner to experience that, where you can toggle between themes.",
      description:
        "SASS is an essential tool in modern web development, allowing for modular and maintainable CSS through features like variables, mixins, and nesting. With extensive experience in SASS, I have streamlined the styling process for large-scale projects by reducing redundancy and ensuring consistency across components. My proficiency in SASS has enabled me to implement complex theming systems and efficiently manage scalable architectures, making it easier to maintain and update codebases over time. This skill has proven invaluable in creating cohesive and flexible designs.",
      highlights: [
        "Reduced code redundancy by 50% through SASS mixins",
        "Created a theme-switching system using SASS variables.",
      ],
      projects: ["Portfolio Website: https://miraclecode-one.vercel.app/"],
    },
    {
      id: "tailwind-css",
      name: "Tailwind CSS",
      category: "Frontend",
      iconUrl: "",
      problemSolved:
        "Eliminated repetitive CSS by integrating Tailwind for consistent UI across the project.",
      description:
        "Tailwind CSS is a utility-first framework that accelerates the development of clean and responsive user interfaces. By using Tailwind, I have drastically reduced development time while maintaining a consistent and scalable design system. Its utility classes allow me to focus on building components efficiently without sacrificing flexibility or creativity. Tailwind has been instrumental in adhering to DRY (Don't Repeat Yourself) principles, enabling me to deliver professional and polished projects that are visually consistent and highly functional.",
      highlights: [
        "Reduced development time by 60% due to Tailwind utility classes",
        "Built components adhering to DRY principles.",
      ],
      projects: [
        "IMMovies",
        "Mukingi Secondary School",
        "BrainWave app",
        "IMConnect",
      ],
    },
    {
      id: "javascript",
      name: "JavaScript",
      category: "Frontend",
      iconUrl: "",
      problemSolved:
        "Resolved UI freezes caused by inefficient loops by implementing asynchronous operations with Promises and async/await.",
      description:
        "JavaScript is at the core of modern web development, and my journey with it is deeply rooted in the inspiration I gained during high school. As part of my specialization in Mathematics, Computer Science, and Economics, I was introduced to programming through Object-Oriented Programming (OOP) and Java. This early exposure sparked my passion for coding and laid the foundation for my advanced understanding of JavaScript. Today, I excel in using ES6+ features, DOM manipulation, and asynchronous programming to build dynamic and interactive web applications. From creating seamless single-page applications (SPAs) to optimizing code performance, my proficiency in JavaScript allows me to craft solutions that deliver exceptional functionality and performance.",
      highlights: [
        "Built dynamic SPAs with seamless data updates",
        "Optimized code performance by reducing execution time by 30%.",
      ],
      projects: [
        "IMMovies",
        "Mukingi Secondary School",
        "BrainWave app",
        "IMConnect",
      ],
    },
    {
      id: "react",
      name: "React.js",
      category: "Frontend",
      iconUrl: "",
      problemSolved:
        "Solved prop drilling issues by integrating Context API, simplifying state management across multiple components.",
      description:
        "React.js is a powerful library for building interactive and scalable user interfaces. With a strong command of React's component-based architecture, I excel at creating reusable, maintainable, and efficient UI components. By utilizing state management tools such as Context API and React hooks, I have developed complex SPAs with seamless user experiences. My approach to React development focuses on performance optimization through techniques like lazy loading and memoization, ensuring applications remain responsive and engaging under heavy loads.",
      highlights: [
        "Developed scalable SPAs using React hooks and Context API",
        "Improved app performance through lazy loading and memoization.",
      ],
      projects: [
        "IMMovies",
        "Mukingi Secondary School",
        "BrainWave app",
        "IMConnect",
      ],
    },

    // Backend Technologies
    {
      id: "nodejs",
      name: "Node.js",
      category: "Backend",
      iconUrl: "",
      problemSolved:
        "Fixed memory leaks by improving garbage collection and optimizing asynchronous operations.",
      description:
        "Node.js is a versatile runtime environment that empowers developers to create fast and scalable server-side applications. My expertise in Node.js includes building RESTful APIs, handling asynchronous operations, and implementing event-driven architectures to optimize performance. By leveraging middleware and caching strategies, I have significantly enhanced API response times and ensured reliable operation for high-traffic applications. Node.js enables me to create robust back-end systems that support complex real-time interactions and seamless integration with front-end interfaces.",
      highlights: [
        "Built RESTful APIs serving 1,000+ requests daily",
        "Optimized API response time by 25% using middleware.",
      ],
      projects: ["IMConnect"],
    },
    {
      id: "expressjs",
      name: "Express.js",
      category: "Backend",
      iconUrl: "",
      problemSolved:
        "Resolved slow API responses by implementing route optimization and proper error handling",
      description:
        "Express.js is a minimalist and flexible framework that simplifies the development of robust server-side applications. With expertise in building RESTful APIs and middleware for logging, authentication, and data validation, I have delivered scalable and maintainable back-end solutions. Express.js enables me to handle routing efficiently, ensuring smooth and optimized API communication. My experience in error handling and route optimization has resolved bottlenecks, improving overall application performance and reliability.",
      highlights: [
        "Developed middleware for logging, authentication, and data validation",
        "Built scalable backend services for e-commerce projects.",
      ],
      projects: ["IMConnect"],
    },

    // Database Technologies
    {
      id: "mongodb",
      name: "MongoDB",
      category: "Database",
      iconUrl: "",
      problemSolved:
        "Resolved performance bottlenecks by implementing aggregation pipelines for data analysis.",
      description:
        "MongoDB is a NoSQL database that provides unparalleled flexibility and scalability for modern applications. With a solid understanding of schema design and CRUD operations, I have developed robust database systems tailored to specific project needs. My expertise includes optimizing queries through indexing and leveraging aggregation pipelines to analyze and process complex datasets. MongoDB empowers me to build data-driven applications that can handle real-time interactions with efficiency and reliability.",
      highlights: [
        "Designed scalable databases for real-time apps",
        "Optimized queries with indexing, reducing query time by 40%.",
      ],
      projects: ["IMConnect"],
    },
    {
      id: "mysql",
      name: "MySQL",
      category: "Database",
      iconUrl: "",
      problemSolved:
        "Eliminated duplicate entries and optimized queries using JOINs and indexing.",
      description:
        "MySQL is a relational database management system that offers robust data organization and querying capabilities. I specialize in designing normalized database schemas, implementing advanced queries, and securing data through role-based access controls. My strong foundation in MySQL began in high school, where I learned its basics during computer science lessons as part of my specialization in Mathematics, Computer Science, and Economics. Building on this early knowledge, I have optimized query performance, eliminated redundancies, and developed efficient database models that enhance application performance and ensure data integrity. MySQL enables me to manage structured data effectively and provide reliable solutions for a variety of use cases.",
      highlights: [
        "Built relational models for user and product data",
        "Secured databases using role-based access control.",
      ],
      projects: ["Academic based projects"],
    },

    // Other Technologies
    {
      id: "socketio",
      name: "Socket.io",
      category: "Other",
      iconUrl: "",
      problemSolved:
        "Resolved connection issues by implementing robust error handling and reconnection strategies.",
      description:
        "Socket.io is an essential library for building real-time communication systems, enabling instant data transfer between clients and servers. With expertise in Socket.io, I have developed live messaging applications, event-driven systems, and real-time updates for various projects. My focus on robust error handling and reconnection strategies ensures seamless user experiences even under challenging network conditions. Socket.io allows me to deliver responsive and engaging applications that foster instant interaction.",
      highlights: [
        "Built real-time messaging apps with zero-latency",
        "Created event-driven systems for live sports scores.",
      ],
      projects: ["IMConnect"],
    },
    {
      id: "git",
      name: "Git",
      category: "Other",
      iconUrl: "",
      problemSolved:
        "Streamlined collaboration by implementing Git flow strategies and proper commit conventions.",
      description:
        "Git is a cornerstone of modern development workflows, facilitating version control and collaboration in team environments. My proficiency in Git includes managing complex branching strategies, resolving merge conflicts, and ensuring seamless integration of code changes. By implementing Git flow conventions and best practices, I have streamlined collaborative development processes, ensuring code quality and minimizing risks during deployment. Git enables me to work efficiently on large-scale projects with distributed teams.",
      highlights: [
        "Managed team workflows with branching strategies",
        "Resolved merge conflicts efficiently in large projects.",
      ],
      projects: [
        "IMMovies",
        "Mukingi Secondary School",
        "BrainWave app",
        "IMConnect",
      ],
    },
  ],

  features: [
    {
      id: "fast-delivery",
      title: "Fast Delivery",
      description: "I deliver quality solutions within the agreed time.",
    },
    {
      id: "problem-solving",
      title: "Problem Solving",
      description: "I love solving problems and turning ideas into reality.",
    },
    {
      id: "user-focused",
      title: "User Focused",
      description: "I build with the end-user in mind for the best experience.",
    },
    {
      id: "clean-code",
      title: "Clean Code",
      description: "I write clean, maintainable and scalable code.",
    },
  ],

  contacts: [
    {
      id: "whatsapp",
      title: "WhatsApp",
      value: "+250794881466",
      href: "https://wa.me/250794881466",
      icon: "whatsapp",
    },
    {
      id: "email",
      title: "Email",
      value: "miracleibanze@gmail.com",
      href: "mailto:miracleibanze@gmail.com",
      icon: "email",
    },
    {
      id: "location",
      title: "Location",
      value: "Kigali, Rwanda",
      href: "https://maps.google.com/?q=Kigali,Rwanda",
      icon: "location",
    },
    {
      id: "github",
      title: "GitHub",
      value: "github.com/miracleibanze",
      href: "https://github.com/miracleibanze",
      icon: "github",
    },
    {
      id: "instagram",
      title: "Instagram",
      value: "@miracle_ibanze",
      href: "https://www.instagram.com/miracle_ibanze/",
      icon: "instagram",
    },
    {
      id: "twitter",
      title: "Twitter",
      value: "@miracle_ibanze",
      href: "https://twitter.com/miracle_ibanze",
      icon: "twitter",
    },
  ],
};
