import { Sequelize } from "sequelize";
import * as pg from "pg";
import { genericErrorMessages } from "../constants/genericErrorMessages.js";

const connctionString = process.env.DATABASE_URL
if(!connctionString){
    throw new Error(genericErrorMessages.INVALID_DB_CONNECTION_STR)
}
const sequelize = new Sequelize(connctionString, {
  dialect: "postgres",
  dialectModule: pg,
  logging: false,
  pool: {
    max: 10,
    min: 2,
    acquire: 30000,
    idle: 10000,
  },
});
export default sequelize;