// import dotenv from "dotenv";

// Modern way -> loads env file  and give  the values to process.env
import "dotenv/config";

import connectToDB from "./src/config/db.js";
import app from "./src/App.js";
// dotenv.config();

// CONNECT DB
connectToDB();
app.listen(3000, () => console.log("Server Started onport 3000"));

// Never dynamically import dot.env -> dot env has to run synchronously before app initialisation -> dynamic import is async may lead to race conditiion
// dotenv is used in server.js to load environment variables before initializing the database connection and starting the server, ensuring all configurations like PORT and MONGO_URI are available globally.
