import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, "product.json");

app.use(cors());
app.use(express.json());

const readProducts = async () => {
  const data = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(data);
};

const writeProducts = async (products) => {
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2));
};

const parseNumber = (value, fallback = 0) => {
  if (value === undefined || value === "") {
    return fallback;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const buildProductPayload = (body) => {
  const name = String(body.name || "").trim();
  const category = String(body.category || "").trim();
  const description = String(body.description || "").trim();
  const price = parseNumber(body.price, null);
  const stock = parseNumber(body.stock, 0);
  const rating = parseNumber(body.rating, 0);

  if (!name || !category || price === null || price < 0) {
    return {
      error: "Name, category, and a valid non-negative price are required.",
    };
  }

  if (stock === null || stock < 0 || !Number.isInteger(stock)) {
    return {
      error: "Stock must be a non-negative whole number.",
    };
  }

  if (rating === null || rating < 0 || rating > 5) {
    return {
      error: "Rating must be between 0 and 5.",
    };
  }

  return {
    product: {
      name,
      category,
      price,
      description,
      stock,
      rating,
    },
  };
};

// GET products
app.get("/api/products", async (req, res) => {
  try {
    const products = await readProducts();
    res.json(products);
  } catch (error) {
    console.error("Failed to read products:", error);
    res.status(500).json({ message: "Unable to load products." });
  }
});

// POST product
app.post("/api/products", async (req, res) => {
  const { product, error } = buildProductPayload(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  try {
    const products = await readProducts();
    const nextId =
      products.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) +
      1;
    const newProduct = { id: nextId, ...product };

    products.push(newProduct);
    await writeProducts(products);

    res.status(201).json(newProduct);
  } catch (writeError) {
    console.error("Failed to save product:", writeError);
    res.status(500).json({ message: "Unable to save product." });
  }
});

// DELETE product
app.delete("/api/products/:id", async (req, res) => {
  const id = Number.parseInt(req.params.id, 10);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "A valid product id is required." });
  }

  try {
    const products = await readProducts();
    const productIndex = products.findIndex((product) => product.id === id);

    if (productIndex === -1) {
      return res.status(404).json({ message: "Product not found." });
    }

    const [deletedProduct] = products.splice(productIndex, 1);
    await writeProducts(products);

    res.json({
      message: "Product deleted successfully.",
      product: deletedProduct,
    });
  } catch (deleteError) {
    console.error("Failed to delete product:", deleteError);
    res.status(500).json({ message: "Unable to delete product." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
