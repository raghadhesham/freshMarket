const mysql2 = require("mysql2");
const db = mysql2.createConnection({
  host: "127.0.0.1",
  port: "3306",
  database: "retail_store",
  user: "root",
  password: "",
});

db.connect((error) => {
  if (error) {
    console.log("failed to connect to DB 😢", error);
  } else {
    console.log("DB connected😉😉");
  }
});

module.exports = db;
