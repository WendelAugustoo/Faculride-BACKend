"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/config/database.ts
const sequelize_1 = require("sequelize");
const dotenv_1 = __importDefault(require("dotenv"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config();
const dialect = (process.env.DB_DIALECT || "sqlite");
const storage = process.env.DB_STORAGE || "./data/database.sqlite";
// garante que a pasta existe
const dir = path_1.default.dirname(storage);
if (!fs_1.default.existsSync(dir))
    fs_1.default.mkdirSync(dir, { recursive: true });
const sequelize = new sequelize_1.Sequelize({
    dialect,
    storage,
    logging: false,
});
exports.default = sequelize;
