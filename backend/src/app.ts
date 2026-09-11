import express from "express";
import cors from "cors";
import transactionRouter from "./routes/transactionRoutes.ts"

export const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/transactions", transactionRouter)

