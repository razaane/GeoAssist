const AppError = require("../utils/AppError");

function authorize(...roles) {
    return (req, res, next) => {
        try {
            if (!roles.includes(req.user.role)) {
                throw new AppError("Accès interdit", 403);
            }

            next();

        } catch (err) {
            return res.status(err.statusCode || 500).json({
                message: err.message
            });
        }
    };
}

module.exports = authorize;