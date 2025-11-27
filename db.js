const usuarios = require("./data/usuarios.json");
const info = require("./data/info.json");
const sections = require("./data/sections.json");
const skills = require("./data/skills.json");
const help = require("./data/help.json");
const tips = require("./data/tips.json");

// const items = require("./data/items");
// const tags = require("./data/tags");
// const brands = require("./data/brands");
// const itemTypes = require("./data/itemTypes");
// const oficios = require("./data/oficios");

module.exports = {
  usuarios,
  info,
  sections,
  skills,
  help,
  tips,
  // items,
  // tags,
  // brands,
  // itemTypes,
  // oficios
}


// const items = require("./data/items");

// module.exports = () => {

//   var tags = items.map((i) => i.tags);
//   tags = [].concat.apply([], tags);
//   tags = [...new Set(tags)];

 

//   var brands = items.map((i) => i.manufacturer);
//   brands = [...new Set(brands)];

//   var itemTypes = items.map((i) => i.itemType);
//   itemTypes = [...new Set(itemTypes)];

//   return {
//     items,
//     tags,
//     brands,
//     itemTypes,
//   };
// };
