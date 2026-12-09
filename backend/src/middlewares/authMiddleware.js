const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");
const config = require("../config/env");

function authenticate(req, res, next) {
    try {
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            throw new AppError("Authentification requise", 401);
        }

        const token = authorization.split(" ")[1];

        const decoded = jwt.verify(token, config.jwtSecret);

        req.user = decoded;

        next();

    } catch (err) {
        return res.status(401).json({
            message: err instanceof AppError
                ? err.message
                : "Token invalide ou expiré"
        });
    }
}

module.exports = authenticate;