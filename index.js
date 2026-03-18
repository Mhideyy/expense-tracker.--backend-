import express, { json } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookies from "cookie-parser";

import routes from "./routes/auth.js";
import transRoutes from "./routes/trans.js";
import userRoutes from "./routes/user.js";

dotenv.config();

mongoose
  .connect(process.env.MONGOURL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

const app = express();

app.use(json());
app.use(cookies());

app.use(routes);
app.use(transRoutes);
app.use(userRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
