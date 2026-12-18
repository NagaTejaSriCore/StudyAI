
const express = require("express");
const router = express.Router();

const statsController = require("../controllers/statsController");
const protect = require("../middleware/auth");

// Dashboard statistics require authentication
router.use(protect);

router.get("/", statsController.getDashboardStats);

module.exports = router;
