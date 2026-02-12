import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Express } from "express";
import tasksRouter from "./routers/tasks.router";
import { errorHandler } from "./middleware/errorMiddleware";
import { corsOptions } from "./config/cors.config";

dotenv.config();

const app: Express = express();
const port: number = parseInt(process.env.PORT || "4000");

app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/tasks", tasksRouter);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
