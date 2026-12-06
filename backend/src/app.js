const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");
const authRouter = require("./routes/auth.route");
const userRouter = require("./routes/user.route");
const adminRouter = require("./routes/admin.route");

const app = express();

// cors configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

app.use(express.json());

app.use(cookieParser());

const server = http.createServer(app);

connectDB()
  .then(() => {
    console.log("database is connected");
    console.log(process.env.PORT);

    server.listen(process.env.PORT, () => {
      console.log(
        `server is listening on http://localhost:${process.env.PORT}`,
      );
    });
  })
  .catch((err) => {
    console.log(`error while connecting db, ${err}`);
  });

// routes and fallback route
app.use("/auth", authRouter);
app.use("/user", userRouter);
app.use("/admin", adminRouter);

app.get("/", (req, res) => {
  res.send("server is created");
});

app.use("/", (req, res) => {
  res.send("backend is running on server");
});
