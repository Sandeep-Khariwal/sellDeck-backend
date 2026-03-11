import express,{ Express, Request, Response } from "express";
import * as dotenv from "dotenv";
import cors from "cors";
import dns from "dns";
import { DataBase } from "./Database";
import userRouter from "./routes/user.route";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;
const VERSION = "v1";

DataBase()

app.use(cors());
app.use(express.urlencoded({ extended: true }));

// routes
app.use(`/api/${VERSION}/user`, userRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  return console.log(`Express is listening at http://localhost:${PORT}`);
});
