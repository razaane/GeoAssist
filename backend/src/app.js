const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const authRoutes =require("./routes/authRoutes")
const secteurRoutes = require("./routes/secteurRoutes");
const siteRoutes = require("./routes/siteRoutes");
const interventionRoutes = require("./routes/interventionRoutes");
const technicienRoutes = require("./routes/technicienRoutes");
const errorMiddleware = require("./middlewares/errorMiddleware");
const statistiqueRoutes = require("./routes/statistiqueRoutes");

// Swagger
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);
//login
app.use("/api/auth",authRoutes)

app.use("/api/secteurs", secteurRoutes);
app.use("/api/sites", siteRoutes);
app.use("/api/interventions", interventionRoutes);
app.use("/api/techniciens", technicienRoutes);
app.use("/api/statistiques", statistiqueRoutes);
app.use(errorMiddleware);



module.exports = app;