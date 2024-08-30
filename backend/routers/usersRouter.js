const usersCtrl = require('../controllers/usersCtrl')

const router = require('express').Router()


router.post('/register', usersCtrl.register)
router.post('/login', usersCtrl.login)
router.get('/refresh_token', usersCtrl.refreshtoken)
router.post('/logout',usersCtrl.logout)


module.exports=router