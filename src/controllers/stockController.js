const { connectToDatabase } = require('../config/database');

class StockController {
  constructor() {
    this.db = null;
    this.initDB();
  }

  async initDB() {
    this.db = await connectToDatabase();
    console.log('StockController DB connected.');
  }

  async getStocks(req, res) {
    if (!this.db) return res.status(500).json({ error: 'Database not initialized' });

    try {
      const [rows] = await this.db.execute('SELECT * FROM Stocks');
      res.json(rows);
    } catch (error) {
      console.error('Error fetching stocks:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async createStock(req, res) {
    const { ticker_symbol, company_name, current_price, market_cap, sector } = req.body;
    if (!this.db) return res.status(500).json({ error: 'Database not initialized' });

    try {
      const [result] = await this.db.execute(
        'INSERT INTO Stocks (TickerSymbol, CompanyName, CurrentPrice, MarketCap, Sector) VALUES (?, ?, ?, ?, ?)',
        [ticker_symbol, company_name, current_price, market_cap, sector]
      );
      res.json({ message: 'Stock added successfully' });
    } catch (error) {
      console.error('MySQL insert error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

module.exports = new StockController(); // ✅ THIS IS THE KEY LINE
