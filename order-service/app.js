const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const orderRoutes = require("./routes/orderRoutes");
const connectDB=require("./database/db")

const app = express();
app.use(express.json());
app.use(helmet());

// Rate limiting
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
}));

connectDB()
// Routes
app.use("/orders", orderRoutes);

app.get("/health", (req, res) => res.send("Order Service is healthy"));

app.listen(7000,()=>{
    console.log("Order service running on port 7000")
})

module.exports = app;
