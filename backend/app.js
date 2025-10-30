import express from "express";
const app = express();
import cors from "cors";
import userRoute from "./routes/userRouter.js";
import { db } from "./config/db.js";
import "dotenv/config";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";
import cookieParser from "cookie-parser";
const port = process.env.PORT || 8000;

app.use(
  cors({
    origin: true, // Accept requests from any origin
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/user", userRoute);

//default route
app.get("/", (req, res) => {
  res.send("Hello API..!!");
});

db();
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Server listening on PORT ${port}`);
});
