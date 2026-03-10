import dotenv from "dotenv";
import path from "node:path";

dotenv.config({ path: path.resolve("./config/.env") });

export const port = process.env.PORT || 3000;
export const DB_HOST = process.env.DB_HOST;
