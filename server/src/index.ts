import express from "express";
import type {Request,Response} from "express";
import cors from "cors";
import dotenv from "dotenv";
import {prisma} from "./lib/prisma.js";

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());

const PORT=process.env.PORT || 3000;

app.get("/users",async(req:Request,res:Response)=>{
    const users=await prisma.user.findMany();
    res.json(users);
})

app.post("/users",async(req:Request,res:Response)=>{
    const{name,email}=req.body;
    try{
        const newuser=await prisma.user.create({
            data:{name,email},
        })
        res.status(201).json(newuser);
    }catch(err){
        res.status(400).json({err:"User already exists"});
    }
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})