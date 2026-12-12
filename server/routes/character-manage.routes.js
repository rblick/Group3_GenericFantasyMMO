// MMORPG Character Manager | Group 3 | Private character routes.
import express from "express";
import authCtrl from "../controllers/auth.controller.js";
import manageCtrl from "../controllers/character-manage.controller.js";

const router = express.Router();
router.get("/api/characters/mine", authCtrl.requireSignin, manageCtrl.mine);
router.route("/api/characters/:characterId")
  .all(authCtrl.requireSignin, manageCtrl.loadOwned)
  .get(manageCtrl.read)
  .put(manageCtrl.update);
router.patch("/api/characters/:characterId/retire",
  authCtrl.requireSignin, manageCtrl.loadOwned, manageCtrl.retire);

export default router;
