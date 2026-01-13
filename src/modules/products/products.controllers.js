const { Router } = require("express");
const PS = require("./products.services.js");
const productRouter = Router();

productRouter.post("/category", PS.addCategoryColumn);
productRouter.delete("/category", PS.removeCategoryColumn);
productRouter.post("/add-not-null-constraint", PS.addNotNullConstraint);
productRouter.put("/bread-price", PS.updateBreadPrice);
productRouter.delete("/eggs", PS.deleteEggs);
productRouter.get("/product-with-highest-stock", PS.productWithHighestStock);
productRouter.get("/products-never-sold", PS.productsNeverSold);

module.exports = productRouter;
