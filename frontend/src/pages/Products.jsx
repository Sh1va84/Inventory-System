import React from "react";
import { useEffect, useState } from "react";

import ProductForm from "../components/ProductForm";
import api from "../utils/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadProducts = async () => {
    const response = await api.get("/products");
    setProducts(response.data);
  };

  useEffect(() => {
    loadProducts().catch(() => setMessage("Unable to load products."));
  }, []);

  const saveProduct = async (payload) => {
    setLoading(true);
    setMessage("");
    try {
      if (selectedProduct) {
        await api.put(`/products/${selectedProduct.id}`, payload);
        setMessage("Product updated successfully.");
      } else {
        await api.post("/products", payload);
        setMessage("Product created successfully.");
      }
      setSelectedProduct(null);
      await loadProducts();
    } catch (error) {
      setMessage(error.response?.data?.detail || "Unable to save product.");
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (productId) => {
    setMessage("");
    try {
      await api.delete(`/products/${productId}`);
      await loadProducts();
      setMessage("Product deleted successfully.");
    } catch (error) {
      setMessage(error.response?.data?.detail || "Unable to delete product.");
    }
  };

  const lowStockCount = products.filter((product) => product.stock <= 5).length;
  const totalInventoryValue = products.reduce(
    (sum, product) => sum + Number(product.price) * product.stock,
    0
  );

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Inventory</span>
          <h1>Products</h1>
          <p>Manage product SKUs, pricing, and available stock.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <span>Total Products</span>
          <strong>{products.length}</strong>
        </div>
        <div className="stat">
          <span>Low Stock</span>
          <strong>{lowStockCount}</strong>
        </div>
        <div className="stat">
          <span>Inventory Value</span>
          <strong>${totalInventoryValue.toFixed(2)}</strong>
        </div>
      </div>

      {message && <div className="message">{message}</div>}

      <div className="content-grid">
        <div className="panel table-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Catalog</span>
              <h2>Product List</h2>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>SKU</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.sku}</td>
                    <td>${Number(product.price).toFixed(2)}</td>
                    <td>
                      <span className={product.stock <= 5 ? "badge warn" : "badge"}>
                        {product.stock}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button onClick={() => setSelectedProduct(product)}>Edit</button>
                        <button onClick={() => deleteProduct(product.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty-cell">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <ProductForm
          selectedProduct={selectedProduct}
          onSubmit={saveProduct}
          onCancel={() => setSelectedProduct(null)}
          loading={loading}
        />
      </div>
    </section>
  );
}

export default Products;
