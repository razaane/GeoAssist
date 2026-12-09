const express = require("express");
const cors = require("cors");

const app = express();

const authRoutes =require("./routes/authRoutes")
// Middlewares
app.use(cors());
app.use(express.json());

//login
app.use("/api/auth",authRoutes)

module.exports = app;