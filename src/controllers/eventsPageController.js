import EventsPage from "../models/EventsPage.js";
import { eventsPageSeedData } from "../seed/eventsPageSeedData.js";

const ALLOWED_SECTIONS = ["heroData", "eventsList"];

async function getOrCreateEventsDoc() {
  let doc = await EventsPage.findOne({ slug: "events" });
  if (!doc) {
    doc = await EventsPage.create(eventsPageSeedData);
  }
  return doc;
}

// GET /api/pages/events
export async function getEventsPage(req, res, next) {
  try {
    const doc = await getOrCreateEventsDoc();
    res.status(200).json({ success: true, data: doc });
  } catch (error) {
    next(error);
  }
}

// PUT /api/pages/events
export async function updateEventsPage(req, res, next) {
  try {
    const doc = await getOrCreateEventsDoc();
    for (const key of ALLOWED_SECTIONS) {
      if (req.body[key] !== undefined) {
        doc[key] = req.body[key];
      }
    }
    await doc.save();
    res.status(200).json({
      success: true,
      message: "Events & News page updated successfully.",
      data: doc,
    });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/pages/events/:sectionKey
export async function updateEventsPageSection(req, res, next) {
  try {
    const { sectionKey } = req.params;
    if (!ALLOWED_SECTIONS.includes(sectionKey)) {
      return res.status(400).json({
        success: false,
        message: `Invalid section key "${sectionKey}". Allowed: ${ALLOWED_SECTIONS.join(", ")}`,
      });
    }

    const doc = await getOrCreateEventsDoc();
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

// POST /api/pages/events/reset
export async function resetEventsPage(req, res, next) {
  try {
    await EventsPage.deleteMany({ slug: "events" });
    const fresh = await EventsPage.create(eventsPageSeedData);
    res.status(200).json({
      success: true,
      message: "Events & News page restored to default seed data.",
      data: fresh,
    });
  } catch (error) {
    next(error);
  }
}
