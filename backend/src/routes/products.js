import { Router } from "express";
import { parseId, validateProduct } from "../validation.js";

const router = Router();

let products = [
  {
    id: 1,
    name: "Fast Charge 25W Charger",
    in_stock: true,
    condition: "new",
    price: 89,
    quantity: 7,
    category: "Accessories",
    description: "USB-C wall charger with 25W fast charging.",
    added_at: "2026-09-14T09:30:00.000Z",
  },
  {
    id: 2,
    name: "Galaxy S21 OLED Display",
    in_stock: false,
    condition: "service",
    price: 649,
    quantity: 0,
    category: "Phone Parts",
    description: "Replacement OLED screen assembly for Samsung Galaxy S21.",
    added_at: "2026-09-21T11:05:00.000Z",
  },
  {
    id: 3,
    name: "iPhone 15 Pro Silicone Case",
    in_stock: true,
    condition: "refurbished",
    price: 39,
    quantity: 1,
    category: "Accessories",
    description: "Inspected and cleaned silicone case, returned unused.",
    added_at: "2026-10-02T14:20:00.000Z",
  },
];
let nextId = 4;

function findIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Invalid id" });
    return -1;
  }
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    res.status(404).json({ error: "The product does not exist" });
  }
  return index;
}

router.get("/", (req, res) => {
  res.json(products);
});

router.get("/:id", (req, res) => {
  const index = findIndex(req, res);
  if (index === -1) return;
  res.json(products[index]);
});

router.post("/", (req, res) => {
  const { errors, data } = validateProduct(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }
  const product = { id: nextId++, ...data, added_at: new Date().toISOString() };
  products.push(product);
  res.status(201).json(product);
});

router.patch("/:id", (req, res) => {
  const index = findIndex(req, res);
  if (index === -1) return;
  const { errors, data } = validateProduct(req.body ?? {}, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }
  products[index] = { ...products[index], ...data };
  res.json(products[index]);
});

router.delete("/:id", (req, res) => {
  const index = findIndex(req, res);
  if (index === -1) return;
  products.splice(index, 1);
  res.status(204).end();
});

export default router;
