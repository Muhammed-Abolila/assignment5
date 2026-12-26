import express from "express"
import { bootstrap } from "./DB/bootstrap.db.js"
import {globalErrorHandler} from "./Middleware/index.js";
import {  commentController, postsController, usersController } from "./Modules/index.js";
const app =express()
// DB
bootstrap(app);
app.use(express.json());
// Routes
app.use("/users",usersController)
app.use("/posts",postsController)
app.use("/comments",commentController)
// global Error Handler
app.use(globalErrorHandler)

// Not found Route handler
app.all("{/*dummy}", (req, res, next) => {
  res.status(404).json({ message: "route not found" });
});