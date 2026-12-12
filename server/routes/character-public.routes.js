// MMORPG Character Manager | Group 3 | Directory and history routes.
import express from "express";
import authCtrl from "../controllers/auth.controller.js";
import publicCtrl from "../controllers/character-public.controller.js";
import historyCtrl from "../controllers/history.controller.js";

const router = express.Router();
router.get("/api/characters", publicCtrl.list);
router.get("/api/characters/public/:characterId", publicCtrl.read);
router.get("/api/characters/:characterId/history", authCtrl.requireSignin, historyCtrl.read);

export default router;
