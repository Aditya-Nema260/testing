const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://adityanema633_db_user:adityanema633_db_user@cluster0.wdand2o.mongodb.net/"
    )
    .then(console.log("db connected"))
    .catch((error) => {
      console.log("error happend", error);
    });
};

module.exports = connectDB;
 