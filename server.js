/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Connect to MongoDB before accepting HTTP requests.
*/
import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";

app.get("/", (req, res) => {
  res.json({ message: "Welcome to User application." });
});

try {
  await mongoose.connect(config.mongoUri);
  console.log("Connected to the database!");
  app.listen(config.port, () => console.info("Server started on port %s.", config.port));
} catch {
  console.error("Could not connect to MongoDB. Check MONGODB_URI and database access.");
  process.exitCode = 1;
}
