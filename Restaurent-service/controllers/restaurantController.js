// src/controllers/restaurantController.js
const Restaurant = require("../models/Restaurent");

exports.createRestaurant = async (req, res, next) => {
  try {
    const { name, address, cuisine } = req.body;
    const restaurant = await Restaurant.create({ name, address, cuisine});
    res.status(201).json(restaurant);
  } catch (err) {
    next(err);
  }
};

exports.getRestaurants = async (req, res, next) => {
  try {
    const restaurants = await Restaurant.find();
    res.json(restaurants);
  } catch (err) {
    next(err);
  }
};
