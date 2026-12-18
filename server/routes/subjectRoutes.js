
const express = require("express");
const router = express.Router();

const subjectController = require("../controllers/subjectController");
const protect = require("../middleware/auth");

// All subject routes require authentication
router.use(protect);

// GET all subjects
router.get("/", subjectController.getSubjects);

// CREATE a subject
router.post("/", subjectController.createSubject);

// UPDATE a subject
router.put("/:id", subjectController.updateSubject);

// DELETE a subject
router.delete("/:id", subjectController.deleteSubject);

module.exports = router;
