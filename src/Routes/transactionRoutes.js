const { Router } = require('express');
const transactionController = require('../controllers/transactionController');
const router = Router();

function setTransactionRoutes(app) {
  app.use('/api/transactions', router);
  router.get('/', transactionController.getTransactions.bind(transactionController));
  router.post('/', transactionController.createTransaction.bind(transactionController));
}

module.exports = setTransactionRoutes;