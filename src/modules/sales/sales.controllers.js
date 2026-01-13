const { Router } = require("express");
const SS = require("./sales.services");

const salesRouter = Router();

salesRouter.get('/all-sales', SS.allSalesWithProductName);
salesRouter.get('/total-quantity', SS.totalQuantitySold);
salesRouter.post('/insert-sample', SS.insertSampleSales);

module.exports = salesRouter;
