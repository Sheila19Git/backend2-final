import "dotenv/config";

import express from "express";
import cookieParser from "cookie-parser";
import passport from "passport";
import mongoose from "mongoose";

import productsrouter from "./router/product.router.js";
import usersRouter from "./router/users.router.js";
import { initializePassport } from "./config/passport.js";



 const app = express();

 app.use(express.json());
 app.use(express.urlencoded({ extended: true }));
 app.use(cookieParser());
 app.use(express.static('public'))
 initializePassport()
 app.use(passport.initialize())

 
app.use("/api/products", productsrouter);
app.use("/api/users", usersRouter);


mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Connected to MongoDB");
})

.catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`);
});