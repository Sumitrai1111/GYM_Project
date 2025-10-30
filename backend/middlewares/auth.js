import userModel from "../models/userModel.js";
import catchAsyncErrors from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import jwt from "jsonwebtoken";

const isUserAuthenticated = catchAsyncErrors(async (req, res, next) => {
  const token = req.cookies.userToken;
  console.log(token);

  if (!token) {
    return next(new ErrorHandler("User not Authenticated..!!", 400));
  }
  const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
  req.userId = await userModel.findById(decode.id);
  console.log(req.userId);

  //Authorization
  if (req.userId.role !== "User") {
    return next(
      new ErrorHandler(`${req.user.role} not authorized for this resource..!!`),
      403
    );
  }
  next();
});
const isAdminAuthenticated = catchAsyncErrors(async (req, res, next) => {
  const token = req.cookies.adminToken;
  console.log(token);

  if (!token) {
    return next(new ErrorHandler("User not Authenticated..!!", 400));
  }
  const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
  req.userId = await userModel.findById(decode.id);
  console.log(req.userId);
  //Authorization
  if (req.userId.role !== "Admin") {
    return next(
      new ErrorHandler(`${req.user.role} not authorized for this resource..!!`),
      403
    );
  }
  next();
});

export { isUserAuthenticated, isAdminAuthenticated };
