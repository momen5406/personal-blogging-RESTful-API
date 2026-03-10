import express from "express";
import { port } from "../config/config.service.js";
import { connectDB } from "./database/connection.js";
import { articleRouter } from "./modules/index.js";

export const bootstrap = async () => {
  const app = express();
  await connectDB();

  app.use(express.json());
  app.use("/article", articleRouter);

  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
};
