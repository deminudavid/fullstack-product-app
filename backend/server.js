import express, { request } from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import productRoute from "./routes/productRoute.js"

dotenv.config();

const app = express();
const port = 3000;

app.use(express.json());

app.use("/api/products", productRoute);

app.get("/", (req, res) => {
    res.status(200).json({message: "Successful"})
})

connectDB().then(() => {
    app.listen(port, () => {
    console.log("App listening on port:", port)
})
})