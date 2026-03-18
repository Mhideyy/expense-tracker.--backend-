import express from "express";
import {
  createTrans,
  getTrans,
  getSummary,
  getTaskById,
  getBalance,
  getCategory,
} from "../controllers/trans.js";
import verify from "../middlewares/verify.js";

const routes = express.Router();

routes.post("/createTrans", verify, createTrans);
routes.get("/getSummary", verify, getSummary);
routes.get("/getTrans", verify, getTrans);
routes.get("/getBalance", verify, getBalance);
routes.get("/getTrans/:id", verify, getTaskById);
routes.get("/getCategory", verify, getCategory);

export default routes;
