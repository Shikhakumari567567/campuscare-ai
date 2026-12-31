import { Router } from "express";
import Complaint from "../models/Complaint.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.post("/", async (req, res) => {
  try {
    const { title, description, category, location } = req.body;
    if (!title || !description || !category) return res.status(400).json({ message: "Title, description and category are required" });
    const complaint = await Complaint.create({ user: req.user._id, title, description, category, location });
    res.status(201).json(complaint);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.get("/my", async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.get("/", adminOnly, async (req, res) => {
  try {
    const complaints = await Complaint.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(complaints);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.patch("/:id/status", adminOnly, async (req, res) => {
  try {
    const allowed = ["Pending", "In Progress", "Resolved"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid status" });
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).populate("user", "name email");
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.json(complaint);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

export default router;
