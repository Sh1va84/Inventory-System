import React from "react";
import { useEffect, useState } from "react";

import CustomerForm from "../components/CustomerForm";
import api from "../utils/api";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadCustomers = async () => {
    const response = await api.get("/customers");
    setCustomers(response.data);
  };

  useEffect(() => {
    loadCustomers().catch(() => setMessage("Unable to load customers."));
  }, []);

  const saveCustomer = async (payload) => {
    setLoading(true);
    setMessage("");
    try {
      if (selectedCustomer) {
        await api.put(`/customers/${selectedCustomer.id}`, payload);
        setMessage("Customer updated successfully.");
      } else {
        await api.post("/customers", payload);
        setMessage("Customer created successfully.");
      }
      setSelectedCustomer(null);
      await loadCustomers();
    } catch (error) {
      setMessage(error.response?.data?.detail || "Unable to save customer.");
    } finally {
      setLoading(false);
    }
  };

  const deleteCustomer = async (customerId) => {
    setMessage("");
    try {
      await api.delete(`/customers/${customerId}`);
      await loadCustomers();
      setMessage("Customer deleted successfully.");
    } catch (error) {
      setMessage(error.response?.data?.detail || "Unable to delete customer.");
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Directory</span>
          <h1>Customers</h1>
          <p>Keep customer contact details ready for new orders.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <span>Total Customers</span>
          <strong>{customers.length}</strong>
        </div>
      </div>

      {message && <div className="message">{message}</div>}

      <div className="content-grid">
        <div className="panel table-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Contacts</span>
              <h2>Customer List</h2>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id}>
                    <td>{customer.name}</td>
                    <td>{customer.email}</td>
                    <td>{customer.phone || "-"}</td>
                    <td>
                      <div className="table-actions">
                        <button onClick={() => setSelectedCustomer(customer)}>
                          Edit
                        </button>
                        <button onClick={() => deleteCustomer(customer.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {customers.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty-cell">
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <CustomerForm
          selectedCustomer={selectedCustomer}
          onSubmit={saveCustomer}
          onCancel={() => setSelectedCustomer(null)}
          loading={loading}
        />
      </div>
    </section>
  );
}

export default Customers;
