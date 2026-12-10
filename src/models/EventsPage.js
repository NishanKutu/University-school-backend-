import mongoose from "mongoose";

const eventItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    slug: { type: String, default: "" },
    category: { type: String, default: "Campus Life" },
    date: { type: String, required: true },
    time: { type: String, default: "10:00 AM" },
    location: { type: String, default: "Main Observatory Auditorium" },
    image: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: { type: String, default: "" },
    featured: { type: Boolean, default: false },
  },
  { _id: false },
);

const eventsPageSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      default: "events",
      unique: true,
      immutable: true,
    },
    heroData: {
      eyebrow: { type: String, default: "Campus Chronicles & Dispatch" },
      titleHighlight: { type: String, default: "Find" },
      titleMain: {
        type: String,
        default: "news & events happening in our campus.",
      },
      subtitle: {
        type: String,
        default:
          "Our institution focuses on providing quality education to its students by not just learning from industry experts, but also thriving through vibrant extra-curricular milestones.",
      },
      scrollHint: {
        type: String,
        default: "Scroll to Explore the News Tornado",
      },
      backgroundImage: { type: String, default: "" },
      featuredStat: {
        value: { type: String, default: "40+" },
        label: { type: String, default: "Annual Campus Events & Showcases" },
      },
    },
    eventsList: [eventItemSchema],
  },
  { timestamps: true },
);

const EventsPage = mongoose.model("EventsPage", eventsPageSchema);

export default EventsPage;
