const changeContactNumber= (req,res)=> {
  const sql = `ALTER TABLE suppliers MODIFY contactNumber VARCHAR(15)`;
  db.execute(sql, (err) => {
    if (err) throw err;
    console.log("ContactNumber modified.");
    addNotNullConstraint();
  });
}
const findSuppliersStartingWithF=(req,res)=> {
  const sql = `SELECT * FROM suppliers WHERE supplierName LIKE 'F%'`;
  db.execute(sql, (err, results) => {
    if (err) throw err;
    console.log("Suppliers starting with F:", results);
    productsNeverSold();
  });
}
const createSupplier = (req, res) => { //route handler
  const { supplierName, contactNumber } = req.body;
  
  const insertSupplier = `INSERT INTO suppliers (supplierName, contactNumber) VALUES (?, ?)`;
  
  db.execute(insertSupplier, [supplierName, contactNumber], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ 
      message: 'Supplier created successfully',
      insertId: result.insertId 
    });
  });
};
module.exports = {changeContactNumber, findSuppliersStartingWithF, createSupplier};

