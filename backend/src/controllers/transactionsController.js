import sql from "../config/db.js";

async function getTransactionsbyId(req, res) {
  try {
    const { userId } = req.params;
    const transactions = await sql`
            SELECT * FROM transactions WHERE user_id = ${userId} ORDER BY created_at DESC
        `;
    res.status(200).json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

async function createTransaction(req, res) {
  try {
    const { user_id, title, amount, category } = req.body || {};
    if (!user_id || !title || !amount || !category) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const result = await sql`
    INSERT INTO transactions (user_id, title, amount, category)
    VALUES (${user_id}, ${title}, ${amount}, ${category})
    RETURNING *
  `;
    res.status(201).json(result[0]);
  } catch (error) {
    console.error("Error inserting transaction:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

async function deleteTransaction(req, res) {
  try {
    const { id } = req.params;

    if (isNaN(parseInt(id))) {
      return res.status(400).json({ error: "Invalid transaction ID" });
    }
    await sql`
      DELETE FROM transactions WHERE id = ${id}
    `;
    res.status(200).json({ message: "Transaction deleted successfully" });
  }    catch (error) {
    console.error("Error deleting transaction:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

async function getTransactionSummary(req, res) {
  try {
    const { userId } = req.params;
    const balance = await sql`
      SELECT COALESCE(SUM(amount), 0) AS total
      FROM transactions
      WHERE user_id = ${userId}
    `;
    const income = await sql`
      SELECT COALESCE(SUM(amount), 0) AS income
      FROM transactions
      WHERE user_id = ${userId} AND amount > 0
    `;
    const expense = await sql`
      SELECT COALESCE(SUM(amount), 0) AS expense
      FROM transactions
      WHERE user_id = ${userId} AND amount < 0
    `;
    res.status(200).json({
      balance: balance[0].total,
      income: income[0].income,
      expense: expense[0].expense,
    });
  } catch (error) {
    console.error("Error fetching transaction summary:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

export { getTransactionsbyId, createTransaction, deleteTransaction, getTransactionSummary };
