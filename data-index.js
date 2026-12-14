// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  beer: { n: "Beers and beer brands", count: 250, min: 3, person: 0, f: ["Brewery", "Owner", "Style"] },
  beerstyle: { n: "Beer styles", count: 117, min: 5, person: 0, f: ["Type of"] },
  wine: { n: "Wines", count: 364, min: 5, person: 0, f: ["Grapes", "Region"] },
  grape: { n: "Grape varieties", count: 325, min: 5, person: 0, f: ["Parent", "Color"] },
  spirit: { n: "Spirits and liquor brands", count: 213, min: 4, person: 0, f: ["Made by", "Owner", "Made from"] },
  liqueur: { n: "Liqueurs", count: 114, min: 5, person: 0, f: ["Made by", "Made from"] },
  cocktail: { n: "Cocktails", count: 305, min: 3, person: 0, f: ["Ingredients", "Inventor"] },
  region: { n: "Wine regions", count: 84, min: 5, person: 0, f: ["Located in"] },
  brewery: { n: "Breweries", count: 123, min: 8, person: 0, f: ["Founded by", "Owner", "Headquarters"] },
  winery: { n: "Wineries and wine houses", count: 102, min: 5, person: 0, f: ["Founded by", "Owner", "Located in"] },
  distillery: { n: "Distilleries", count: 50, min: 4, person: 0, f: ["Founded by", "Owner", "Located in"] }
};
