const Restaurant= require('../models/restaurantModel.js');


exports.itemLogic= async function(req,res){
      const{ resId,menuId}=req.params;
      const isRes= await Restaurant.findOne({_id:resId});
      if(!isRes)return res.status(400).send("no records found");
      const isMenu= isRes.menus.id(menuId);
      if(!isMenu)return res.status(400).send("no such menu exist for this item");

      isMenu.items.push(req.body);
      await isRes.save();

      res.send(isRes);
}