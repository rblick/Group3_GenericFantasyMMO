/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Connect login and logout endpoints.
*/
import express from "express";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();
router.route("/auth/signin").post(authCtrl.signin);
router.route("/auth/signout").get(authCtrl.signout);
export default router;
