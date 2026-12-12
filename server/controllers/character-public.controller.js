/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Expose active characters after their activation date.
*/
import mongoose from "mongoose";
import Character from "../models/character.model.js";

// Apply the same server-time check to both public endpoints.
const visible = () => ({ status: "active", activationDate: { $lte: new Date() } });
const publicFields = "name biography race characterClass portrait hairColor skinTone status activationDate";

const list = async (req, res) => {
  const characters = await Character.find(visible()).select(publicFields).sort({ name: 1 });
  return res.json(characters);
};

const read = async (req, res) => {
  const id = req.params.characterId;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid character ID" });
  }
  const character = await Character.findOne({ _id: id, ...visible() }).select(publicFields);
  if (!character) return res.status(404).json({ error: "Character not found" });
  return res.json(character);
};

export default { list, read };
