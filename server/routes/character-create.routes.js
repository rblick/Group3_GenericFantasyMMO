/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Require authentication for character creation.
*/
import express from "express";
import authCtrl from "../controllers/auth.controller.js";
import characterCreateCtrl from "../controllers/character-create.controller.js";

const router = express.Router();

router.post("/api/characters", authCtrl.requireSignin, characterCreateCtrl.create);

export default router;