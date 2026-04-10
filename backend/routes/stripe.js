
const express = require("express");
const router = express.Router();

router.post("/checkout",(req,res)=>{
 res.json({url:"https://checkout.stripe.com/demo"});
});

module.exports = router;
