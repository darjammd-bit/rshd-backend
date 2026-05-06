const router = require("express").Router();

const { getProducts, addProduct } = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Public route
router.get("/", getProducts);

// Protected route (Admin only)
router.post(
    "/add",
    authMiddleware,
    adminMiddleware,
    addProduct
);

module.exports = router;

