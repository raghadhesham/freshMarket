const { Router } = require("express");
const US = require("./users.services.js")
const userRouter = Router();

userRouter.post('/',US.createUser)
userRouter.delete('/revoke-update', US.revokeUpdatePermission)
userRouter.post('/grant-delete-sales', US.grantDeleteOnSales)
module.exports = userRouter;