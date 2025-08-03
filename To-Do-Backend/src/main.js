const express = require('express');
const app = express();
const Port = 5000;
const connectDB = require("./config/database");
const cookieParser = require('cookie-parser');
const cors = require('cors');

// ✅ Only one CORS middleware (before any route)
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(cookieParser());

// ✅ Your routers
const profileRouter = require("./routers/profile");
const todoRouter = require("./routers/todo");
const authRouter = require("./routers/auth");

app.use("/", profileRouter);
app.use("/", todoRouter);
app.use("/", authRouter);

// ✅ Start only one server
connectDB()
  .then(() => {
    console.log("Database connected");
    app.listen(Port, () => {
      console.log(`Server is listening on port ${Port}`);
    });
  })
  .catch((err) => {
    console.log("Database is not connected");
  });
