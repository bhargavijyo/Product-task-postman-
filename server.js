const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const contactRoutes = require("./routes/contactRoutes");
const connectDB = require("./config/db");

dotenv.config();
const app = express();

//middleware 
app.use(cors());
app.use(express.json());
app.use("/api/contacts", contactRoutes);

//Test route 
app.get("/",(req,res)=>{
    res.send("Contact API is running");
});

const port = process.env.PORT || 5000;

connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server running on http://localhost:${port}`);
        });
    })
    .catch(() => {
        process.exitCode = 1;
    });