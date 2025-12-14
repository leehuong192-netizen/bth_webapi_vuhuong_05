import mysql from "mysql2/promise";
import "dotenv/config";
import { logger } from "./logger.js";

const connectionOptions = process.env.MYSQL_URI ?? {
  host: process.env.MYSQL_HOST || "localhost",
  port: process.env.MYSQL_PORT || 3306,
  user: process.env.MYSQL_USERNAME || "Test",
  password: process.env.MYSQL_PASSWORD || "Vuhuong2005@",
  database: process.env.MYSQL_DBNAME || "bth3_webapi",
};

export const pool = mysql.createPool(connectionOptions);

pool
  .getConnection()
  .then(() => logger.info("MySQL connected successfully"))
  .catch((err) => logger.error("MySQL connection failed", err));
