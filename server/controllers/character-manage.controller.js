/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Enforce ownership for changes and retirement.
*/
import mongoose from "mongoose";
import Character from "../models/character.model.js";
import User from "../models/user.model.js";

const editableFields = [
  "name", "biography", "race", "characterClass", "portrait",
  "hairColor", "skinTone", "status", "activationDate",
];

const mine = async (req, res) => {
  const characters = await Character.find({ owner: req.auth._id }).sort({ updatedAt: -1 });
  return res.json(characters);
};

const loadOwned = async (req, res, next) => {
  const id = req.params.characterId;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid character ID" });
  }
  req.character = await Character.findOne({ _id: id, owner: req.auth._id });
  if (!req.character) {
    return res.status(404).json({ error: "Character not found" });
  }
  return next();
};

const read = (req, res) => res.json(req.character);

// Save the edit and audit entry together using the stored account name.
const saveChange = async (req, res, description) => {
  const user = await User.findById(req.auth._id).select("name");
  if (!user) return res.status(401).json({ error: "User not found" });

  req.character.history.push({ actorUsername: user.name, occurredAt: new Date(), description });
  await req.character.save();
  return res.json(req.character);
};

const update = async (req, res) => {
  const character = req.character;
  const changed = [];
  for (const field of editableFields) {
    if (!Object.hasOwn(req.body ?? {}, field)) continue;
    const value = req.body[field];
    if (typeof value !== "string") {
      return res.status(400).json({ error: field + " must be a string" });
    }
    // Reject impossible calendar dates that JavaScript rolls into the next month.
    if (field === "activationDate" && (
      Number.isNaN(Date.parse(value)) ||
      new Date(value.slice(0, 10) + "T00:00:00Z").toJSON()?.slice(0, 10) !== value.slice(0, 10)
    )) {
      return res.status(400).json({ error: "Invalid activation date" });
    }
    character[field] = value;
    if (character.isModified(field)) changed.push(field);
  }
  if (!changed.length) return res.json(character);
  return saveChange(req, res, "Updated " + changed.join(", "));
};

const retire = async (req, res) => {
  if (req.character.status === "retired") return res.json(req.character);
  req.character.status = "retired";
  return saveChange(req, res, "Character retired");
};

export default { mine, loadOwned, read, update, retire };
