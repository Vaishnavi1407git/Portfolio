const express = require('express');
const path = require('path');
const setStockRoutes = require('./Routes/stockRoutes');
const setTransactionRoutes = require('./Routes/transactionRoutes');

const app = express();
const PORT = process.env.PORT || 3019;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

setStockRoutes(app);
setTransactionRoutes(app);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
