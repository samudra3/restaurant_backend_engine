const {itemLogic}= require('../controllers/itemLogic');
const express= require('express');
const router= express.Router();

router.route('/:menuId/:resId')
.get((req,res)=>{
      res.send("welcome to the items page");
})
.post(itemLogic)

module.exports=router;