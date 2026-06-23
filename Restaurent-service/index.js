// src/index.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");

const restaurantRoutes = require("./routes/restaurentRoutes");
const menuRoutes = require("./routes/menuRoutes");
const errorHandler = require("./middlewares/errorMiddleware");
const apiLimiter = require("./middlewares/rateLimiter");

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use("/api", apiLimiter);
app.use(express.json())
mongoose.connect("mongodb://127.0.0.1:27017/restaurentdb")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => { console.error(err); process.exit(1); });
app.use(express.json());

app.use("/restaurants", restaurantRoutes);
app.use("/menus", menuRoutes);

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Restaurant Service running on port ${PORT}`));
