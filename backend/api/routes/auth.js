const express=require('express');
const router=express.Router();
const AuthController=require('../controllers/authcontroller');
router.post('/signup',AuthController.signup);
router.post('/login',AuthController.login);
router.post('/logout',AuthController.logout);
router.get('/test', (req, res) => {
  res.send("Auth route working");
});
module.exports=router;