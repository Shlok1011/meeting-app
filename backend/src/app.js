import express, { urlencoded } from "express";
import {createServer} from "node:http";

import {Server} from "socket.io";

import mongoose from "mongoose"; 
import { connectTOSocket } from "./controllers/socketManager.js";
import cors from "cors";
import usersRoutes from "./routes/usersRoutes.js";

const app = express();
const server = createServer(app);
const io = connectTOSocket(server);

app.set("port", process.env.port || 8080);
app.use(cors());
app.use(express.json({limit: "40kb"}));
app.use(urlencoded({limit:"40kb" , extended:"true"}));


app.use("/api/v1/users", usersRoutes);

const start = async()=>{
    app.set("mongo_user")
    const connectDB = await mongoose.connect("mongodb+srv://cse230840131128_db_user:shlok1234@cluster0.jwutluu.mongodb.net/");
    console.log(`mongo connected db host ${connectDB.connection.host}`);

    server.listen(app.get("port"),()=>{
        console.log("port is listening to port 8080")
    })
};
start();