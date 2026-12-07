import type { PortfolioData } from "@/lib/types";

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
      id: "imboni-learn",
      title: "IMBONI Learn",
      description:
        "IMBONI Learn is an online learning platform designed to help students discover and master new skills effectively.",
      imageUrl: "/IMBONILearn.png",
      projectUrl: "https://imboni-learn.vercel.app/",
      repositoryUrl: "https://github.com/miracleibanze/IMBONI-Learn",
      technologies: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Vercel"],
    },
    {
      id: "imconnect",
      title: "IMConnect",
      description:
        "IMConnect is a platform designed for seamless communication and collaboration, offering features like real-time messaging and media sharing.",
      imageUrl: "/IMConnectProject.jpg",
      projectUrl: "https://imconnect.netlify.app/",
      repositoryUrl: "https://github.com/miracleibanze/IMConnect-client",
      technologies: ["React.js", "Node.js", "Express.js", "Socket.io", "MongoDB", "Tailwind CSS"],
    },
    {
      id: "duhuze-real-estate",
      title: "Duhuze Real Estate",
      description:
        "Duhuze Real Estate is a platform that connects buyers and sellers of properties, making the process simple and transparent.",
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
