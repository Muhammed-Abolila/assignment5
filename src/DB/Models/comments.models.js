import { DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";

export const commentsModel = sequelize.define(
  "comment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey:true,
      autoIncrement: true,
    },
    content: {
      type: DataTypes.TEXT,
    },
  },
  {
    timestamps: true,
  },
);
