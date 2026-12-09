const express = require("express");
const cors = require("cors");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();

const authRoutes =require("./routes/authRoutes")
// Middlewares
app.use(cors());
app.use(express.json());

// Swagger
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);


//login
app.use("/api/auth",authRoutes)

module.exports = app;