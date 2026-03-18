import express from "express";
import { createUser, loginUser, logoutUser } from "../controllers/auth.js";
import verify from "../middlewares/verify.js";

const routes = express.Router();

routes.post("/createUser", createUser);
routes.post("/loginUser", loginUser);
routes.post("/logoutUser", verify, logoutUser);

export default routes;
