const app = require("./index");
const connectDB = require("./Database/db");
const { createClient } = require("redis");
const { createNotification } = require("./services/NotificationService");

const PORT = process.env.PORT || 9000;

// Connect DB
connectDB();

// Redis subscriber for events
const redisSub = createClient({ url: "redis://127.0.0.1:6379" });

(async () => {
  redisSub.on("error", e => console.error("Redis error:", e));
  await redisSub.connect();
  await redisSub.subscribe("events", (msg) => {
    try {
      const event = JSON.parse(msg);
      switch(event.eventType) {
        case "order.created":
          createNotification(event.userId, "order", `Your order ${event.orderId} is placed.`);
          break;
        case "payment.success":
          createNotification(event.userId, "payment", `Payment for order ${event.orderId} is successful.`);
          break;
        case "delivery.delivered":
          createNotification(event.userId, "delivery", `Order ${event.orderId} has been delivered.`);
          break;
      }
    } catch(e) { console.error("Event processing error:", e); }
  });
})();

// Start server
app.listen(PORT, () => console.log(`🚀 Notification Service running on port ${PORT}`));
