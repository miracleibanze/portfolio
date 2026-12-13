import type { PortfolioData } from "@/lib/types";
export const initialPortfolio: PortfolioData = {
  profile: {
    name: "IBANZE Miracle",
    role: "Full-Stack Developer",
    eyebrow: "Frontend & Web Applications",
    description:
      "I build scalable and user-focused web applications that solve real world problems.",
    footerBlurb: "Making digital solutions that make an impact.",
    resumeUrl: "/IBANZE Miracle - Web Developer Resume.pdf",
    portraitUrl: "/profile.png",
  },

  projects: [
    {
      id: "friday-restaurant",
      title: "Friday Restaurant",
      description: "Friday Restaurant | Chicken, Fish & Burgers in Kigali",
      longDescription:
        "Order whole chicken, half chicken, chicken wings, chicken legs, chicken burgers, beef burgers, and whole fish at Friday Restaurant in Kigali, Rwanda. Explore our menu and order online.",
      problemSolved: [
        "Customers in Kigali need a convenient way to explore a restaurant menu and order online.",
        "Friday Restaurant brings chicken, fish, and burgers together in one easy-to-browse online menu.",
      ],
      imageUrl: "https://friday-restaurant.rw/friday-family-feast.jpg",
      projectUrl: "https://friday-restaurant.rw/",
      repositoryUrl: "",
      technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    },
    {
      id: "imboni-learn",
      title: "IMBONI Learn",
      description:
        "IMBONI Learn is an online learning platform designed to help students discover and master new skills effectively.",
      longDescription:
        "IMBONI Learn is an online learning platform that helps students find learning resources and build practical skills. The experience is designed to make it easier to explore courses, stay focused on learning, and access educational content from different devices.",
      problemSolved: [
        "Students had to search across disconnected sources to find useful learning material.",
        "IMBONI Learn brings learning resources together in one accessible platform.",
      ],
      imageUrl: "/IMBONILearn.png",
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
      longDescription:
        "IMConnect is a communication and collaboration platform centered around real-time conversations and media sharing. Its client and server work together to deliver a responsive messaging experience.",
      problemSolved: [
        "Teams and communities needed a direct way to communicate and share media.",
        "IMConnect provides a focused real-time space for those interactions.",
      ],
      imageUrl: "/IMConnectProject.jpg",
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
      longDescription:
        "Duhuze Real Estate is a property discovery platform that presents real estate listings in a clear, responsive interface. It helps visitors explore properties and find relevant information in one place.",
      problemSolved: [
        "Scattered property listings made it difficult to find and compare opportunities.",
        "Duhuze makes property discovery more straightforward for buyers and sellers.",
      ],
      imageUrl: "/DuhuzeProject.png",
      projectUrl: "https://Duhuze.netlify.app/",
      repositoryUrl: "https://github.com/miracleibanze2/Duhuze",
      technologies: ["React.js", "Tailwind CSS", "JavaScript", "Netlify"],
    },
    {
      id: "immovies",
      title: "IMMovies",
      description:
        "IMMovies is a sleek front-end app showcasing movie ideas with responsive design and fast interactions.",
      longDescription:
        "IMMovies is a responsive movie discovery interface that presents film ideas in an easy-to-browse layout with quick, intuitive interactions.",
      problemSolved: [
        "Cluttered movie catalogs can be difficult to scan.",
        "IMMovies helps visitors browse movie ideas through a clean, focused presentation.",
      ],
      imageUrl: "/IMMoviesProject.png",
      projectUrl: "https://immovies.vercel.app/",
      repositoryUrl: "https://github.com/miracleibanze/IMMovies",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
    },
    {
      id: "mukingi-secondary-school",
      title: "Mukingi Secondary School",
      description:
        "E-S Mukingi is a responsive school website presenting news, events, and resources for students and staff.",
      longDescription:
        "E-S Mukingi is a responsive school website that organizes school news, events, and resources for students, staff, and the wider school community.",
      problemSolved: [
        "School updates and resources were spread across disconnected channels.",
        "The website gives the community a central, accessible place to find them.",
      ],
      imageUrl: "/MukingiSSProject.png",
      projectUrl: "https://e-s-mukingi.vercel.app/",
      repositoryUrl: "https://github.com/miracleibanze/E.S.Mukingi",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
    },
    {
      id: "brainwave",
      title: "BrainWave App",
      description:
        "BrainWave is a minimalist front-end app focused on calm productivity through simple design and smooth performance.",
      longDescription:
        "BrainWave is a minimalist productivity experience designed around a calm visual style, clear content, and smooth interactions.",
      problemSolved: [
        "Busy interfaces can add friction to everyday productivity.",
        "BrainWave keeps its interface simple so users can focus on the task at hand.",
      ],
      imageUrl: "/brainwaveProject.png",
      projectUrl: "https://imbrainwave.vercel.app/",
      repositoryUrl: "https://github.com/miracleibanze/Brainwave",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
    },
  ],

  skills: [],
  features: [],
  contacts: [],
};
