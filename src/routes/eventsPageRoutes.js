import { Router } from "express";
import {
  getEventsPage,
  updateEventsPage,
  updateEventsPageSection,
  resetEventsPage,
} from "../controllers/eventsPageController.js";

const router = Router();

router.get("/", getEventsPage);
router.put("/", updateEventsPage);
router.patch("/:sectionKey", updateEventsPageSection);
router.post("/reset", resetEventsPage);

export default router;
