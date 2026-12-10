export const defaultHomePageSeed = {
  slug: "home",
  heroData: {
    badgeText: "Admissions Open 2026",
    centerImage: {
      url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80",
      alt: "Main Campus Observatory & Courtyard",
      caption: "Main Academic Campus • Est. 1996",
    },
    galleryImages: [
      {
        id: "hero-img-1",
        url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
        alt: "Main Campus Observatory & Courtyard",
        caption: "Main Academic Campus • Est. 1996",
      },
      {
        id: "hero-img-2",
        url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
        alt: "Innovation & Computing Research Wing",
        caption: "AI & Robotics Innovation Hub",
      },
      {
        id: "hero-img-3",
        url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
        alt: "International Graduation Convocation",
        caption: "Global Partner Convocation Ceremony",
      },
    ],
    leftContent: {
      heading: "Academic Excellence in Orbit",
      description:
        "Internationally recognized degrees in Computing, Artificial Intelligence, and Global Business engineered for tomorrow's innovators.",
      ctaLabel: "Explore Courses",
      ctaLink: "/academics",
    },
    rightContent: {
      heading: "Launch Your Global Career",
      description:
        "Hands-on industry labs, merit scholarships, and global university partnerships that turn ambitious students into industry-ready leaders.",
      ctaLabel: "Apply Now",
      ctaLink: "/admissions",
    },
  },
  orbitData: {
    eyebrow: "Campus Chronicles",
    titlePrefix: "The",
    titleHighlight: "CAMPUS",
    titleSuffix: "EXPERIENCE",
    subtitle:
      "A school journey transcends classrooms and lecture halls. Explore our student-led festivals, hackathons, and campus milestones throughout the academic year.",
    viewAllLabel: "View All Events",
    viewAllLink: "/events",
    posts: [
      {
        id: "1",
        date: "May 14, 2026",
        title: "Annual Cultural Jatra",
        excerpt:
          "A vibrant celebration of heritage, traditional music, student performances, and local culinary stalls across the main courtyard.",
        image:
          "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
        slug: "/events/annual-cultural-jatra",
        orbitTag: "Culture",
      },
      {
        id: "2",
        date: "May 22, 2026",
        title: "Spring Color Festival",
        excerpt:
          "An unforgettable afternoon filled with colors, live student bands, outdoor games, and campus-wide camaraderie.",
        image:
          "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
        slug: "/events/spring-color-festival",
        orbitTag: "Community",
      },
      {
        id: "3",
        date: "June 05, 2026",
        title: "Inter-House Tech & Science Expo",
        excerpt:
          "Students showcase robotics prototypes, AI applications, and sustainable engineering projects to faculty and guest judges.",
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
        slug: "/events/tech-science-expo",
        orbitTag: "Innovation",
      },
    ],
  },
  courseData: {
    title: "Our Course",
    subtitle:
      "Our institution provides comprehensive undergraduate & postgraduate programmes designed to build industry-ready graduates with strong academic foundations and hands-on skills.",
    viewAllLabel: "View All",
    viewAllLink: "/academics",
    levels: [
      {
        id: "high-school",
        label: "A-Level / +2",
        streams: [
          {
            id: "all-streams",
            label: "All Streams",
            courses: [
              {
                id: "hs-1",
                prefix: "Cambridge",
                title: "Science Stream",
                subtitle: "Physics, Chemistry, Mathematics & Computer Science",
                accentColor: "rose",
                slug: "/academics/science-stream",
              },
              {
                id: "hs-2",
                prefix: "Cambridge",
                title: "Non-Science & Management",
                subtitle: "Economics, Accounting, Business & Mathematics",
                accentColor: "amber",
                slug: "/academics/management-stream",
              },
            ],
          },
        ],
      },
      {
        id: "bachelors",
        label: "Bachelors",
        streams: [
          {
            id: "it-degree",
            label: "IT Degree",
            courses: [
              {
                id: "bsc-1",
                prefix: "Bachelor in",
                title: "Computing",
                subtitle: "BSc (Hons) Computing",
                accentColor: "rose",
                slug: "/academics/computing",
              },
              {
                id: "bsc-2",
                prefix: "Bachelor in",
                title: "Computer Networking and IT Security",
                subtitle: "BSc (Hons) Computer Networking and IT Security",
                accentColor: "amber",
                slug: "/academics/networking-security",
              },
              {
                id: "bsc-3",
                prefix: "Bachelor in",
                title: "Multimedia Technologies",
                subtitle: "BSc (Hons) Multimedia Technologies",
                accentColor: "emerald",
                slug: "/academics/multimedia",
              },
              {
                id: "bsc-4",
                prefix: "Bachelor in",
                title: "Artificial Intelligence",
                subtitle: "BSc (Hons) Computing with Artificial Intelligence",
                accentColor: "sky",
                slug: "/academics/artificial-intelligence",
              },
            ],
          },
        ],
      },
    ],
  },
  joinUsData: {
    heading: "Become Industry Ready",
    buttonLabel: "Join Us",
    buttonLink: "/admissions",
    subtext: "Step into our academic universe for the 2026 intake.",
  },
  partnerData: {
    eyebrow: "Global Academic Alliance",
    title: "Our University Partner",
    description:
      "Delivering internationally accredited British undergraduate and postgraduate degrees with global mobility.",
    partners: [
      {
        id: "london-met",
        tabLabel: "London Metropolitan University",
        name: "London Metropolitan University",
        subLabel: "United Kingdom • Official Academic Partner",
        logoUrl:
          "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=400&q=80",
        secondaryBadge: "UK QAA Accredited",
        rankings: [
          {
            id: "rk-1",
            metric: "Top 10",
            description: "UK University for Teaching Quality",
            highlight: true,
          },
          {
            id: "rk-2",
            metric: "95%",
            description: "Graduate Employability Within 6 Months",
            highlight: false,
          },
        ],
        footnote: "*Based on UK Higher Education Statistics Agency benchmarks.",
        links: [
          {
            id: "lnk-1",
            label: "Explore Partnership",
            url: "/academics",
          },
        ],
        campusImage:
          "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80",
      },
    ],
  },
  scholarshipData: {
    eyebrow: "Merit & Financial Aid",
    titleBold: "Scholarship",
    titleLight: "Opportunities",
    subtitle:
      "Rewarding academic excellence, leadership potential, and innovation across every intake.",
    summaryBullets: [
      "Up to 100% tuition fee waivers for top national board and A-Level achievers.",
      "Dedicated Women in STEM & Innovation fellowships.",
      "Need-based financial aid grants reviewed each academic semester.",
    ],
    programs: [
      {
        id: "sch-1",
        title: "Chancellor's Merit Scholarship",
        subtitle: "For outstanding academic achievers",
        badge: "Up to 100% Waiver",
        ctaLabel: "Apply for Merit Aid",
        ctaLink: "/admissions",
        benefits: [
          { id: "b-1", icon: "tuition", label: "Full Tuition Coverage" },
          { id: "b-2", icon: "merit", label: "Research Mentorship" },
        ],
      },
    ],
  },
  storiesData: {
    eyebrow: "Scholars in Orbit",
    title: "Scholarship Stories",
    subtitle:
      "Meet the scholars turning academic support into real-world breakthroughs.",
    stories: [
      {
        id: "st-1",
        name: "Aarav Shrestha",
        scholarshipTag: "100% Merit Scholar",
        program: "BSc (Hons) Artificial Intelligence",
        image:
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
        quote:
          "The Chancellor's Scholarship allowed me to focus entirely on my AI research lab projects and represent our campus internationally.",
      },
    ],
  },
  newsEventsData: {
    eyebrow: "Campus Dispatch",
    titlePrefix: "News &",
    titleHighlight: "Events",
    subtitle:
      "Latest highlights, student breakthroughs, and upcoming campus milestones.",
    viewAllLabel: "View All News & Events",
    viewAllLink: "/events",
    items: [
      {
        id: "ne-1",
        date: "Nov 25, 2026",
        category: "Campus Life",
        title: "Why Global Exposure Matters For Students",
        excerpt:
          "Discover how our students gain international exposure before graduation through exchange programmes and global hackathons.",
        image:
          "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
        slug: "/events",
      },
    ],
  },
};
