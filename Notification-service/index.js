const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const notificationRoutes = require("./routes/NotificationRoutes");

const app = express();
app.use(express.json());
app.use(helmet());

// Rate limiting
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));

// Routes
app.use("/notifications", notificationRoutes);

app.get("/health", (req,res) => res.send("Notification Service healthy"));

module.exports = app;
