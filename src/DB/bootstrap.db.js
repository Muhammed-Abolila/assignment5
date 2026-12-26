import { PORT } from "../config.js";
import { sequelize } from "./connection.db.js";

export const bootstrap = async (app) => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({alter:false,force:false});
    console.log("All models were synchronized successfully.");
    app.listen(PORT, () => {
      console.log(`server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Unable to connect to the database:", err);
  }
};
