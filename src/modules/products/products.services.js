const db = require("../../DB/connectionDB");

const addCategoryColumn = (req, res) => {
  const sql = `ALTER TABLE products ADD COLUMN category VARCHAR(50)`;
  db.execute(sql, (err) => {
    if (err) {
      console.log("syntax error😠", err);
      res.status(500).send(err);
    } else {
      console.log("category column added");
      res.send("category column added");
    }
  });
};
const removeCategoryColumn = (req, res) => {
  const sql = `ALTER TABLE products DROP COLUMN category`;
  db.execute(sql, (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("Category column removed.");
      res.send("Category column removed.");
    }
  });
};
const addNotNullConstraint = (req, res) => {
  const sql = `ALTER TABLE products MODIFY COLUMN productName VARCHAR(50) NOT NULL`;
  db.execute(sql, (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("ProductName set to NOT NULL.");
      res.send("ProductName set to NOT NULL.");
    }
  });
};
const updateBreadPrice = (req, res) => {
  const sql = `UPDATE products SET price=25.00 WHERE productName='Bread'`;
  db.execute(sql, (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("Bread price updated.");
      res.send("Bread price updated.");
    }
  });
};
const deleteEggs = (req, res) => {
  const sql = `DELETE FROM products WHERE productName='Eggs'`;
  db.execute(sql, (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("Eggs deleted.");
      res.send("Eggs deleted.");
    }
  });
};

const productWithHighestStock = (req, res) => {
  const sql = `SELECT * FROM products ORDER BY stockQuantity DESC LIMIT 1`;
  db.execute(sql, (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("Product with highest stock:", results);
      res.json(results);
    }
  });
};
const productsNeverSold = (req, res) => {
  const sql = `
    SELECT p.productName
    FROM products p
    LEFT JOIN sales s ON s.productID = p.productID
    WHERE s.productID IS NULL;

  `;
  db.execute(sql, (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("products never sold:", results);
      res.json(results);
    }
  });
};
module.exports = {
  addCategoryColumn,
  removeCategoryColumn,
  addNotNullConstraint,
  updateBreadPrice,
  deleteEggs,
  productWithHighestStock,
  productsNeverSold,
};
