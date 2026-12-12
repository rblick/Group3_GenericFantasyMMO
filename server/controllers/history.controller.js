/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Return the character timeline in reverse chronological order.
*/
import mongoose from "mongoose";
import Character from "../models/character.model.js";

const read = async (req, res) => {
  const id = req.params.characterId;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid character ID" });
  }
  const character = await Character.findById(id).select("history").lean();
  if (!character) return res.status(404).json({ error: "Character not found" });
  return res.json(character.history.reverse().sort((a, b) => b.occurredAt - a.occurredAt));
};

export default { read };
