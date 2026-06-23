// src/controllers/menuController.js
const Menu = require("../models/Menu.js");
const redisClient = require("../utils/redisClient");

exports.createMenu = async (req, res, next) => {
  console.log("Request body:", req.body);
  try {
    const { restaurantId, items } = req.body;
    const menu = await Menu.create({ restaurant: restaurantId, items });

    // invalidate cache for this restaurant
    // await redisClient.del(`menu:${restaurantId}`);

    res.status(201).json(menu);
  } catch (err) {
    next(err);
  }
};

exports.getMenu = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;

    // // check Redis cache
    // const cachedMenu = await redisClient.get(`menu:${restaurantId}`);
    // if (cachedMenu) {
    //   return res.json(JSON.parse(cachedMenu));
    // }

    const menu = await Menu.findOne({ restaurant: restaurantId });
    if (!menu) return res.status(404).json({ message: "Menu not found" });

    // // cache result
    // await redisClient.setEx(`menu:${restaurantId}`, 3600, JSON.stringify(menu));

    res.json(menu);
  } catch (err) {
    next(err);
  }
};
