import mongoose from "mongoose";

const contactChannelSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    icon: { type: String, default: "location" }, // location | phone | email | hours | campus
    label: { type: String, required: true },
    value: { type: String, required: true },
    href: { type: String, default: "" },
    subtext: { type: String, default: "" },
  },
  { _id: false },
);

const formFieldSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    label: { type: String, required: true },
    type: { type: String, default: "text" }, // text | email | tel | select | textarea | checkbox | date | number
    placeholder: { type: String, default: "" },
    colSpan: { type: String, default: "half" }, // half | full
    required: { type: Boolean, default: false },
    enabled: { type: Boolean, default: true },
    rows: { type: Number, default: 4 },
    defaultValue: { type: mongoose.Schema.Types.Mixed, default: "" },
    options: [{ type: mongoose.Schema.Types.Mixed }], // strings or { label, value }
  },
  { _id: false },
);

const landmarkSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    label: { type: String, required: true },
    distance: { type: String, default: "" },
  },
  { _id: false },
);

const contactPageSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      default: "contact",
      unique: true,
      immutable: true,
    },
    header: {
      eyebrow: { type: String, default: "Connect With Stellar Academy" },
      titlePrefix: { type: String, default: "Start Your" },
      titleHighlight: { type: String, default: "Academic Journey" },
      subtitle: {
        type: String,
        default:
          "Have questions about admissions, scholarships, or campus tours? Reach out directly to our student advisory team.",
      },
    },
    contactChannels: [contactChannelSchema],
    formConfig: {
      badge: { type: String, default: "Direct Dispatch" },
      heading: { type: String, default: "Send Us a Message" },
      description: {
        type: String,
        default:
          "Complete the inquiry form below and an advisor will respond within one working day.",
      },
      submitLabel: { type: String, default: "Send Message" },
      successTitle: { type: String, default: "Message Received!" },
      successMessage: {
        type: String,
        default:
          "Thank you for reaching out. Our admissions and campus support team will get back to you within one working day.",
      },
      resetLabel: { type: String, default: "Send Another Inquiry" },
    },
    formFields: [formFieldSchema],
    mapConfig: {
      eyebrow: { type: String, default: "Campus Coordinates" },
      title: { type: String, default: "Locate Our Campus" },
      subtitle: {
        type: String,
        default:
          "Visit our main academic observatory and innovation labs in the heart of Kathmandu Valley.",
      },
      campusName: { type: String, default: "Main Academic Campus" },
      address: {
        type: String,
        default: "Madhyapur Thimi, Bhaktapur / Kathmandu Valley, Nepal",
      },
      lat: { type: Number, default: 27.6788 },
      lng: { type: Number, default: 85.3806 },
      zoom: { type: Number, default: 15 },
      embedUrl: { type: String, default: "" },
      directionsLabel: { type: String, default: "Get Directions" },
      landmarks: [landmarkSchema],
    },
  },
  { timestamps: true },
);

const ContactPage = mongoose.model("ContactPage", contactPageSchema);

export default ContactPage;
