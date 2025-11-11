const Restaurant= require('../models/restaurantModel.js');


exports.menuLogic= async function(req,res){
      const {resId}= req.params;
      const isExist= await Restaurant.findOne({_id:resId});
      if(!isExist)return res.status(400).send("restaurant doesn't exist");

      isExist.menus.push(req.body);
      await isExist.save();
      res.send(isExist);
}


