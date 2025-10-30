import mongoose  from "mongoose";

const db = async () => {
  await mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("Database connected..!!");
    })
    .catch((err) => {
      console.log(err);
    });
};

export { db };
