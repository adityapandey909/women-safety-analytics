import express from "express";

import {
  createAlert,
  getAlerts,
  deleteAlert,
} from "../controllers/alertController.js";

const router = express.Router();


// CREATE ALERT

router.post("/", createAlert);


// GET ALERTS

router.get("/", getAlerts);


// DELETE ALERT

router.delete("/:id", deleteAlert);


export default router;