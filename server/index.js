const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let watchlist = [];

// Add stock
app.post("/watchlist", (req, res) => {
  const { stock } = req.body;
  watchlist.push(stock);
  res.json({ message: "Added", watchlist });
});

// Get watchlist
app.get("/watchlist", (req, res) => {
  res.json(watchlist);
});

// ML Prediction
app.get("/predict/:symbol", (req, res) => {
  const price = (Math.random() * 1000).toFixed(2);
  res.json({
    symbol: req.params.symbol,
    predicted_price: price,
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
