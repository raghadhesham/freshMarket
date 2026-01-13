const { Router } = require("express");
const {changeContactNumber,findSuppliersStartingWithF, createSupplier} = require("./suppliers/suppliers.services.js") 
const supplierRouter = Router();

supplierRouter.put('/change-contact', changeContactNumber)
supplierRouter.post('/addSupplier', createSupplier)
supplierRouter.get('/suppliers-starting-with-f', findSuppliersStartingWithF)

module.exports = supplierRouter;