
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    try {
        let token;

        // Read token from Authorization header
        const authHeader = req.headers.authorization;

        if (
            authHeader &&
            authHeader.startsWith("Bearer ")
        ) {
            token = authHeader.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized. No token provided."
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Attach authenticated user ID to request
        req.user = {
            id: decoded.id
        };

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Not authorized. Invalid or expired token."
        });
    }
};

module.exports = protect;
