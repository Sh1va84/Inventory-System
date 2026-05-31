import React from "react";
import { useMemo, useState } from "react";

function OrderForm({ customers, products, onSubmit, loading }) {
  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState([{ product_id: "", quantity: 1 }]);

  const productMap = useMemo(() => {
    return products.reduce((map, product) => {
      map[product.id] = product;
      return map;
    }, {});
  }, [products]);

  const total = items.reduce((sum, item) => {
    const product = productMap[item.product_id];
    return product ? sum + Number(product.price) * Number(item.quantity || 0) : sum;
  }, 0);

  const updateItem = (index, field, value) => {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addItem = () => {
    setItems([...items, { product_id: "", quantity: 1 }]);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, itemIndex) => itemIndex !== index));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      customer_id: Number(customerId),
      items: items.map((item) => ({
        product_id: Number(item.product_id),
        quantity: Number(item.quantity),
      })),
    });
    setCustomerId("");
    setItems([{ product_id: "", quantity: 1 }]);
  };

  return (
    <form className="panel order-form" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Order</span>
          <h2>Create Order</h2>
        </div>
        <div className="total-pill">${total.toFixed(2)}</div>
      </div>

      <label>
        Customer
        <select
          value={customerId}
          onChange={(event) => setCustomerId(event.target.value)}
          required
        >
          <option value="">Select customer</option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name}
            </option>
          ))}
        </select>
      </label>

      <div className="order-items">
        {items.map((item, index) => {
          const product = productMap[item.product_id];
          return (
            <div className="order-row" key={`${index}-${item.product_id}`}>
              <label>
                Product
                <select
                  value={item.product_id}
                  onChange={(event) =>
                    updateItem(index, "product_id", event.target.value)
                  }
                  required
                >
                  <option value="">Select product</option>
                  {products.map((productOption) => (
                    <option key={productOption.id} value={productOption.id}>
                      {productOption.name} ({productOption.stock} in stock)
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Quantity
                <input
                  type="number"
                  min="1"
                  max={product ? product.stock : undefined}
                  value={item.quantity}
                  onChange={(event) =>
                    updateItem(index, "quantity", event.target.value)
                  }
                  required
                />
              </label>

              <button
                type="button"
                className="danger-button"
                onClick={() => removeItem(index)}
                disabled={items.length === 1}
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>

      <div className="form-actions">
        <button type="button" className="secondary-button" onClick={addItem}>
          Add Item
        </button>
        <button className="primary-button" disabled={loading}>
          {loading ? "Creating..." : "Create Order"}
        </button>
      </div>
    </form>
  );
}

export default OrderForm;
