/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Share character choices and defaults across forms.
*/
export const CHARACTER_RACES = ["Human", "Elf", "Dwarf", "Orc"];
export const CHARACTER_CLASSES = ["Warrior", "Mage", "Rogue", "Cleric"];
export const CHARACTER_PORTRAITS = ["portrait1.png", "portrait2.png"];
export const CHARACTER_HAIR_COLORS = ["black", "brown", "blonde"];
export const CHARACTER_SKIN_TONES = ["light", "medium", "dark"];
export const CHARACTER_STATUSES = ["draft", "active", "retired"];

export const CHARACTER_DEFAULTS = {
  name: "",
  biography: "",
  race: "Human",
  characterClass: "Warrior",
  portrait: "portrait1.png",
  hairColor: "brown",
  skinTone: "medium",
  status: "draft",
  activationDate: "",
};
