import express from "express";
import { registerUser, loginUser } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected route
router.get("/dashboard", protect, (req, res) => {
  res.json({
    msg: `Welcome ${req.user.name}`,
    user: {
      name: req.user.name,
      email: req.user.email,
    },
  });
});

export default router;
