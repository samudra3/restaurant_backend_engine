require('dotenv').config();
const {connect}= require('./config/db.js');
const express= require('express');
const app= express();

app.use(express.json());
app.use('/home',require('./routes/restCreateRoutes.js'))
app.use('/addMenu',require('./routes/menuRoutes.js'));
app.use('/items',require('./routes/itemsRoutes.js'));
app.get('/',(req,res)=>{
      const{name,age}=req.query;
      res.send(`hello to ${name} and age is ${age}`);
})


      connect()
      .then(()=>app.listen(3000,'localhost',()=>console.log("listening on the 3000")))
.catch((e)=>{
      console.log(e.message+" "+"(unable to connect to database)");
}
);