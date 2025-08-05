const db = require('../config/database');

exports.createPortfolio = (req, res) => {
  const { PortfolioName } = req.body;
  if (!PortfolioName) return res.status(400).json({ message: 'PortfolioName is required' });

  const query = 'INSERT INTO Portfolios (PortfolioName) VALUES (?)';
  db.query(query, [PortfolioName], (err, result) => {
    if (err) return res.status(500).json({ message: 'Error creating portfolio' });
    res.status(201).json({ message: 'Portfolio created', portfolioId: result.insertId });
  });
};

exports.getAllPortfolios = (req, res) => {
  db.query('SELECT * FROM Portfolios', (err, results) => {
    if (err) return res.status(500).json({ message: 'Error fetching portfolios' });
    res.status(200).json(results);
  });
};
