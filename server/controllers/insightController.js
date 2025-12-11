const pool = require("../db");

exports.getInsights = async (req, res) => {
  try {
    const data = await pool.query("SELECT * FROM projects");

    const insights = data.rows.map(project => {
      return {
        project: project.name,
        budget: project.budget,
        actual_spend: project.actual_spend,
        risk: project.actual_spend > project.budget ? "High" : "Normal"
      };
    });

    res.json(insights);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
