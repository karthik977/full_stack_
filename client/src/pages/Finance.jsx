import { useEffect, useState } from "react";
import axios from "axios";

function Finance() {
  const [invoices, setInvoices] = useState([]);
  const [invoiceForm, setInvoiceForm] = useState({ client: "", amount: "" });

  const fetchInvoices = async () => {
    const res = await axios.get("http://localhost:5000/api/finance/accounts");
    setInvoices(res.data);
  };

  const handleCreate = async () => {
    await axios.post("http://localhost:5000/api/finance/invoice", invoiceForm);
    fetchInvoices();
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Finance</h2>

      <h3>Create Invoice</h3>
      <input
        type="text"
        placeholder="Client"
        onChange={(e) => setInvoiceForm({ ...invoiceForm, client: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        onChange={(e) => setInvoiceForm({ ...invoiceForm, amount: e.target.value })}
      />
      <button onClick={handleCreate}>Create</button>

      <h3>Invoices</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Client</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((i) => (
            <tr key={i.id}>
              <td>{i.id}</td>
              <td>{i.client}</td>
              <td>{i.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Finance;
