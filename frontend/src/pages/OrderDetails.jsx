import React from "react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../utils/api";

function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((response) => setOrder(response.data))
      .catch(() => setMessage("Unable to load order."));
  }, [id]);

  if (message) {
    return (
      <section className="page">
        <div className="message">{message}</div>
        <Link className="link-button" to="/orders">
          Back to Orders
        </Link>
      </section>
    );
  }

  if (!order) {
    return (
      <section className="page">
        <div className="message">Loading order...</div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Order #{order.id}</span>
          <h1>{order.customer.name}</h1>
          <p>{new Date(order.created_at).toLocaleString()}</p>
        </div>
        <Link className="secondary-button" to="/orders">
          Back
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <span>Total Amount</span>
          <strong>${Number(order.total_amount).toFixed(2)}</strong>
        </div>
        <div className="stat">
          <span>Customer Email</span>
          <strong>{order.customer.email}</strong>
        </div>
      </div>

      <div className="panel table-panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Line Items</span>
            <h2>Products Ordered</h2>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Line Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.product.name}</td>
                  <td>{item.product.sku}</td>
                  <td>{item.quantity}</td>
                  <td>${Number(item.price).toFixed(2)}</td>
                  <td>${(Number(item.price) * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default OrderDetails;
