const usersCtrl = require('../controllers/usersCtrl')

const router = require('express').Router()


router.post('/register',usersCtrl.register)

module.exports=router