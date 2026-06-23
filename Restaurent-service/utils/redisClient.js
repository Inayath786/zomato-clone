const { createClient } = require("redis");

const client = createClient({
  url: "redis://127.0.0.1:6379" // adjust if your Redis is elsewhere
});

// Handle errors
client.on("error", (err) => {
  console.error("Redis Client Error:", err);
});

// Connect once at startup
(async () => {
  try {
    await client.connect();
    console.log("Redis connected successfully ✅");
  } catch (err) {
    console.error("Redis connection failed ❌", err);
  }
})();

module.exports = client;
