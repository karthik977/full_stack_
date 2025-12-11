const express = require("express");
const router = express.Router();
const { createInvoice, getAccounts } = require("../controllers/financeController");

router.post("/invoice", createInvoice);
router.get("/accounts", getAccounts);

module.exports = router;
