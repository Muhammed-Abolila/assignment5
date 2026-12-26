import { NODE_ENV } from "../config.js";
const globalErrorHandler = (err, req, res, next) => {
  const status = err?.cause?.status;
  res.status(status || 500).json({
    message: err.message || err.msg || "internal server error!",
    status: status || 500,
    err: NODE_ENV === "development" ? err.message : undefined,
    stack: NODE_ENV === "development" ? err.stack : undefined,
  });
};
export default globalErrorHandler