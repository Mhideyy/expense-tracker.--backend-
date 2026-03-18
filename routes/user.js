import express from "express";
import { deleteUser, newPassword, updateUser } from "../controllers/user.js";
import verify from "../middlewares/verify.js";

const routes = express.Router();

routes.put("/updatePassword", verify, newPassword);
routes.put("/updateUser", verify, updateUser);
routes.delete("/deleteUser", verify, deleteUser);

export default routes;
