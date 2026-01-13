const express = require("express");
const app = express();
let port = 3000;

const bootstrap = require("./app.controllers.js");
bootstrap(app);
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port} 🕺🕺`);
});
