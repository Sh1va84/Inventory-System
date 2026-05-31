import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import OrderForm from "../components/OrderForm";
import api from "../utils/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    const [ordersResponse, productsResponse, customersResponse] = await Promise.all([
      api.get("/orders"),
      api.get("/products"),
      api.get("/customers"),
    ]);
    setOrders(ordersResponse.data);
    setProducts(productsResponse.data);
    setCustomers(customersResponse.data);
  };

  useEffect(() => {
    loadData().catch(() => setMessage("Unable to load order data."));
  }, []);

  const createOrder = async (payload) => {
    setLoading(true);
    setMessage("");
    try {
      await api.post("/orders", payload);
      await loadData();
      setMessage("Order created and inventory updated.");
    } catch (error) {
      setMessage(error.response?.data?.detail || "Unable to create order.");
    } finally {
      setLoading(false);
    }
  };

  const revenue = orders.reduce(
    (sum, order) => sum + Number(order.total_amount),
    0
  );

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Sales</span>
          <h1>Orders</h1>
          <p>Create orders with stock validation and automatic inventory updates.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div className="stat">
          <span>Total Revenue</span>
          <strong>${revenue.toFixed(2)}</strong>
        </div>
      </div>

      {message && <div className="message">{message}</div>}

      <div className="content-grid">
        <div className="panel table-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">History</span>
              <h2>Recent Orders</h2>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Created</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.customer?.name}</td>
                    <td>{order.items.length}</td>
                    <td>${Number(order.total_amount).toFixed(2)}</td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                    <td>
                      <Link className="link-button" to={`/orders/${order.id}`}>
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-cell">
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <OrderForm
          customers={customers}
          products={products}
          onSubmit={createOrder}
          loading={loading}
        />
      </div>
    </section>
  );
}

export default Orders;
