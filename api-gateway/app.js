const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const proxyRoutes = require("./routes/proxyRoutes");

const app = express();
app.use(express.json());
app.use(helmet());

// Rate limiting
app.use(rateLimit({ windowMs: 15*60*1000, max: 200 }));

// Proxy all requests through gateway
app.use("/", proxyRoutes);

app.get("/health", (req,res) => res.send("API Gateway healthy"));

app.listen(4001,()=>{
    console.log("Server running at port 4001")
})
