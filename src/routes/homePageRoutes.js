import { Router } from "express";
import {
  getHomePage,
  updateHomePage,
  updateHomePageSection,
  resetHomePage,
} from "../controllers/homePageController.js";

const router = Router();

router.get("/", getHomePage);
router.put("/", updateHomePage);
router.patch("/:sectionKey", updateHomePageSection);
router.post("/reset", resetHomePage);

export default router;
