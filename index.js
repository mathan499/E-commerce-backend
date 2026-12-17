// const express=require('express');
// const cors=require('cors');
// const mongoose=require('mongoose');
// const dns=require('dns');
// dns.setServers(['8.8.8.8','1.1.1.1'])
// require('dotenv').config();
// const PORT=process.env.PORT

// const app=express();
// app.use(cors());
// app.listen(PORT,()=>{
//   console.log("APP is Working on http://localhost:"+PORT)
// })

// const  orders=[{
//   "orderID":"65479",
//   "orderLocation":"Attur",
//   "orderStatus":"[pending]",
//   "orderPrice":"500",
//   "orderName":"Kirubha",
//   "orderContact":"9865342178",
//   "orderPaymant":"COD",
//   "orderDate":"12/12/2026",
//   "orderTime":"12:56:12",
//   "shippingDate":"13/12/2026",
//   "shippingTime":"02:56:14",
//   "deliveredDate":"14/12/2026",
//   "deliveredTime":"04:57:15",
//   "shipmentlocation":"salem",
//   "transitTime":"07:56:25",
//   "transitLocation":"salem",
//   "transitDate":"16/12/2026",
//   "orderProduct":"mobile",
// },
// {
//   "orderID":"65478",
//   "orderLocation":"Attur",
//   "orderStatus":"Confirmed",
//   "orderPrice":"500",
//   "orderName":"Kirubha",
//   "orderContact":"9865342178",
//   "orderPaymant":"COD",
//   "orderDate":"12/12/2026",
//   "orderTime":"12:56:12",
//   "shippingDate":"13/12/2026",
//   "shippingTime":"02:56:14",
//   "deliveredDate":"14/12/2026",
//   "deliveredTime":"04:57:15",
//   "shipmentlocation":"salem",
//   "transitTime":"07:56:25",
//   "transitLocation":"salem",
//   "transitDate":"16/12/2026",
//   "orderProduct":"mobile",
// }];
// app.get("/",(req,res)=>{
//   res.json()
// })

// app.use(express.json())
// app.post("/movie",(req,res)=>{
//   console.log(req.body)
//   res.send(req.body)
// })

// mongoose.connect(process.env.MONGO_URI)
// .then(()=>console.log("MONGO DB IS CONNECTED"))
// .catch((err)=>console.log("ERROR CONNECTING:", err.message))


// // const MovieList = mongoose.model("MovieList",{eventNames:String})
// // app.post('/add',(req,res)=>{
// //     const newItem = MovieList.create(req.body)
// //      console.log(req.body)
// //   })

// //   const userSchema=new mongoose.Schema({
// //     stud_id:{
// //       type: Number,
// //       required:false,
// //       unique:true
// //     },
// //     name:{type:String, default:'name'},
// //     email:{type: String, lowercase:false},
// //     pass:Number,
// //     status:Boolean
// //   });

// //   const Item=mongoose.model('Item',userSchema);

// //   app.post('/add',async(req,res)=>{
// //     console.log(req.body);
// //     const user=await Item.create(req.body);
// //   });


//   // app.get('/add/:id',async (req,res) => 
//   // {
//   //   const user = await Item.findOne({stud_id: req.params.id})
//   //   res.send(users);
//   // });
//   const ProductSchema = new mongoose.Schema(
//     {
//       id: Number,
//       name: String,
//       price: Number,
//       desc:String
//     }
//   )
//   const Product=mongoose.model("Product",ProductSchema)

//   app.post('./addProduct',(req,res)=>{
//     const post=Product.create(req.body)
//   })


//   app.get('/addProduct',async(req,res)=>{
//     const Prod= await Product.find()
//     res.send(Prod)
//   })


//   app.get('/addProduct/:id',async(req,res) =>{
//     const prod = await Product.findOne({id: req.params.id})
//     res.send(prod)
//   })

//   app.put('/addProduct/:id',async(req,res)=>{
//     const prod = await Product.findOneAndUpdate(
//       {id:req.params.id},
//       req.body,
//       {new:true}
//     )
//     res.json(prod)
//   })

//   app.delete('/addProduct/:id',async(req,res)=>{
//     const prod = await Product.findOneAndDelete(
//       {id:req.params.id}
//     )
//     res.json(prod)
//   })





  

// // const express=require('express');
// //  const cors=require('cors');
// //  const mongoose=require('mongoose');
// // const dns=require('dns');
// //  dns.setServers(['8.8.8.8','1.1.1.1'])
// // require('dotenv').config();
// //  const PORT=process.env.PORT


// // const app = express();
// // app.use(cors());
// // // app.use(express.json());
// // const orders = [{
// //   ProductID: "1001",
// //   ProductName:"speaker",
// //   ProductStatus:"confirmed",},
// //   {
// //   ProductID: "1002",
// //   ProductName:"wireless Headphone",
// //   ProductStatus:"pending",
// //   },
// //   {
// //   ProductID: "1003",
// //   ProductName:"mobile",
// //   ProductStatus:"out of delivery",

// // }];

// // app.get('/', (req, res) => {
// //   res.json()
// // })
// // app.use(express.json())
// // app.post("/",(req,res)=>{
// //   console.log(req.body)
// //   res.send(req.body)
// // })
// // mongoose.connect(process.env.MONGO_URI)
// // .then(()=>console.log("MONGO DB IS CONNECTED"))
// //  .catch((err)=>console.log("ERROR CONNECTING:", err.message))

// //  const MovieList = mongoose.model("MovieList",{eventNames:String})
// //  app.post('/add',(req,res)=>{
// //   const newItem = MovieList.create(req.body)
// //      console.log(req.body)})
// // const userSchema=new mongoose.Schema({

// //      productId:{type:String, default:'name'},
// //      productName:{type: String, lowercase:false},
   
// //     status:Boolean
// //   });
// //   app.post('/add',async(req,res)=>{
// //    console.log(req.body);
// //      const user=await Item.create(req.body);
// //    });



// // app.listen(PORT, () => {
// //   console.log("app is working  on http://localhost:"+PORT);
// // });


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dns=require('dns');
dns.setServers(['8.8.8.8','1.1.1.1'])
require('dotenv').config();
const PORT=process.env.PORT

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB Atlas ('test' database)
// Replace <username> and <password> with your MongoDB Atlas username and password
// const MONGO_URI = "mongodb+srv://Mathan_123:madhan123@mern.dt1tgkv.mongodb.net/";


mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MONGO DB IS CONNECTED"))
 .catch((err)=>console.log("ERROR CONNECTING:", err.message))

 
// 2. Order Schema & Model
const orderSchema = new mongoose.Schema({
  orderId: String,
  customerName: String,
  productName: String,
  status: { type: String, default: "Order Placed" }
});

// Saves data into the 'items' collection in MongoDB Compass
const Order = mongoose.model("Order", orderSchema, "items");

// 3. API Routes

// Get all orders
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new order
app.post("/orders", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json(newOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update order status
app.put("/orders/:id", async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server on port 5000
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});