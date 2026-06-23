const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const deliveryRoutes = require("./routes/deliveryRoutes");
const connectDB=require("./database/db")
const app = express();
app.use(express.json());
app.use(helmet());

// Rate limiting
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));

connectDB()

// Routes
app.use("/deliveries", deliveryRoutes);

app.get("/health", (req,res) => res.send("Delivery Service healthy"));

app.listen(8000,()=>{
    console.log("Delivery service started at port 8000")
})
