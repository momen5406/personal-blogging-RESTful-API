import { MongoClient } from "mongodb";
import { DB_HOST } from "../../config/config.service.js";

const url = DB_HOST;
const client = new MongoClient(url);

export const connectDB = async () => {
  try {
    await client.connect();
    console.log("Database connected successfully!");
  } catch (error) {
    console.log(`Database failed to connect: ${error}`);
  }
};

export const db = client.db("personal_blogging");
