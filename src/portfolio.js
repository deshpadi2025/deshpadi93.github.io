/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};
const greeting = {
  username: "Aditya Deshpande",
  title: "Hi, I'm Aditya ",
  subTitle: emoji(
    "Senior Staff Software Engineer with 10+ years of experience designing and building scalable enterprise backend systems for global product-based organizations including IBM Research Labs. Specialized in Java, Spring Boot, Microservices, Distributed Systems, System Design, Kafka and AWS."
  ),
 
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/deshpadi93",
  gmail: "deshpadi93@gmail.com",
  display: true
};

// Skills Section

const skillsSection = {
  title: "What I Do",

  subTitle:
    "Senior Backend Engineer specializing in Distributed Systems, System Design, Scalable Architecture, Java, Spring Boot, Microservices, Kafka and AWS.",

  skills: [
    emoji(
      "⚡ Design scalable distributed systems and enterprise backend architectures."
    ),
    emoji(
      "⚡ Build high-performance Java & Spring Boot microservices using event-driven architecture with Kafka."
    ),
    emoji(
      "⚡ Design low-latency, fault-tolerant and highly available systems using System Design principles."
    ),
    emoji(
      "⚡ Lead Java modernization, Java 17 migrations, performance optimization and cloud adoption initiatives."
    ),
    emoji(
      "⚡ Architect cloud-native applications using AWS, Docker, Kubernetes, Redis and CI/CD pipelines."
    )
  ],


  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

softwareSkills: [
  {
    skillName: "Java",
    fontAwesomeClassname: "fab fa-java"
  },
  {
    skillName: "Data Structures & Algorithms",
    fontAwesomeClassname: "fas fa-project-diagram"
  },
  {
    skillName: "System Design",
    fontAwesomeClassname: "fas fa-sitemap"
  },
  {
    skillName: "Distributed Systems",
    fontAwesomeClassname: "fas fa-network-wired"
  },
  {
    skillName: "Scalable Architecture",
    fontAwesomeClassname: "fas fa-building"
  },
  {
    skillName: "Spring Boot",
    fontAwesomeClassname: "fas fa-leaf"
  },
  {
    skillName: "Microservices",
    fontAwesomeClassname: "fas fa-cubes"
  },
  {
    skillName: "Kafka",
    fontAwesomeClassname: "fas fa-stream"
  },
  {
    skillName: "AWS",
    fontAwesomeClassname: "fab fa-aws"
  },
  {
    skillName: "Docker",
    fontAwesomeClassname: "fab fa-docker"
  },
  {
    skillName: "Kubernetes",
    fontAwesomeClassname: "fas fa-dharmachakra"
  },
  {
    skillName: "Redis",
    fontAwesomeClassname: "fas fa-database"
  },
  {
    skillName: "SQL",
    fontAwesomeClassname: "fas fa-database"
  },
  {
    skillName: "REST APIs",
    fontAwesomeClassname: "fas fa-exchange-alt"
  },
  {
    skillName: "Multi-threading",
    fontAwesomeClassname: "fas fa-tasks"
  },
  {
    skillName: "OAuth2",
    fontAwesomeClassname: "fas fa-user-shield"
  },
  {
    skillName: "Git",
    fontAwesomeClassname: "fab fa-git-alt"
  },
  {
    skillName: "Jenkins",
    fontAwesomeClassname: "fab fa-jenkins"
  }
],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Walchand Institute of Technology",
      logo: require("./assets/images/fevicon.png"),
      subHeader: "Bachelor of Engineering (Computer Science)",
      duration: "June 2010 - May 2014",
      desc:
        "Completed Bachelor of Engineering in Computer Science with a strong foundation in Software Engineering, Data Structures & Algorithms, Database Management Systems and Object-Oriented Programming.",
      descBullets: [
        "Strong foundation in Data Structures & Algorithms.",
        "Focused on Java programming, problem solving and software engineering."
      ]
    }
  ]
};

// Your top proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Java & Backend Development",
      progressPercentage: "95%"
    },
    {
      Stack: "Data Structures & Algorithms",
      progressPercentage: "92%"
    },
    {
      Stack: "System Design",
      progressPercentage: "92%"
    },
    {
      Stack: "Distributed Systems",
      progressPercentage: "90%"
    },
    {
      Stack: "Scalable Architecture",
      progressPercentage: "90%"
    },
    {
      Stack: "Microservices",
      progressPercentage: "95%"
    },
    {
      Stack: "Cloud (AWS, Docker & Kubernetes)",
      progressPercentage: "88%"
    }
  ],
  displayCodersrank: false
};
// Work experience section
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Principal Software Engineer",
	  company: "Tier-1 Product-Based Organization",
      companylogo: require("./assets/images/prod.png"), // Add later
      date: "Aug 2023 – Present",
      desc: "Designing and developing scalable enterprise backend systems for ProSource, a global Oil & Gas platform.",
      descBullets: [
        "Built distributed microservices using Java, Spring Boot and Kafka.",
        "Reduced API latency from 12 seconds to 700 milliseconds through caching, concurrency and performance optimization.",
        "Led Java 17 migration by upgrading 300+ libraries across enterprise applications.",
        "Designed distributed job scheduler improving processing efficiency by 70%.",
        "Implemented OAuth2 security and contributed to scalable system architecture."
      ]
    },
    {
      role: "Senior Staff Software Engineer",
      company: "IBM",
      companylogo: require("./assets/images/ibm.png"), // Add later
      date: "Apr 2022 – Jul 2023",
      desc: "Developed secure enterprise backend services for IBM Z Security & Compliance Center.",
      descBullets: [
        "Designed Spring Boot microservices and Kafka-based event-driven systems.",
        "Led monolith to microservices migration improving scalability and maintainability.",
        "Applied distributed system design and performance optimization techniques.",
        "Improved platform reliability through caching and database optimization."
      ]
    },
    {
      role: "Technical Lead",
      company: "HCL Technologies",
      companylogo: require("./assets/images/hcl.png"), // Add later
      date: "Nov 2020 – Nov 2021",
      desc: "Architected cloud-native backend services for enterprise applications.",
      descBullets: [
        "Designed scalable microservices using Spring Boot.",
        "Built cloud-native applications using AWS, Docker and Kubernetes.",
        "Implemented OAuth2 based authentication and role-based access control.",
        "Led architecture discussions and mentored development teams."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */
const openSource = {
  showGithubProfile: true, // Set true or false to show Github profile
  display: true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Featured Enterprise Projects",
  subtitle:
    "Scalable enterprise platforms, distributed systems and cloud-native applications delivered for global product-based organizations.",

  projects: [
    {
      image: require("./assets/images/prosourceLogo.png"), // Add later
      projectName: "Oil & Gas Enterprise Platform",
      projectDesc:
        "Designed and developed scalable backend services for a global Oil & Gas platform using Java, Spring Boot, Microservices, Kafka and AWS. Improved API performance from 12 seconds to under 700 milliseconds through caching and performance optimization.",
      footerLink: [
        {
          name: "Enterprise Project",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/zsccLogo.png"), // Add later
      projectName: "IBM Z Security & Compliance Center",
      projectDesc:
        "Developed enterprise-grade microservices for IBM's security and compliance platform. Designed scalable backend services, implemented event-driven architecture and contributed to system modernization.",
      footerLink: [
        {
          name: "Enterprise Project",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/migrationLogo.png"), // Add later
      projectName: "Java 17 Enterprise Migration",
      projectDesc:
        "Led modernization of large enterprise applications by migrating hundreds of third-party libraries to Java 17. Improved maintainability, security and long-term platform stability.",
      footerLink: [
        {
          name: "Architecture Project",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/schedulerLogo.png"), // Add later
      projectName: "Distributed Job Scheduler",
      projectDesc:
        "Designed a distributed task scheduling framework supporting concurrent execution, retries, monitoring and fault tolerance, reducing processing time by over 70%.",
      footerLink: [
        {
          name: "System Design Project",
          url: "#"
        }
      ]
    }
  ],

  display: true
};

// Achievement Section
// Include certificates, talks etc
const achievementSection = {
  title: emoji("Achievements & Certifications 🏆"),
  subtitle:
    "Professional awards, certifications and engineering accomplishments across enterprise software, cloud architecture and large-scale platform modernization.",

  achievementsCards: [
    {
      title: "🏆 Innovista Winner 2024",
      subtitle:
        "Winner of Innovista 2024 for the 'Subsurface Conversation with AI' innovation, enabling engineers to interact with Oil & Gas field data using conversational AI to improve productivity and decision making.",
      image: require("./assets/images/i2.png"),
      imageAlt: "Innovista Award",
      footerLink: [
        {
          name: "Innovation Award",
          url: "#"
        }
      ]
    },

    {
      title: "☁ AWS Certified Solutions Architect – Associate",
      subtitle:
        "AWS Certified Solutions Architect with expertise in designing scalable, secure, highly available and cloud-native enterprise applications on AWS.",
      image: require("./assets/images/awsLogo.png"),
      imageAlt: "AWS Certification",
      footerLink: [
        {
          name: "AWS Certificate",
          url: "#"
        }
      ]
    },

    {
      title: "🥇 O2 Award – Technical Excellence",
      subtitle:
        "Recognized with the O2 Award for technical excellence and architecture leadership in successfully driving a large-scale Enterprise & Production platform migration from architecture, design and implementation perspectives.",
      image: require("./assets/images/o2.png"),
      imageAlt: "O2 Award",
      footerLink: [
        {
          name: "Technical Excellence",
          url: "#"
        }
      ]
    },

    {
      title: "🚀 Enterprise Platform Modernization",
      subtitle:
        "Led Java 17 modernization, enterprise architecture improvements, distributed systems design and performance optimization initiatives across global product-based organizations.",
      image: require("./assets/images/E2.png"),
      imageAlt: "Architecture",
      footerLink: [
        {
          name: "Architecture Leadership",
          url: "#"
        }
      ]
    }
  ],

  display: true
};

// Blogs Section

const blogSection = {
  title: "Technical Articles & Newsletters",
  subtitle:
    "Sharing knowledge through technical articles, engineering newsletters and architecture best practices on backend engineering, distributed systems and cloud-native application development.",

  displayMediumBlogs: false,

  blogs: [
    {
      url: "#",
      title: "Distributed Cache System Design – A Practical Guide",
      description:
        "An engineering deep dive into designing scalable distributed caching systems using Redis, cache-aside patterns, cache invalidation strategies, consistency models and performance optimization for enterprise applications."
    },
    {
      url: "#",
      title: "SAGA Design Pattern in a Nutshell",
      description:
        "A practical guide to implementing the SAGA pattern in microservices architecture, covering distributed transactions, orchestration vs choreography, compensation logic and real-world enterprise use cases."
    }
  ],

  display: true
};
// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91 9373333824",
  email_address: "deshpadi93@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
