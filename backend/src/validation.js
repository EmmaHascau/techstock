export const CONDITIONS = ["new", "refurbished", "service"];
export const CATEGORIES = ["Accessories", "Phone Parts"];
const NAME_MAX = 100;
const DESCRIPTION_MAX = 300;

export function validateProduct(body, { partial = false } = {}) {
  const errors = [];
  const data = {};
  const has = (key) => body[key] !== undefined;

  if (!partial || has("name")) {
    if (typeof body.name !== "string" || body.name.trim() === "") {
      errors.push("name is required");
    } else if (body.name.trim().length > NAME_MAX) {
      errors.push(`name can have at most ${NAME_MAX} characters`);
    } else {
      data.name = body.name.trim();
    }
  }

  if (!partial || has("condition")) {
    const c = body.condition ?? "new";
    if (!CONDITIONS.includes(c)) {
      errors.push(`condition must be one of: ${CONDITIONS.join(", ")}`);
    } else {
      data.condition = c;
    }
  }

  if (!partial || has("price")) {
    if (typeof body.price !== "number" || !Number.isFinite(body.price) || body.price <= 0) {
      errors.push("price must be a positive number");
    } else {
      data.price = body.price;
    }
  }

  if (!partial || has("quantity")) {
    const q = body.quantity ?? 0;
    if (!Number.isInteger(q) || q < 0) {
      errors.push("quantity must be a whole number, 0 or more");
    } else {
      data.quantity = q;
    }
  }

  if (!partial || has("category")) {
    const cat = body.category ?? "Accessories";
    if (!CATEGORIES.includes(cat)) {
      errors.push(`category must be one of: ${CATEGORIES.join(", ")}`);
    } else {
      data.category = cat;
    }
  }

  if (!partial || has("description")) {
    const d = body.description ?? "";
    if (typeof d !== "string") {
      errors.push("description must be text");
    } else if (d.trim().length > DESCRIPTION_MAX) {
      errors.push(`description can have at most ${DESCRIPTION_MAX} characters`);
    } else {
      data.description = d.trim();
    }
  }

  if (has("in_stock")) {
    if (typeof body.in_stock !== "boolean") {
      errors.push("in_stock must be true or false");
    } else {
      data.in_stock = body.in_stock;
    }
  } else if (!partial) {
    data.in_stock = false;
  }

  return { errors, data };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
