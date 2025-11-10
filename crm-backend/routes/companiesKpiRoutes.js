/*import express from "express";
import { getCompanies } from "../controllers/companiesKpiController.js";

const router = express.Router();

router.get("/", getCompanies);

export default router;
*/
import express from "express";
import { getCompanies } from "../controllers/companiesKpiController.js";

const router = express.Router();

router.get("/", getCompanies);

export default router;
