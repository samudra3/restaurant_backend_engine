const {menuLogic}= require('../controllers/menuLogic');
const express= require('express');
const router= express.Router();

router.route('/:resId/menu')
.get((req,res)=>{
      res.send("welcome to the menu page")
})
.post(menuLogic);

module.exports= router;