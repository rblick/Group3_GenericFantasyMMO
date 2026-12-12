/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Route registration and protect profile access.
*/
import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// Express runs param callbacks before route middleware, so load explicitly.
const loadProfile = (req, res, next) =>
  userCtrl.userByID(req, res, next, req.params.userId);

router.post("/api/users", userCtrl.create);
router.get(
  "/api/users/:userId",
  authCtrl.requireSignin,
  loadProfile,
  authCtrl.hasAuthorization,
  userCtrl.read,
);
router.put(
  "/api/users/:userId",
  authCtrl.requireSignin,
  loadProfile,
  authCtrl.hasAuthorization,
  userCtrl.update,
);

export default router;
