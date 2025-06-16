import express, { Request, Response } from "express";
import accountRoute from "./routes/accountRoutes";

const app = express();

// 1st
// to read the body
app.use(express.json());

//2nd routes
// we got All the accounts with this function
app.use("/accounts", accountRoute);

export default app;

// ("http://localhost:8000/accounts/");
