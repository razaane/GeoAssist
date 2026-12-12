const authService = require("../../src/services/authService");
const userRepository = require("../../src/repositories/userRepository");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

jest.mock("../../src/repositories/userRepository")
jest.mock("bcrypt")
jest.mock("jsonwebtoken")

jest.mock("../../src/config/env", () => ({
    jwtSecret: "test_secret",
    jwtExpiresIn: "24h"
}));

describe("AuthService - Login", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("doit refuser un utilisateur inexistant", async () => {

        // Arrange
        userRepository.findByEmail.mockResolvedValue(null);

        // Act & Assert
        await expect(
            authService.login("unknown@gmail.com", "12345678")
        ).rejects.toMatchObject({
            message: "Email ou mot de passe incorrect",
            statusCode: 401
        });

    });

    test("doit refuser un mot de passe incorrect", async () => {

        // Arrange
        const user = {
            _id: "user123",
            email: "client1@gmail.com",
            motPass: "hashed_password",
            role: "client"
        };

        userRepository.findByEmail.mockResolvedValue(user);
        bcrypt.compare.mockResolvedValue(false);

        // Act & Assert
        await expect(
            authService.login(user.email, "wrong_password")
        ).rejects.toMatchObject({
            message: "Email ou mot de passe incorrect",
            statusCode: 401
        });

    });

    test("doit connecter un client valide", async () => {

        // Arrange
        const user = {
            _id: "user123",
            name: "Client 1",
            email: "client1@gmail.com",
            motPass: "hashed_password",
            role: "client"
        };

        userRepository.findByEmail.mockResolvedValue(user);
        bcrypt.compare.mockResolvedValue(true);
        jwt.sign.mockReturnValue("fake_token");

        // Act
        const result = await authService.login(
            user.email,
            "12345678"
        );

        // Assert
        expect(result).toEqual({
            token: "fake_token",
            user: {
                id: "user123",
                name: "Client 1",
                email: "client1@gmail.com",
                role: "client"
            }
        });

        expect(jwt.sign).toHaveBeenCalledWith(
            {
                id: "user123",
                role: "client"
            },
            "test_secret",
            {
                expiresIn: "24h"
            }
        );

    });

});
