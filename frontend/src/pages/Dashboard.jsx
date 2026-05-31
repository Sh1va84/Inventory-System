import React from "react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import api from "../utils/api";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    Promise.all([api.get("/products"), api.get("/customers"), api.get("/orders")])
      .then(([productResponse, customerResponse, orderResponse]) => {
        setProducts(productResponse.data);
        setCustomers(customerResponse.data);
        setOrders(orderResponse.data);
      })
      .catch(() => setMessage("Unable to load dashboard data."));
  }, []);

  const metrics = useMemo(() => {
    const inventoryValue = products.reduce(
      (sum, product) => sum + Number(product.price) * product.stock,
      0
    );
    const revenue = orders.reduce(
      (sum, order) => sum + Number(order.total_amount),
      0
    );
    const lowStock = products.filter((product) => product.stock <= 5);
    const unitsInStock = products.reduce((sum, product) => sum + product.stock, 0);

    return { inventoryValue, revenue, lowStock, unitsInStock };
  }, [products, orders]);

  const recentOrders = orders.slice(0, 5);
  const topProducts = [...products]
    .sort((first, second) => second.stock - first.stock)
    .slice(0, 5);

  return (
    <section className="page dashboard-page">
      <div className="dashboard-hero">
        <div>
          <span className="eyebrow">Live Operations</span>
          <h1>Inventory Command Center</h1>
          <p>Stock levels, customer activity, and order flow in one sharp control room.</p>
        </div>
        <div className="quick-actions">
          <Link className="primary-link" to="/orders">
            New Order
          </Link>
          <Link className="secondary-link" to="/products">
            Add Product
          </Link>
        </div>
      </div>

      {message && <div className="message">{message}</div>}

      <div className="dashboard-metrics">
        <MetricCard
          tone="green"
          label="Products"
          value={products.length}
          detail="Active SKUs"
        />
        <MetricCard
          tone="blue"
          label="Customers"
          value={customers.length}
          detail="Saved buyers"
        />
        <MetricCard
          tone="amber"
          label="Orders"
          value={orders.length}
          detail="Total orders"
        />
        <MetricCard
          tone="white"
          label="Revenue"
          value={`$${metrics.revenue.toFixed(2)}`}
          detail="Booked sales"
        />
      </div>

      <div className="dashboard-grid">
        <div className="panel inventory-health">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Inventory</span>
              <h2>Stock Health</h2>
            </div>
            <span className="total-pill">{metrics.unitsInStock} units</span>
          </div>

          <div className="health-body">
            <div className="health-ring">
              <strong>{metrics.lowStock.length}</strong>
              <span>low stock</span>
            </div>
            <div className="health-copy">
              <h3>${metrics.inventoryValue.toFixed(2)}</h3>
              <p>Total inventory value across all available products.</p>
              <div className="health-tags">
                <span>{products.length} SKUs</span>
                <span>{customers.length} customers</span>
                <span>{orders.length} orders</span>
              </div>
            </div>
          </div>

          <div className="mini-list">
            {metrics.lowStock.slice(0, 4).map((product) => (
              <div className="mini-row" key={product.id}>
                <span>{product.name}</span>
                <strong>{product.stock} left</strong>
              </div>
            ))}
            {metrics.lowStock.length === 0 && (
              <div className="mini-row">
                <span>All products are comfortably stocked.</span>
                <strong>Good</strong>
              </div>
            )}
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Orders</span>
              <h2>Recent Activity</h2>
            </div>
            <Link className="small-link" to="/orders">
              View All
            </Link>
          </div>

          <div className="activity-list">
            {recentOrders.map((order) => (
              <Link className="activity-row" to={`/orders/${order.id}`} key={order.id}>
                <div>
                  <strong>Order #{order.id}</strong>
                  <span>{order.customer?.name || "Customer"}</span>
                </div>
                <b>${Number(order.total_amount).toFixed(2)}</b>
              </Link>
            ))}
            {recentOrders.length === 0 && (
              <div className="empty-panel">No orders have been created yet.</div>
            )}
          </div>
        </div>

        <div className="panel top-products">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Catalog</span>
              <h2>Top Stocked Products</h2>
            </div>
          </div>

          <div className="stock-bars">
            {topProducts.map((product) => {
              const maxStock = Math.max(...products.map((item) => item.stock), 1);
              const width = Math.max((product.stock / maxStock) * 100, 4);
              return (
                <div className="stock-bar-row" key={product.id}>
                  <div>
                    <span>{product.name}</span>
                    <strong>{product.stock}</strong>
                  </div>
                  <div className="stock-track">
                    <span style={{ width: `${width}%` }} />
                  </div>
                </div>
              );
            })}
            {topProducts.length === 0 && (
              <div className="empty-panel">Add products to see stock distribution.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({ tone, label, value, detail }) {
  return (
    <div className={`metric-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}

export default Dashboard;
