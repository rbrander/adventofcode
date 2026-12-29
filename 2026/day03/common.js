// common utilities

// returns a two dimensional array of characters
const parseData = (data) => {
  // data is a grid of characters
  const lines = data.split('\n');
  const map = lines.map(line => line.split(''));
  return map;
};

const printMap = (map) => {
  console.log(`map (${map?.[0].length}x${map.length}):`);
  for (const line of map) {
    console.log(line.join(''))
  }
};

// returns an array of points (x,y)
const findTreeLocations = (map) => {
  const locations = [];
  // iterate over the whole map and return x,y position of all trees (indicated by hash, #)
  for (let y = 0; y < map.length; y++) {    
    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] === '#')
        locations.push({x, y});
    }
  }
  return locations;
};

module.exports = {
  parseData,
  printMap,
  findTreeLocations
}
