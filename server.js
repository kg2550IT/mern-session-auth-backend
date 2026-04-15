import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./connectDB.js";
import MongoStore from "connect-mongo";
import session from "express-session";
import routes from "./Routes/index.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Connect MongoDB
connectDB(process.env.MONGO_URL);

// Session store
const sessionStore = MongoStore.create({
  mongoUrl: process.env.MONGO_URL,
  collectionName: "sessions",
});

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
        maxAge: 24*60*60*1000, // 1 day
        httpOnly:true, // XSS protection
        secure: process.env.NODE_ENV === "production", // HTTPS in prod
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" // CSRF hint
    }
}))

app.use(routes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
