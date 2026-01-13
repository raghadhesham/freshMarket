const db = require("../../DB/connectionDB");

const createUser = (req, res) => {
  const sql = `
    CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'password';
    GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';
  `;
  db.execute(sql, (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log(
        "store_manager created with SELECT, INSERT, UPDATE permissions."
      );
      res.send("User created");
    }
  });
};

// 15- Revoke UPDATE
const revokeUpdatePermission = (req, res) => {
  const sql = `REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost'`;
  db.execute(sql, (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("UPDATE permission revoked.");
      res.send("Update permission revoked");
    }
  });
};

// 16- Grant DELETE on Sales only
const grantDeleteOnSales = (req, res) => {
  const sql = `GRANT DELETE ON Sales TO 'store_manager'@'localhost'`;
  db.execute(sql, (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      console.log("DELETE permission granted on Sales.");
      res.send("Delete permission granted");
    }
  });
};
module.exports = {
  createUser,
  revokeUpdatePermission,
  grantDeleteOnSales,
};
