import bodyParser from "body-parser";
import express from "express";
import dotenv from "dotenv";
import connectdb from "./db/db.js";

dotenv.config();
connectdb();

const app = express();

app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

app.get("/home",(req,res)=>{
    console.log("hitting home");
    return res.json({
        sucess:true,
        message: "fetched data"
    });
})

app.listen(3000, async() => {
    console.log("server is running");
})

