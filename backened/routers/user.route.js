import express from "express"
import { getme, login, logout, register } from "../controllers/user.controller.js";
import { isAuthentication } from "../middleware/isAuthentication.js";

const router =express.Router();
router.route("/register").post(register)
router.route("/login").post(login)
router.route("/logout").get(logout)
router.route("/getme").get(isAuthentication, getme)
export default router;