const router = require('express').Router()
const adminCtrl = require('../controllers/adminCtrl')
const authAdmin=require('../middleware/adminAuth')

router.post("/register", adminCtrl.register);
router.post("/login", adminCtrl.login);
router.get("/refresh_token", adminCtrl.refreshtoken);
router.post("/logout", adminCtrl.logout);
// router.get("/info", authAdmin, adminCtrl.getUser);

module.exports = router;