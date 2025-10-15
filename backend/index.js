import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./utils/Db.js";
import userroute from "./routes/user.route.js";
const app = express();
dotenv.config({});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true
}
app.use(cors(corsOptions));

const port = process.env.PORT || 3000;

app.use("/api/v1/user", userroute);

app.listen(port, () => {
    connectDb();
    console.log(`Server running on port ${port}`);
})