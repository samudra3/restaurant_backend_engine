const mongoose= require('mongoose');


const itemSchema= new mongoose.Schema({
      name:String,
      price:Number,
      rating:Number,
})

const menuSchema= new mongoose.Schema({
      name:String,
      type:String,
      items:[itemSchema]
})

const restaurantSchema= new mongoose.Schema({
      name:String,
      address:String,
      menus:[menuSchema]
})

const Restaurant= mongoose.model("Restaurant",restaurantSchema);

module.exports=Restaurant;