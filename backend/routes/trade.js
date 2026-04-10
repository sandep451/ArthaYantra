
const express = require("express");
const router = express.Router();

router.post("/", (req,res)=>{
 res.json({status:"executed", trade:req.body});
});

module.exports = router;
