/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Route private character reads, edits and retirement.
*/
import express from "express";
import authCtrl from "../controllers/auth.controller.js";
import manageCtrl from "../controllers/character-manage.controller.js";

const router = express.Router();
// Match the literal path before the character ID parameter.
router.get("/api/characters/mine", authCtrl.requireSignin, manageCtrl.mine);
router.route("/api/characters/:characterId")
  .all(authCtrl.requireSignin, manageCtrl.loadOwned)
  .get(manageCtrl.read)
  .put(manageCtrl.update);
router.patch("/api/characters/:characterId/retire",
  authCtrl.requireSignin, manageCtrl.loadOwned, manageCtrl.retire);

export default router;
