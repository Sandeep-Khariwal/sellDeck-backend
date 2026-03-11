import express from "express";
import { CreateUser } from "../controller/user.controller";

const userRouter = express.Router();


userRouter.post("/create", CreateUser);

export default userRouter;