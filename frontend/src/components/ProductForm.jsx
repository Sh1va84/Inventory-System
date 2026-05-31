import React from "react";
import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  sku: "",
  price: "",
  stock: "",
};

function ProductForm({ selectedProduct, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (selectedProduct) {
      setForm({
        name: selectedProduct.name,
        sku: selectedProduct.sku,
        price: selectedProduct.price,
        stock: selectedProduct.stock,
      });
    } else {
      setForm(initialForm);
    }
  }, [selectedProduct]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      name: form.name.trim(),
      sku: form.sku.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
    });
  };

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Product</span>
          <h2>{selectedProduct ? "Edit Product" : "Add Product"}</h2>
        </div>
        {selectedProduct && (
          <button type="button" className="ghost-button" onClick={onCancel}>
            Clear
          </button>
        )}
      </div>

      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>

      <label>
        SKU
        <input name="sku" value={form.sku} onChange={handleChange} required />
      </label>

      <div className="form-grid">
        <label>
          Price
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Stock
          <input
            name="stock"
            type="number"
            min="0"
            value={form.stock}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <button className="primary-button" disabled={loading}>
        {loading ? "Saving..." : selectedProduct ? "Update Product" : "Create Product"}
      </button>
    </form>
  );
}

export default ProductForm;
