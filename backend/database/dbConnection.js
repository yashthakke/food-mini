import mongoose from "mongoose";

export const dbConnection = (mongoUri) => {
  mongoose
    .connect(mongoUri, {
      dbName: "RESERVATIONS",
    })
    .then(() => {
      console.log("Connected to database!");
    })
    .catch((err) => {
      console.log(`Some error occurred while connecting to database: ${err}`);
    });
};
