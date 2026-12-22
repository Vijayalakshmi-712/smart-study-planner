import { Router } from "express";
import StudySession from "../models/StudySession.js";
import auth from "../middleware/auth.js";

const router = Router();
router.use(auth);

// All queries include req.userId, so users can only access their own sessions.
router.get("/", async (req, res, next) => {
  try {
    const sessions = await StudySession.find({ user: req.userId }).sort({ studyDate: 1, reminderTime: 1 });
    res.json(sessions);
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const { subject, topic, studyDate, duration, reminderTime } = req.body;
    if (!subject?.trim() || !topic?.trim() || !studyDate || !reminderTime ||
        !Number.isFinite(Number(duration)) || Number(duration) <= 0)
      return res.status(400).json({ message: "Enter all fields. Duration must be greater than zero." });
    const session = await StudySession.create({
      subject, topic, studyDate, duration: Number(duration), reminderTime, user: req.userId
    });
    res.status(201).json(session);
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const session = await StudySession.findOne({ _id: req.params.id, user: req.userId });
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) { next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    const allowed = ["subject", "topic", "studyDate", "duration", "reminderTime", "status"];
    const update = {};
    for (const key of allowed) if (req.body[key] !== undefined) update[key] = req.body[key];
    if (update.duration !== undefined && Number(update.duration) <= 0)
      return res.status(400).json({ message: "Duration must be greater than zero" });
    if (update.duration !== undefined) update.duration = Number(update.duration);
    const session = await StudySession.findOneAndUpdate(
      { _id: req.params.id, user: req.userId }, update, { new: true, runValidators: true }
    );
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) { next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const session = await StudySession.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json({ message: "Session deleted" });
  } catch (err) { next(err); }
});

export default router;