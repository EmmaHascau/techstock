import { Router } from "express";
import { pool } from "../db.js";
import { parseId, validateProduct } from "../validation.js";

const router = Router();

const DEMO_USER_ID = 1;

const SELECT_PRODUCT = `
  SELECT p.id, p.name, p.in_stock, p.\`condition\`, p.price, p.quantity,
         p.description, p.category_id, c.name AS category_name, p.added_at
  FROM products p
  LEFT JOIN categories c ON c.id = p.category_id
`;

function mapProduct(row) {
  return { ...row, in_stock: Boolean(row.in_stock), price: Number(row.price) };
}

async function getProduct(id, userId) {
  const [rows] = await pool.query(`${SELECT_PRODUCT} WHERE p.id = ? AND p.user_id = ?`, [
    id,
    userId,
  ]);
  return rows.length ? mapProduct(rows[0]) : null;
}

async function loadProduct(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Invalid id" });
    return null;
  }
  const product = await getProduct(id, DEMO_USER_ID);
  if (!product) {
    res.status(404).json({ error: "The product does not exist" });
    return null;
  }
  return product;
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_PRODUCT} WHERE p.user_id = ? ORDER BY p.added_at DESC, p.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapProduct));
});

router.get("/:id", async (req, res) => {
  const product = await loadProduct(req, res);
  if (product) res.json(product);
});

router.post("/", async (req, res) => {
  const { errors, data } = validateProduct(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }
  const [result] = await pool.query(
    `INSERT INTO products
       (user_id, category_id, name, in_stock, \`condition\`, price, quantity, description)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      DEMO_USER_ID,
      data.category_id,
      data.name,
      data.in_stock,
      data.condition,
      data.price,
      data.quantity,
      data.description,
    ]
  );
  res.status(201).json(await getProduct(result.insertId, DEMO_USER_ID));
});

router.patch("/:id", async (req, res) => {
  const product = await loadProduct(req, res);
  if (!product) return;
  const { errors, data } = validateProduct(req.body ?? {}, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }
  const columns = Object.keys(data);
  if (columns.length === 0) {
    return res.status(400).json({ error: "Nothing to update" });
  }
  const set = columns.map((col) => `\`${col}\` = ?`).join(", ");
  await pool.query(`UPDATE products SET ${set} WHERE id = ? AND user_id = ?`, [
    ...columns.map((col) => data[col]),
    product.id,
    DEMO_USER_ID,
  ]);
  res.json(await getProduct(product.id, DEMO_USER_ID));
});

router.delete("/:id", async (req, res) => {
  const product = await loadProduct(req, res);
  if (!product) return;
  await pool.query("DELETE FROM products WHERE id = ? AND user_id = ?", [
    product.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;
