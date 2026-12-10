import HomePage from "../models/HomePage.js";
import { defaultHomePageSeed } from "../seed/homePageSeedData.js";

const ALLOWED_SECTIONS = [
  "heroData",
  "orbitData",
  "courseData",
  "joinUsData",
  "partnerData",
  "scholarshipData",
  "storiesData",
  "newsEventsData",
];

// Helper: fetches HomePage document, auto-seeding if DB is empty
async function getOrCreateHomePage() {
  let doc = await HomePage.findOne({ slug: "home" });
  if (!doc) {
    doc = await HomePage.create(defaultHomePageSeed);
  }
  return doc;
}

// GET /api/pages/home
export async function getHomePage(req, res, next) {
  try {
    const homePage = await getOrCreateHomePage();
    res.status(200).json({
      success: true,
      data: homePage,
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/pages/home (Full Home Page update from Admin Dashboard)
export async function updateHomePage(req, res, next) {
  try {
    await getOrCreateHomePage();

    const updatePayload = {};
    for (const key of ALLOWED_SECTIONS) {
      if (req.body[key] !== undefined) {
        updatePayload[key] = req.body[key];
      }
    }
    updatePayload.updatedBy = req.body.updatedBy || "Admin";

    const updated = await HomePage.findOneAndUpdate(
      { slug: "home" },
      { $set: updatePayload },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      success: true,
      message: "Home page updated successfully.",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/pages/home/:sectionKey (Single section save from Admin Dashboard)
export async function updateHomePageSection(req, res, next) {
  try {
    const { sectionKey } = req.params;

    if (!ALLOWED_SECTIONS.includes(sectionKey)) {
      return res.status(400).json({
        success: false,
        message: `Invalid section "${sectionKey}". Allowed sections: ${ALLOWED_SECTIONS.join(", ")}`,
      });
    }

    await getOrCreateHomePage();

    const updated = await HomePage.findOneAndUpdate(
      { slug: "home" },
      {
        $set: {
          [sectionKey]: req.body,
          updatedBy: req.headers["x-admin-user"] || "Admin",
        },
      },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      success: true,
      message: `Section "${sectionKey}" updated successfully.`,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/pages/home/reset (Restores factory defaults in Admin Dashboard)
export async function resetHomePage(req, res, next) {
  try {
    await HomePage.deleteOne({ slug: "home" });
    const fresh = await HomePage.create(defaultHomePageSeed);

    res.status(200).json({
      success: true,
      message: "Home page reset to default seed data.",
      data: fresh,
    });
  } catch (error) {
    next(error);
  }
}
