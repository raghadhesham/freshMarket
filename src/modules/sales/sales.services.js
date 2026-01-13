const db = require("../../DB/connectionDB");

const allSalesWithProductName = (req, res) => {
  const sql = `
    SELECT s.quantitySold, s.saleDate, p.productName
    FROM Sales AS s
    JOIN products AS p ON s.productID = p.productID
  `;
  db.execute(sql, (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("All sales with product name and date:", results);
      res.json(results);
    }
  });
};

const totalQuantitySold = (req, res) => {
  const sql = `
    SELECT p.productName, SUM(s.quantitySold) AS TotalSold
    FROM products AS p
    LEFT JOIN Sales AS s ON p.productID = s.productID
    GROUP BY p.productName
  `;
  db.execute(sql, (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("Total quantity sold:", results);
      res.json(results);
    }
  });
};

const insertSampleSales = (req, res) => {
  const sales = [
    { productID: 1, quantitySold: 5, saleDate: "2025-01-10" },
    { productID: 2, quantitySold: 3, saleDate: "2025-01-11" },
    { productID: 3, quantitySold: 2, saleDate: "2025-01-12" },
  ];

  let completed = 0;
  sales.forEach((sale) => {
    const sql = `INSERT INTO sales (productID, quantitySold, saleDate) VALUES (?, ?, ?)`;
    db.execute(
      sql,
      [sale.productID, sale.quantitySold, sale.saleDate],
      (err) => {
        if (err) {
          console.log("Error inserting sale:", err);
        } else {
          console.log("Sale inserted:", sale);
        }
        completed++;
        if (completed === sales.length) {
          res.send("Sample sales inserted");
        }
      }
    );
  });
};

module.exports = {
  allSalesWithProductName,
  totalQuantitySold,
  insertSampleSales,
};
