import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm.jsx";
import { deleteProduct, fetchCategories, fetchProduct, updateProduct } from "../api.js";
import { CONDITION_LABELS, stockLevel } from "../constants.js";
import styles from "./ProductDetailPage.module.css";

function formatDate(iso) {
  if (!iso) return "Unknown";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchProduct(id), fetchCategories()])
      .then(([productData, categoryData]) => {
        if (!ignore) {
          setProduct(productData);
          setCategories(categoryData);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Loading...
      </p>
    );
  }

  if (error) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          The product could not be loaded: {error}
        </p>
        <Link to="/">Back to products</Link>
      </section>
    );
  }

  async function handleSave(changes) {
    const updated = await updateProduct(product.id, changes);
    setProduct(updated);
    setEditing(false);
    setActionError(null);
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      await deleteProduct(product.id);
      navigate("/");
    } catch (err) {
      setActionError(`Could not delete the product: ${err.message}`);
    }
  }

  if (editing) {
    return (
      <section className={`panel ${styles.detail}`} data-testid="detail">
        <h2 className={styles.title} data-testid="detail-title">
          Edit: {product.name}
        </h2>
        <ProductForm
          categories={categories}
          initial={product}
          onSubmit={handleSave}
          submitLabel="Save changes"
          resetAfterSave={false}
          showStatus
        />
        <button type="button" className={styles.cancel} onClick={() => setEditing(false)}>
          Cancel
        </button>
      </section>
    );
  }

  const stockValue = (product.price * product.quantity).toLocaleString("en-US");

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        &larr; Back to products
      </Link>

      <h2
        className={product.in_stock ? styles.title : `${styles.title} ${styles.done}`}
        data-testid="detail-title"
      >
        {product.name}
      </h2>

      <dl className={styles.fields}>
        <dt>Status</dt>
        <dd>
          <span className={product.in_stock ? "status status-ok" : "status status-out"}>
            {product.in_stock ? "In stock" : "Unavailable"}
          </span>
        </dd>

        <dt>Condition</dt>
        <dd>
          <span className={`badge badge-${product.condition}`}>
            {CONDITION_LABELS[product.condition] ?? product.condition}
          </span>
        </dd>

        <dt>Category</dt>
        <dd>{product.category_name ?? "No category"}</dd>

        <dt>Price</dt>
        <dd>
          <span className={styles.bigPrice}>{product.price} RON</span>
        </dd>

        <dt>Quantity</dt>
        <dd className={styles.stockRow}>
          <span className={`signal signal-${stockLevel(product.quantity)}`} aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </span>
          {product.quantity} {product.quantity === 1 ? "pc" : "pcs"}
        </dd>

        <dt>Stock value</dt>
        <dd>{stockValue} RON</dd>

        <dt>Added on</dt>
        <dd>{formatDate(product.added_at)}</dd>

        <dt>ID</dt>
        <dd>{product.id}</dd>

        <dt>Description</dt>
        <dd>
          {product.description ? (
            <p className={styles.description}>{product.description}</p>
          ) : (
            <span className={styles.noDescription}>No description provided.</span>
          )}
        </dd>
      </dl>

      {actionError && (
        <p className="error" data-testid="error">
          {actionError}
        </p>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={`btn ${styles.edit}`}
          onClick={() => setEditing(true)}
          data-testid="detail-edit"
        >
          Edit
        </button>
        <button
          type="button"
          className="btn-danger"
          onClick={handleDelete}
          data-testid="detail-delete"
        >
          Delete
        </button>
      </div>
    </section>
  );
}
