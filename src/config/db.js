// File handles the logic for Database Connection
import mongoose from "mongoose";

// FUNCTION CONNECT TO DB
function connectToDB() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("Server is connected to db");
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

export default connectToDB;
// Import this in your server.js file
