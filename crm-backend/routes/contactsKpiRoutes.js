import express from "express";
import { getContacts } from "../controllers/contactsKpiController.js";

const router = express.Router();

router.get("/", getContacts);

export default router;
