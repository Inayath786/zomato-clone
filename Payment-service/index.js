const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const paymentRoutes = require("./routes/Paymentroutes");
const connectdb=require("./Database/db")
const app = express();
app.use(express.json());
app.use(helmet());

connectdb()
// Rate limiting
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));

// Routes
app.use("/payments", paymentRoutes);

app.get("/health", (req,res) => res.send("Payment Service is healthy"));

app.listen(3000,()=>{
    console.log("Payment server running on port 3000")
})
