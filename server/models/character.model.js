/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Define character fields, ownership and embedded history.
*/
import mongoose from "mongoose";

// Embed events so a record and its history can be saved together.
const historyEntrySchema = new mongoose.Schema(
  {
    actorUsername: { type: String, required: true, trim: true },
    occurredAt: { type: Date, required: true },
    description: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const characterSchema = new mongoose.Schema(
  {
    name: {
      type: String, trim: true,
      required: [true, "Character name is required"],
      maxlength: [40, "Character name cannot exceed 40 characters"]
    },
    biography: {
      type: String, trim: true,
      required: [true, "Biography is required"],
      maxlength: [1000, "Biography cannot exceed 1000 characters"]
    },
    race: {
      type: String,
      enum: ["Human", "Elf", "Dwarf", "Orc"],
      required: [true, "Choose a valid race"]
    },
    characterClass: {
      type: String,
      enum: ["Warrior", "Mage", "Rogue", "Cleric"],
      required: [true, "Choose a valid class"]
    },
    portrait: {
      type: String,
      enum: ["portrait1.png", "portrait2.png"],
      default: "portrait1.png"
    },
    hairColor: {
      type: String,
      enum: ["black", "brown", "blonde"],
      default: "brown"
    },
    skinTone: {
      type: String,
      enum: ["light", "medium", "dark"],
      default: "medium"
    },
    status: {
      type: String,
      enum: ["draft", "active", "retired"],
      default: "draft"
    },
    activationDate: {
      type: Date,
      required: [true, "Activation date is required"]
    },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, immutable: true },
    history: { type: [historyEntrySchema], default: [] },
  },
  { timestamps: true, optimisticConcurrency: true },
);

export default mongoose.model("Character", characterSchema);
