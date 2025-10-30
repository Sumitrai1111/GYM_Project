import {
  login,
  registerUser,
  userLogout,
  registerAdmin,
  adminLogout,
} from "../controllers/userController.js";
import {
  isUserAuthenticated,
  isAdminAuthenticated,
} from "../middlewares/auth.js";
import express from "express";
const router = express.Router();

router.post("/login", login);
router.post("/register/user", registerUser);
router.post("/register/admin", registerAdmin);
router.get("/logout/user", isUserAuthenticated, userLogout);
router.get("/logout/admin", isAdminAuthenticated, adminLogout);

export default router;
