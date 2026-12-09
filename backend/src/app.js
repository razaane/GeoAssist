const express = require("express");
const cors = require("cors");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();

const authRoutes =require("./routes/authRoutes")
const secteurRoutes = require("./routes/secteurRoutes");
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

app.use("/api/secteurs", secteurRoutes);

module.exports = app;