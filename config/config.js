import "dotenv/config";

if (!process.env.JWT_SECRET) throw new Error("Set JWT_SECRET before starting the API.");

export default {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET,
  mongoUri: process.env.MONGODB_URI || process.env.MONGO_HOST ||
    `mongodb://${process.env.IP || "127.0.0.1"}:${process.env.MONGO_PORT || 27017}/mernproject`,
};
