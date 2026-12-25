
import axios from "axios";

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:5050/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// GET ALL PRODUCTS
export const getProducts = () =>
  API.get("/products");

// GET PRODUCT BY ID
export const getProductById = (id) =>
  API.get(`/products/${encodeURIComponent(id)}`);

// CREATE SINGLE PRODUCT
export const createProduct = (data) =>
  API.post("/products", data);

// CREATE MULTIPLE PRODUCTS
export const createBulkProducts = (products) =>
  API.post("/products/bulk", products);

// UPDATE PRODUCT
export const updateProduct = (id, data) =>
  API.put(`/products/${encodeURIComponent(id)}`, data);

// DELETE PRODUCT
export const deleteProduct = (id) =>
  API.delete(`/products/${encodeURIComponent(id)}`);

export default API;
