import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [summary, setSummary] = useState({
    totalRevenue: 0,
    totalInvoices: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      const accounts = await axios.get("http://localhost:5000/api/finance/accounts");
      setSummary({
        totalRevenue: accounts.data[0]?.receivable ?? 0,
        totalInvoices: accounts.data[0]?.invoice_count ?? 0
      });
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={{ padding: 20, border: "1px solid gray" }}>
          <h4>Total Revenue</h4>
          <p>{summary.totalRevenue}</p>
        </div>

        <div style={{ padding: 20, border: "1px solid gray" }}>
          <h4>Total Invoices</h4>
          <p>{summary.totalInvoices}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
