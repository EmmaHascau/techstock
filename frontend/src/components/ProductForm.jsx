import { useState } from "react";
import { CONDITIONS, DESCRIPTION_MAX, NAME_MAX } from "../constants.js";
import styles from "./ProductForm.module.css";

const EMPTY = {
  name: "",
  condition: "new",
  price: "",
  quantity: "",
  category_id: null,
  description: "",
  in_stock: false,
};

export default function ProductForm({
  categories = [],
  initial = EMPTY,
  onSubmit,
  submitLabel = "Add to inventory",
  resetAfterSave = true,
  showStatus = false,
}) {
  const [name, setName] = useState(initial.name);
  const [condition, setCondition] = useState(initial.condition);
  const [price, setPrice] = useState(String(initial.price));
  const [quantity, setQuantity] = useState(String(initial.quantity));
  const [categoryId, setCategoryId] = useState(initial.category_id);
  const [description, setDescription] = useState(initial.description ?? "");
  const [inStock, setInStock] = useState(initial.in_stock);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const n = name.trim();
    if (n === "") {
      return { field: "name", message: "The product name is required." };
    }
    if (n.length > NAME_MAX) {
      return { field: "name", message: `The name can have at most ${NAME_MAX} characters.` };
    }
    const p = Number(price);
    if (price === "" || !Number.isFinite(p) || p <= 0) {
      return { field: "price", message: "The price must be a positive number." };
    }
    const q = Number(quantity);
    if (quantity === "" || !Number.isInteger(q) || q < 0) {
      return { field: "quantity", message: "The quantity must be a whole number, 0 or more." };
    }
    if (description.trim().length > DESCRIPTION_MAX) {
      return {
        field: "description",
        message: `The description can have at most ${DESCRIPTION_MAX} characters.`,
      };
    }
    return null;
  }

  function reset() {
    setName(EMPTY.name);
    setCondition(EMPTY.condition);
    setPrice(EMPTY.price);
    setQuantity(EMPTY.quantity);
    setCategoryId(EMPTY.category_id);
    setDescription(EMPTY.description);
    setInStock(EMPTY.in_stock);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      await onSubmit({
        name: name.trim(),
        condition,
        price: Number(price),
        quantity: Number(quantity),
        category_id: categoryId,
        description: description.trim(),
        in_stock: inStock,
      });
      if (resetAfterSave) reset();
    } catch (err) {
      setError({ field: "", message: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  function invalid(field) {
    return error !== null && error.field === field;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Product name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Fast Charge 25W Charger"
          maxLength={NAME_MAX}
          aria-invalid={invalid("name")}
          aria-describedby={invalid("name") ? "form-error" : undefined}
          data-testid="form-title"
        />
      </label>

      <label>
        Condition
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          data-testid="form-condition"
        >
          {CONDITIONS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </label>

      <div className={styles.row}>
        <label>
          Price (RON)
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="89"
            aria-invalid={invalid("price")}
            aria-describedby={invalid("price") ? "form-error" : undefined}
            data-testid="form-price"
          />
        </label>
        <label>
          Quantity
          <input
            type="number"
            min="0"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="12"
            aria-invalid={invalid("quantity")}
            aria-describedby={invalid("quantity") ? "form-error" : undefined}
            data-testid="form-quantity"
          />
        </label>
      </div>

      <label>
        Category
        <select
          value={categoryId ?? ""}
          onChange={(e) => setCategoryId(e.target.value === "" ? null : Number(e.target.value))}
          data-testid="form-category_id"
        >
          <option value="">No category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Description (optional)
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="A few words about the product"
          maxLength={DESCRIPTION_MAX}
          aria-invalid={invalid("description")}
          aria-describedby={invalid("description") ? "form-error" : undefined}
          data-testid="form-description"
        />
      </label>

      {showStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            data-testid="form-in_stock"
          />
          In stock
        </label>
      )}

      {error && (
        <p className="error" id="form-error" role="alert" data-testid="form-error">
          {error.message}
        </p>
      )}

      <button
        type="submit"
        className={`btn ${styles.submit}`}
        disabled={submitting}
        data-testid="form-submit"
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
