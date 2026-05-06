const adminMiddleware = (req, res, next) => {
    try {
        // Ensure authentication middleware ran first
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized. Please login first."
            });
        }

        // Check if user role is admin
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only."
            });
        }

        next();
    } catch (error) {
        return res.status(500).json({
            message: "Server error in admin middleware"
        });
    }
};

module.exports = adminMiddleware;
