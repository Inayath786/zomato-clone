const express = require("express");
const axios = require("axios");
const authenticate = require("../middlewares/auth");

const router = express.Router();

// Base URLs for microservices
const SERVICES = {
  auth: "http://localhost:4000",
  restaurant:"http://localhost:5000",
  order: "http://localhost:7000",
  payment: "http://localhost:3000",
  delivery: "http://localhost:8000",
  notification:  "http://localhost:9000"
};

// Generic proxy helper
async function proxyRequest(req, res, targetBase) {
  try {
    const url = targetBase + req.originalUrl;
    const headers = { ...req.headers };
    const method = req.method.toLowerCase();
    const resp = await axios({ url, method, data: req.body, headers });
    res.status(resp.status).json(resp.data);
  } catch (err) {
    console.error("Proxy error:", err.message);
    res.status(err.response?.status || 500).json(err.response?.data || { message: "Service unavailable" });
  }
}

// Routes
router.use("/auth", (req,res) => proxyRequest(req,res,SERVICES.auth));
router.use("/restaurants", authenticate, (req,res) => proxyRequest(req,res,SERVICES.restaurant));
router.use("/orders", authenticate, (req,res) => proxyRequest(req,res,SERVICES.order));
router.use("/payments", authenticate, (req,res) => proxyRequest(req,res,SERVICES.payment));
router.use("/deliveries", authenticate, (req,res) => proxyRequest(req,res,SERVICES.delivery));
router.use("/notifications", authenticate, (req,res) => proxyRequest(req,res,SERVICES.notification));

module.exports = router;
