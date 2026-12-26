import { DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";

export const postsModel = sequelize.define(
  "post",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey:true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
    },
    content: {
      type: DataTypes.TEXT,
    },
  },
  {
    timestamps: true,
    paranoid:true
  },
);
