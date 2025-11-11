const express= require('express');
const router= express.Router();
const restaurantCreate= require('../controllers/restaurantLogic')
router.route('/create')
.post(restaurantCreate)
.get((req,res)=>{
res.send('welcome to the restaurant creation page');
})

module.exports=router;