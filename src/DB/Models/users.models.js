import { DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";

export const usersModel = sequelize.define(
  "user",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      validate: {
        isEmail: {
          msg: "please enter valid email!",
        },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          if (value.length <= 6) {
            throw new Error("Password must be more than 6 characters");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
    },
  },
  {
    timestamps: true,
    hooks: {
      beforeCreate(record) {
        if (!record.dataValues.name || record.dataValues?.name?.length <= 2) {
          throw new Error("Name must be greater than 2 characters");
        }
      },
    },
  },
);
