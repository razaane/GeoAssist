const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userRepository = require("../repositories/userRepository");
const AppError = require("../utils/AppError");
const config = require("../config/env");

async function login(email, motPass) {

    if (!email || !motPass) {
        throw new AppError("Email et mot de passe obligatoires",400);
    }

    const user = await userRepository.findByEmail(email);

    if (!user) {
        throw new AppError( "Email ou mot de passe incorrect", 401);
    }

    const isPassValid = await bcrypt.compare( motPass, user.motPass);

    if (!isPassValid) {
        throw new AppError( "Email ou mot de passe incorrect", 401);
    }

    const token = jwt.sign( { id: user._id, role: user.role }, config.jwtSecret, { expiresIn: config.jwtExpiresIn }
    );

    return {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
}

async function getMe(id) {

    const user = await userRepository.findById(id);

    if (!user) {
        throw new AppError("Utilisateur introuvable", 404);
    }

    return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        disponible: user.disponible,
        location: user.location,
        positionMajLe: user.positionMajLe
    };
}

module.exports = { login, getMe };