const successResponse = async ({
  res,
  status = 200,
  message = "success",
  data = undefined,
}) => {
  res.status(status).json({
    status,
    message,
    data,
  });
};
export default successResponse;
