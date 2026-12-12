/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Configure CORS, parse requests and mount API routes.
*/
import config from "../config/config.js";
import express from "express";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import characterCreateRoutes from "./routes/character-create.routes.js";
import characterPublicRoutes from "./routes/character-public.routes.js";
import characterManageRoutes from "./routes/character-manage.routes.js";
import dbErrorHandler from "./helpers/dbErrorHandler.js";

const app = express();

// Only the configured frontend can read production responses in a browser.
app.use(cors({
  origin: config.env === "production" ? process.env.FRONTEND_URL || false : "*",
  methods: ["GET", "POST", "PUT", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());

app.use("/", userRoutes);
app.use("/", authRoutes);
app.use("/", characterCreateRoutes);
app.use("/", characterPublicRoutes);
app.use("/", characterManageRoutes);

// Handle errors after all routes.
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.name === "UnauthorizedError") {
    return res.status(401).json({
      error: "Authentication required or token invalid.",
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({ error: dbErrorHandler.getErrorMessage(err) });
  }
  if (err.name === "VersionError") {
    return res.status(409).json({ error: "Character changed. Reload it and try again." });
  }

  return res.status(400).json({
    error: "The request could not be completed",
  });
});

export default app;
