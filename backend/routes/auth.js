
const express = require("express");
const router = express.Router();

let users = [];

router.post("/signup",(req,res)=>{
 users.push(req.body);
 res.json({message:"User created"});
});

router.post("/login",(req,res)=>{
 res.json({token:"demo-token"});
});

module.exports = router;
