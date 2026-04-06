// src/services/mealdbService.js
// Wraps TheMealDB free API  →  https://www.themealdb.com/api.php
import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// Deterministic price from meal id so it doesn't change on re-render
export const generatePrice = (id) => {
  const seed = parseInt(id, 10) % 401; // 0–400
  return 100 + seed; // ₹100–₹500
};

// Trim description to a readable length
export const getDescription = (meal) => {
  if (!meal.strInstructions) return "A delicious dish made with fresh ingredients.";
  return meal.strInstructions.slice(0, 120).trim() + "…";
};

// ── API calls ───────────────────────────────────────────────────

export const fetchMealsByCategory = async (category = "Chicken") => {
  const res = await axios.get(`${BASE_URL}/filter.php?c=${category}`);
  return res.data.meals || [];
};

export const fetchMealDetails = async (id) => {
  const res = await axios.get(`${BASE_URL}/lookup.php?i=${id}`);
  return res.data.meals ? res.data.meals[0] : null;
};

export const searchMeals = async (query) => {
  const res = await axios.get(`${BASE_URL}/search.php?s=${query}`);
  return res.data.meals || [];
};

export const fetchCategories = async () => {
  const res = await axios.get(`${BASE_URL}/categories.php`);
  return res.data.categories || [];
};

export const fetchMealsByFirstLetter = async (letter = "a") => {
  const res = await axios.get(`${BASE_URL}/search.php?f=${letter}`);
  return res.data.meals || [];
};
