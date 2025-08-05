const { connectToDatabase } = require('../config/database');

class TransactionController {
  constructor() {
    this.db = null;
    this.initDB();
  }

  async initDB() {
    try {
      this.db = await connectToDatabase();
      console.log('TransactionController DB connected.');
    } catch (err) {
      console.error('❌ DB init failed (transaction):', err);
    }
  }

  async createTransaction(req, res) {
    if (!this.db) return res.status(500).json({ error: 'Database not initialized yet' });

    const { portfolio_id, stock_id, transaction_type, quantity, price_per_share } = req.body;
    console.log('📦 Incoming transaction POST:', req.body);

    try {
      const [result] = await this.db.execute(
        'INSERT INTO Transactions (PortfolioID, StockID, TransactionType, Quantity, PricePerShare) VALUES (?, ?, ?, ?, ?)',
        [portfolio_id, stock_id, transaction_type.toUpperCase(), quantity, price_per_share]
      );
      console.log('✅ Transaction insert result:', result);
      res.json({ message: 'Transaction created successfully' });
    } catch (error) {
      console.error('❌ MySQL error (createTransaction):', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async getTransactions(req, res) {
    if (!this.db) return res.status(500).json({ error: 'Database not initialized yet' });

    try {
      const [rows] = await this.db.execute('SELECT * FROM Transactions');
      res.json(rows);
    } catch (error) {
      console.error('❌ Error fetching transactions:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

module.exports = new TransactionController();
