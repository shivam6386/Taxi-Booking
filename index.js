const express=require('express');
const app=express();

const cookieParser=require('cookie-parser');
const connectDb = require('./src/config/db');
const authRouter = require('./src/routes/admin.auth.Router');

app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));




const cors = require('cors');

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));


//app.use('/user',authRouter);

app.use('/api',authRouter);



require('dotenv').config();
const Port=process.env.PORT

app.listen(process.env.PORT,(req,res)=>{
  console.log(`SERVER CONNECTED ${process.env.PORT}`);
  connectDb();
  })