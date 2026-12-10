import ContactPage from "../models/ContactPage.js";
import ContactInquiry from "../models/ContactInquiry.js";
import { contactPageSeedData } from "../seed/contactPageSeedData.js";

const ALLOWED_SECTIONS = [
  "header",
  "contactChannels",
  "formConfig",
  "formFields",
  "mapConfig",
];

async function getOrCreateContactDoc() {
  let doc = await ContactPage.findOne({ slug: "contact" });
  if (!doc) {
    doc = await ContactPage.create(contactPageSeedData);
  }
  return doc;
}

// GET /api/pages/contact
export async function getContactPage(req, res, next) {
  try {
    const doc = await getOrCreateContactDoc();
    res.status(200).json({ success: true, data: doc });
  } catch (error) {
    next(error);
  }
}

// PUT /api/pages/contact
export async function updateContactPage(req, res, next) {
  try {
    const doc = await getOrCreateContactDoc();
    for (const key of ALLOWED_SECTIONS) {
      if (req.body[key] !== undefined) {
        doc[key] = req.body[key];
      }
    }
    await doc.save();
    res.status(200).json({
      success: true,
      message: "Contact page updated successfully.",
      data: doc,
    });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/pages/contact/:sectionKey
export async function updateContactPageSection(req, res, next) {
  try {
    const { sectionKey } = req.params;
    if (!ALLOWED_SECTIONS.includes(sectionKey)) {
      return res.status(400).json({
        success: false,
        message: `Invalid section key "${sectionKey}". Allowed: ${ALLOWED_SECTIONS.join(", ")}`,
      });
    }

    const doc = await getOrCreateContactDoc();
    doc[sectionKey] = req.body;
    await doc.save();

    res.status(200).json({
      success: true,
      message: `Saved "${sectionKey}" successfully!`,
      data: doc,
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/pages/contact/reset
export async function resetContactPage(req, res, next) {
  try {
    await ContactPage.deleteMany({ slug: "contact" });
    const fresh = await ContactPage.create(contactPageSeedData);
    res.status(200).json({
      success: true,
      message: "Contact page restored to default seed data.",
      data: fresh,
    });
  } catch (error) {
    next(error);
  }
}

/* ============================================================================
   PUBLIC INQUIRY SUBMISSION & ADMIN INBOX HANDLERS
   ============================================================================ */

// POST /api/pages/contact/inquiries
export async function submitContactInquiry(req, res, next) {
  try {
    const payload = req.body;
    if (
      !payload ||
      typeof payload !== "object" ||
      Object.keys(payload).length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Inquiry form payload cannot be empty.",
      });
    }

    const created = await ContactInquiry.create({
      formData: payload,
      status: "new",
    });

    res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully.",
      data: created,
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/pages/contact/inquiries
export async function listContactInquiries(req, res, next) {
  try {
    const items = await ContactInquiry.find()
      .sort({ createdAt: -1 })
      .limit(200);
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/pages/contact/inquiries/:id
export async function updateContactInquiryStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!["new", "reviewed", "resolved"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be 'new', 'reviewed', or 'resolved'.",
      });
    }

    const updated = await ContactInquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );
    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Inquiry not found." });
    }

    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/pages/contact/inquiries/:id
export async function deleteContactInquiry(req, res, next) {
  try {
    await ContactInquiry.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Inquiry deleted." });
  } catch (error) {
    next(error);
  }
}
