import { Router } from "express";
import {
  getContactPage,
  updateContactPage,
  updateContactPageSection,
  resetContactPage,
  submitContactInquiry,
  listContactInquiries,
  updateContactInquiryStatus,
  deleteContactInquiry,
} from "../controllers/contactPageController.js";

const router = Router();

// Inquiries Inbox Routes (placed before /:sectionKey)
router.get("/inquiries", listContactInquiries);
router.post("/inquiries", submitContactInquiry);
router.patch("/inquiries/:id", updateContactInquiryStatus);
router.delete("/inquiries/:id", deleteContactInquiry);

// Contact Page CMS Routes
router.get("/", getContactPage);
router.put("/", updateContactPage);
router.post("/reset", resetContactPage);
router.patch("/:sectionKey", updateContactPageSection);

export default router;
