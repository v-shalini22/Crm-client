import express from "express";
import { getSignups } from "../controllers/signupKpiController.js";

const router = express.Router();

router.get("/", getSignups);

export default router;
