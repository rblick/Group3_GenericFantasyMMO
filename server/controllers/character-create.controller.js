/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Create an owned character and its first history entry.
*/
import Character from "../models/character.model.js";
import User from "../models/user.model.js";
import dbErrorHandler from "../helpers/dbErrorHandler.js";

const create = async (req, res) => {
  try {
    // The authenticated identity comes from the verified Bearer token.
    const user = await User.findById(req.auth?._id).select("name");
    if (!user) {
      return res.status(401).json({ error: "Your account could not be verified. Please sign in again." });
    }

    const body = req.body ?? {};
    const editableFields = [
      "name", 
      "biography", 
      "race", 
      "characterClass",
      "portrait", 
      "hairColor", 
      "skinTone", 
      "status", 
      "activationDate",
    ];

    // Reject malformed bodies and ignore all server-controlled properties.
    if (typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ error: "A JSON object is required." });
    }

    const input = {};
    for (const field of editableFields) {
      if (Object.prototype.hasOwnProperty.call(body, field)) input[field] = body[field];
    }

    if (typeof input.activationDate !== "string" || !input.activationDate.trim()) {
      return res.status(400).json({ error: "Activation date is required." });
    }
    const activationDate = new Date(input.activationDate);
    if (Number.isNaN(activationDate.getTime())) {
      return res.status(400).json({ error: "Enter a valid activation date." });
    }

    // Character and history are embedded in one MongoDB document, so they save atomically.
    const character = new Character({
      ...input,
      activationDate,
      owner: user._id,
      history: [{
        actorUsername: user.name,
        occurredAt: new Date(),
        description: "Character created",
      }],
    });

    await character.save();
    return res.status(201).json(character);
  } catch (error) {
    return res.status(400).json({ error: dbErrorHandler.getErrorMessage(error) });
  }
};

export default { create };