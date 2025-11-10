import express from "express";
import { loginHandler, logoutHandler } from "../controllers/loginKpiController.js";

const router = express.Router();

router.post("/", loginHandler);
router.post("/logout", logoutHandler);

export default router;
