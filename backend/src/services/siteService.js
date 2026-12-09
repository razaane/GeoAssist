const siteRepository = require("../repositories/siteRepository");

async function getSitesByClient(clientId) {
    return siteRepository.findByClientId(clientId);
}

module.exports = { getSitesByClient };