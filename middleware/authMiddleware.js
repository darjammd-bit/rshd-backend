const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        // 1️⃣ Check if header exists
        if (!authHeader) {
            return res.status(401).json({ 
                message: "Access denied. No token provided." 
            });
        }

        // 2️⃣ Check Bearer format
        if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ 
                message: "Invalid token format. Use Bearer token." 
            });
        }

        // 3️⃣ Extract token
        const token = authHeader.split(" ")[1];

        // 4️⃣ Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5️⃣ Attach user info to request
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({ 
            message: "Invalid or expired token" 
        });
    }
};
