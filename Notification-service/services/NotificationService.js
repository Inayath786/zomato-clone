const Notification = require("../models/notification");

// Save a notification
async function createNotification(userId, type, message) {
  const notification = await Notification.create({ userId, type, message });
  // Here we can also integrate email/SMS logic
  console.log(`📣 Notification sent to user ${userId}: ${message}`);
  return notification;
}

// Fetch notifications for user
async function getNotifications(userId) {
  return await Notification.find({ userId }).sort({ createdAt: -1 });
}

module.exports = { createNotification, getNotifications };
