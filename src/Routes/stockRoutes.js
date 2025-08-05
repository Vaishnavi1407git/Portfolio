const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stockController');

router.get('/', stockController.getStocks.bind(stockController));
router.post('/', stockController.createStock.bind(stockController));

module.exports = (app) => {
  app.use('/api/stocks', router);
};
