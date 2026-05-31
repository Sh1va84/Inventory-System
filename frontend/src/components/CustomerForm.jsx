import React from "react";
import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
};

function CustomerForm({ selectedCustomer, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (selectedCustomer) {
      setForm({
        name: selectedCustomer.name,
        email: selectedCustomer.email,
        phone: selectedCustomer.phone || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [selectedCustomer]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
    });
  };

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Customer</span>
          <h2>{selectedCustomer ? "Edit Customer" : "Add Customer"}</h2>
        </div>
        {selectedCustomer && (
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
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Phone
        <input name="phone" value={form.phone} onChange={handleChange} />
      </label>

      <button className="primary-button" disabled={loading}>
        {loading ? "Saving..." : selectedCustomer ? "Update Customer" : "Create Customer"}
      </button>
    </form>
  );
}

export default CustomerForm;
