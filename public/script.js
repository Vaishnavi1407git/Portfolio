// --- public/script.js ---
document.addEventListener('DOMContentLoaded', () => {
    fetchStocks();
    fetchTransactions();
  
    document.getElementById('stockForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.target;
      const payload = {
        ticker_symbol: form.ticker_symbol.value,
        company_name: form.company_name.value,
        current_price: parseFloat(form.current_price.value),
        market_cap: parseInt(form.market_cap.value),
        sector: form.sector.value
      };
  
      const res = await fetch('/api/stocks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
  
      if (res.ok) {
        alert('Stock added successfully');
        form.reset();
        fetchStocks();
      }
    });
  
    document.getElementById('transactionForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.target;
      const payload = {
        portfolio_id: parseInt(form.portfolio_id.value),
        stock_id: parseInt(form.stock_id.value),
        transaction_type: form.transaction_type.value,
        quantity: parseInt(form.quantity.value),
        price_per_share: parseFloat(form.price_per_share.value)
      };
  
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
  
      if (res.ok) {
        alert('Transaction added');
        form.reset();
        fetchTransactions();
      }
    });
  });
  
  async function fetchStocks() {
    const res = await fetch('/api/stocks');
    const stocks = await res.json();
    const tbody = document.querySelector('#stocksTable tbody');
    tbody.innerHTML = '';
    stocks.forEach(stock => {
      tbody.innerHTML += `
        <tr>
          <td>${stock.StockID}</td>
          <td>${stock.TickerSymbol}</td>
          <td>${stock.CompanyName}</td>
          <td>${stock.CurrentPrice}</td>
          <td>${stock.MarketCap}</td>
          <td>${stock.Sector}</td>
        </tr>
      `;
    });
  }
  
  async function fetchTransactions() {
    const res = await fetch('/api/transactions');
    const transactions = await res.json();
    const tbody = document.querySelector('#transactionsTable tbody');
    tbody.innerHTML = '';
    transactions.forEach(tx => {
      tbody.innerHTML += `
        <tr>
          <td>${tx.TransactionID}</td>
          <td>${tx.PortfolioID}</td>
          <td>${tx.StockID}</td>
          <td>${tx.TransactionType}</td>
          <td>${tx.Quantity}</td>
          <td>${tx.PricePerShare}</td>
          <td>${new Date(tx.TransactionDate).toLocaleString()}</td>
        </tr>
      `;
    });
  }