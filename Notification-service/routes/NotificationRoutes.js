const express = require("express");
const authenticate = require("../middlewares/auth");
const { getNotifications } = require("../services/notificationService");

const router = express.Router();

// Get user notifications
router.get("/", authenticate, async (req,res) => {
  const notifications = await getNotifications(req.user.id);
  res.json(notifications);
});

module.exports = router;
