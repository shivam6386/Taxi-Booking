const express=require('express');
const { registerMarketing,loginAdmin } = require('../controller/admin.auth');
const adminJwtMiddleware = require('../middleware/adminJwtMiddleware');

const authRouter = express.Router();

authRouter.post('/registerMarketing',registerMarketing);
authRouter.post('/loginAdmin',loginAdmin);

module.exports = authRouter;