import { products } from "../data/products";

// Simulate async API calls with local data
const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

export const fetchProducts = async (filters = {}) => {
  await delay();
  let result = [...products];
  if (filters.category && filters.category !== "all") {
    result = result.filter((p) => p.category === filters.category);
  }
  if (filters.subCategory && filters.subCategory !== "all") {
    result = result.filter((p) => p.subCategory === filters.subCategory);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }
  if (filters.minPrice !== undefined) result = result.filter((p) => p.price >= filters.minPrice);
  if (filters.maxPrice !== undefined) result = result.filter((p) => p.price <= filters.maxPrice);
  if (filters.sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") result.sort((a, b) => b.price - a.price);
  if (filters.sort === "rating") result.sort((a, b) => b.rating - a.rating);
  if (filters.sort === "newest") result.sort((a, b) => b.id - a.id);
  return result;
};

export const fetchProductById = async (id) => {
  await delay(200);
  return products.find((p) => p.id === Number(id)) || null;
};

export const fetchFeaturedProducts = async () => {
  await delay(200);
  return products.filter((p) => p.badge).slice(0, 8);
};
