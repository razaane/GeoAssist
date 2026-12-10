const Intervention = require("../models/Intervention");

async function existsBySiteId(siteId) {
    return Intervention.exists({ siteId });
}

module.exports = { existsBySiteId };