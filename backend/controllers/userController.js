import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import generateToken from "../utils/jwtToken.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import catchAsyncErrors from "../middlewares/catchAsyncErrors.js";

//login user
const login = catchAsyncErrors(async (req, res, next) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role) {
    return next(new ErrorHandler("Please Provide All Details!!", 400));
  }
  const user = await userModel.findOne({ email }).select("+password");
  if (!user) {
    return next(new ErrorHandler("Invalid Password or Email!!", 400));
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return next(new ErrorHandler("Invalid Password or Email!!", 400));
  }
  if (role !== user.role) {
    return next(new ErrorHandler("User With This Role Not Found!!", 400));
  }
  generateToken(user, `${user.role} logged in successfully`, 200, res);
});

//register user
const registerUser = catchAsyncErrors(async (req, res, next) => {
  const { name, email, phone, dob, gender, password, role } = req.body;
  if (!name || !email || !phone || !dob || !gender || !password || !role) {
    return next(new ErrorHandler("Please Fill Full Form..!!", 400));
  }
  const userExists = await userModel.findOne({ email });
  if (userExists) {
    return next(new ErrorHandler("User Already Exists..!!", 400));
  }

  if (password.length < 8) {
    return next(new ErrorHandler("Password must contain 8 characters.!!", 400));
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    name,
    email,
    phone,
    dob,
    gender,
    password: hashedPassword,
    role: "User",
  });

  generateToken(user, "User Registered..!!", 200, res);
});

//register admin
const registerAdmin = catchAsyncErrors(async (req, res, next) => {
  const { name, email, phone, dob, gender, password, role } = req.body;
  if (!name || !email || !phone || !dob || !gender || !password || !role) {
    return next(new ErrorHandler("Please Fill Full Form..!!", 400));
  }
  const userExists = await userModel.findOne({ email });
  if (userExists) {
    return next(new ErrorHandler("User Already Exists..!!", 400));
  }

  if (password.length < 8) {
    return next(new ErrorHandler("Password must contain 8 characters.!!", 400));
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await userModel.create({
    name,
    email,
    phone,
    dob,
    gender,
    password: hashedPassword,
    role: "Admin",
  });

  generateToken(admin, "New Admin Registered..!!", 200, res);
});

//logout user
const userLogout = catchAsyncErrors(async (req, res, next) => {
  res
    .status(201)
    .clearCookie("userToken", {
      httpOnly: true,
      expires: new Date(Date.now()),
      sameSite: "none",
    })
    .json({
      success: false,
      message: "User Logged out successfully..!!",
    });
});

//logout admin
const adminLogout = catchAsyncErrors(async (req, res, next) => {
  res
    .status(201)
    .clearCookie("adminToken", {
      httpOnly: true,
      expires: new Date(Date.now()),
      sameSite: "none",
    })
    .json({
      success: false,
      message: "Admin Logged out successfully..!!",
    });
});

//register user
// const registerUser = async (req, res) => {
//   try {
//     const { name, email, phone, dob, gender, password, role } = req.body;
//     if (!name || !email || !phone || !dob || !gender || !password || !role) {
//       return next(new ErrorHandler("Please Fill Full Form..!!", 400));
//       // return res.json({
//       //   success: false,
//       //   message: "Please Enter Full Details..!!",
//       // });
//     }
//     const userExists = await userModel.findOne({ email });
//     if (userExists) {
//       return next(new ErrorHandler("User Already Exists..!!", 400));
//       // return res.json({
//       //   success: false,
//       //   message: "User Already Exists..!!",
//       // });
//     }
//     if (!validator.isEmail(email)) {
//       return res.json({
//         success: false,
//         message: "Please enter a valide email",
//       });
//     }

//     // const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await userModel.create({
//       name,
//       email,
//       phone,
//       dob,
//       gender,
//       password: hashedPassword,
//       role: "User",
//     });
//     // const token = createToken(user._id);
//     generateToken(user,"User Registered..!!",200,res);
//     // res.json({
//     //   success: true,
//     //   token,
//     //   message: "User Register Successfully..!!",
//     // });
//   } catch (error) {
//     console.log(error);
//     res.json({
//       success: false,
//       message: "Error",
//     });
//   }
// };

//login
// const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await userModel.findOne({ email }).select("+password");
//     if (!user) {
//       return res.json({
//         success: false,
//         message: "User Doesn't Exist..!!",
//       });
//     }
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.json({
//         success: false,
//         message: "Invalid Email or Password",
//       });
//     }
//     const token = createToken(user._id);
//     res.json({
//       success: true,
//       token,
//       message: "Login Successfully..!!",
//     });
//   } catch (error) {
//     console.log(error);
//     res.json({
//       success: false,
//       message: "Error",
//     });
//   }
// };

// const createToken = (id) => {
//   return jwt.sign({ id }, process.env.JWT_SECRET);
// };

export { login, registerUser, userLogout, registerAdmin, adminLogout };
