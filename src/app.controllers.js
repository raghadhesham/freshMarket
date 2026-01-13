const bootstrap = (app) => {
  const userRouter = require("./modules/users/users.controllers.js");
  const productRouter = require("./modules/products/products.controllers.js");
  const salesRouter = require("./modules/sales/sales.controllers.js");

  // Use routers
  app.use("/users", userRouter);
  app.use("/products", productRouter);
  app.use("/sales", salesRouter);
};

module.exports = bootstrap;