
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

const auth = require("./routes/auth");
const trade = require("./routes/trade");
const stripe = require("./routes/stripe");

app.use("/auth", auth);
app.use("/trade", trade);
app.use("/billing", stripe);

app.get("/", (req,res)=>res.send("ArthaYantra Production API"));

app.listen(5000, ()=>console.log("Server running on 5000"));
