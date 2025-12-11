const pool = require("../db");

exports.createInvoice = async (req, res) => {
  try {
    const { client, amount } = req.body;

    // Insert invoice
    await pool.query(
      "INSERT INTO invoices (client, amount) VALUES ($1, $2)",
      [client, amount]
    );

    // Update Accounts Receivable Ledger
    await pool.query(
      "UPDATE accounts SET receivable = receivable + $1 WHERE id = 1",
      [amount]
    );

    res.json({ message: "Invoice created and ledger updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAccounts = async (req, res) => {
  try {
    const accounts = await pool.query("SELECT * FROM accounts");
    res.json(accounts.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
