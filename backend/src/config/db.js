import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();
// This will create a connection pool that can be reused across requests
const sql = neon(process.env.DATABASE_URL);

export default sql;
