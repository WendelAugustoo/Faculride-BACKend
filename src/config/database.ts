// src/config/database.ts
import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

const dialect = (process.env.DB_DIALECT || "sqlite") as any;
const storage = process.env.DB_STORAGE || "./data/database.sqlite";

// garante que a pasta existe
const dir = path.dirname(storage);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const sequelize = new Sequelize({
  dialect,
  storage,
  logging: false,
});

export default sequelize;



