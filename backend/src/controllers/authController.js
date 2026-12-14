const authService = require("../services/authService");

async function login(req, res) {
    try {
        const { email, motPass } = req.body;
        const result = await authService.login(email, motPass);
        return res.status(200).json(result);

    } catch (err) {
        return res.status(err.statusCode || 500).json({
            message: err.message
        });
    }
}

async function getMe(req, res) {
    try {
        const user = await authService.getMe(req.user.id);
        return res.status(200).json(user);

    } catch (err) {
        return res.status(err.statusCode || 500).json({
            message: err.message
        });
    }
}

module.exports = { login, getMe };