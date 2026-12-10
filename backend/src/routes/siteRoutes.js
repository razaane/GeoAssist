const express = require("express");
const siteController = require("../controllers/siteController");
const authenticate = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

const router = express.Router();

router.use(authenticate, authorize("client"));

router.get("/", siteController.getSites);
router.post("/", siteController.createSite);
router.patch("/:id", siteController.updateSite);

module.exports = router;