const Restaurant = require('../models/restaurantModel');

const restaurantCreate= async function(req,res){
      const{name}=req.body;
      const isExist= await Restaurant.findOne({name});
      if(isExist)return res.status(400).send('already exist');
      const rest= await Restaurant.create(req.body);
      res.send(rest);
}

module.exports=restaurantCreate;