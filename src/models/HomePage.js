import mongoose from "mongoose";

const homePageSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      default: "home",
      unique: true,
      immutable: true,
    },

    // 1. HeroSection
    heroData: {
      badgeText: { type: String, default: "Admissions Open 2026" },
      centerImage: {
        url: { type: String, required: true },
        alt: { type: String, default: "Campus Landmark" },
        caption: { type: String, default: "" },
      },
      galleryImages: [
        {
          id: String,
          url: { type: String, required: true },
          alt: { type: String, default: "Campus Showcase" },
          caption: { type: String, default: "" },
        },
      ],
      leftContent: {
        heading: { type: String, required: true },
        description: { type: String, required: true },
        ctaLabel: { type: String, default: "Explore Programmes" },
        ctaLink: { type: String, default: "/academics" },
      },
      rightContent: {
        heading: { type: String, required: true },
        description: { type: String, required: true },
        ctaLabel: { type: String, default: "Apply Now" },
        ctaLink: { type: String, default: "/admissions" },
      },
    },

    // 2. CampusOrbitSection
    orbitData: {
      eyebrow: { type: String, default: "Campus Chronicles" },
      titlePrefix: { type: String, default: "The" },
      titleHighlight: { type: String, default: "CAMPUS" },
      titleSuffix: { type: String, default: "EXPERIENCE" },
      subtitle: { type: String, default: "" },
      viewAllLabel: { type: String, default: "View All Events" },
      viewAllLink: { type: String, default: "/events" },
      posts: [
        {
          id: String,
          date: String,
          title: String,
          excerpt: String,
          image: String,
          slug: String,
          orbitTag: String,
        },
      ],
    },

    // 3. OurCourseSection
    courseData: {
      title: { type: String, default: "Our Course" },
      subtitle: { type: String, default: "" },
      viewAllLabel: { type: String, default: "View All" },
      viewAllLink: { type: String, default: "/academics" },
      levels: [
        {
          id: String,
          label: String,
          streams: [
            {
              id: String,
              label: String,
              courses: [
                {
                  id: String,
                  prefix: String,
                  title: String,
                  subtitle: String,
                  accentColor: {
                    type: String,
                    enum: ["rose", "amber", "emerald", "sky"],
                    default: "sky",
                  },
                  slug: String,
                },
              ],
            },
          ],
        },
      ],
    },

    // 4. JoinUsSection
    joinUsData: {
      heading: { type: String, default: "Become Industry Ready" },
      buttonLabel: { type: String, default: "Join Us" },
      buttonLink: { type: String, default: "/admissions" },
      subtext: { type: String, default: "" },
    },

    // 5. PartnerSection
    partnerData: {
      eyebrow: { type: String, default: "Global Academic Alliance" },
      title: { type: String, default: "Our University Partner" },
      description: { type: String, default: "" },
      partners: [
        {
          id: String,
          tabLabel: String,
          name: String,
          subLabel: String,
          logoUrl: String,
          secondaryBadge: String,
          rankings: [
            {
              id: String,
              metric: String,
              description: String,
              highlight: { type: Boolean, default: false },
            },
          ],
          footnote: String,
          links: [
            {
              id: String,
              label: String,
              url: String,
            },
          ],
          campusImage: String,
        },
      ],
    },

    // 6. ScholarshipSection
    scholarshipData: {
      eyebrow: { type: String, default: "Merit & Financial Aid" },
      titleBold: { type: String, default: "Scholarship" },
      titleLight: { type: String, default: "Programmes" },
      subtitle: { type: String, default: "" },
      summaryBullets: [{ type: String }],
      viewAllLabel: { type: String, default: "Learn More" },
      viewAllLink: { type: String, default: "/scholarship-programs" },
      programs: [
        {
          id: String,
          tag: String,
          badges: [
            {
              id: String,
              label: String,
              tone: { type: String, default: "amber" },
            },
          ],
          badgeTop: String,
          badgeMain: String,
          badgeSub: String,
          logoUrl: String,
          title: String,
          subtitle: String,
          description: String,
          highlightText: String,
          benefits: [
            {
              id: String,
              icon: String,
              label: String,
            },
          ],
          ctaLabel: String,
          ctaLink: String,
        },
      ],
    },

    // 7. ScholarshipStoriesSection
    storiesData: {
      eyebrow: { type: String, default: "Scholars in Orbit" },
      title: { type: String, default: "Scholarship Stories" },
      subtitle: { type: String, default: "" },
      viewAllLabel: { type: String, default: "View More Stories" },
      viewAllLink: { type: String, default: "/scholarship-stories" },
      stories: [
        {
          id: String,
          name: String,
          scholarshipTag: String,
          program: String,
          image: String,
          quote: String,
        },
      ],
    },

    // 8. NewsEventsSection
    newsEventsData: {
      eyebrow: { type: String, default: "Campus Dispatch" },
      titlePrefix: { type: String, default: "News &" },
      titleHighlight: { type: String, default: "Events" },
      subtitle: { type: String, default: "" },
      viewAllLabel: { type: String, default: "Explore All Stories" },
      viewAllLink: { type: String, default: "/events" },
      items: [
        {
          id: String,
          date: String,
          category: String,
          title: String,
          excerpt: String,
          image: String,
          slug: String,
        },
      ],
    },

    updatedBy: {
      type: String,
      default: "System Seed",
    },
  },
  { timestamps: true },
);

const HomePage = mongoose.model("HomePage", homePageSchema);
export default HomePage;
