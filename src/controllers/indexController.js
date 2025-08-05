const { connectToDatabase } = require('../config/database');

class IndexController {
  constructor() {
    this.initDB();
  }

  async initDB() {
    this.db = await connectToDatabase();
    console.log('IndexController DB connected.');
  }

  async createPortfolio(req, res) {
    const { portfolio_name } = req.body;
    try {
      await this.db.execute(
        'INSERT INTO Portfolios (PortfolioName) VALUES (?)',
        [portfolio_name]
      );
      res.json({ message: 'Portfolio created successfully' });
    } catch (error) {
      console.error('Error creating portfolio:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

module.exports = new IndexController();