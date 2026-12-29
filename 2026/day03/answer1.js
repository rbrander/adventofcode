/*
--- Day 3: Foggy Forest ---
The train comes to a stop in a large, misty forest. The Elves are here for petrichor, and they need the highest quality petrichor possible. The best petrichor comes from natural forests, but the Elves are having trouble remembering whether this part of the forest is natural or artificial.

The local afforestation protocols call for trees in artificial forests to be somewhat evenly spaced, causing them to sometimes appear in predictable arrangements. Even if the forest has been left unattended for a while, these predictable arrangements can sometimes still be detected.

That's where you come in. The Elves hand you a map of all of the trees in the area (your puzzle input).

The map is a grid where each position either contains a tree (#) or just ground (.). Your job is to count the number of times that four trees occur exactly at the four corners of a grid-aligned square.

For example, each of these small maps contains one square:

#...#
.....
.....
.....
#...#

.#..#
.....
.....
.#..#
.....

.....
.....
.##..
.##..
.....

#.###
.##.#
##.##
.#.#.
.##.#

These maps each contain two squares:

#..#
.##.
.##.
#..#

#...#
.....
..#.#
.....
#.#.#

#...#..
.......
..#...#
.......
#...#..
.......
..#...#

.##..
.##.#
.....
#.##.
..##.

This map contains 5 squares (four small and one large):

#.#.#
.....
#.#.#
.....
#.#.#

This map contains 30 squares:

#####
#####
#####
#####
#####

Analyze your map of all the trees in the area. How many squares does the map contain?
*/

const { 
  parseData, 
  printMap, 
  findTreeLocations
} = require('./common.js');
const data = require('./data.js')
//const data = require('./testData.js')

///////////////////////////////////////

const map = parseData(data);

printMap(map);
console.log();
const treeLocations = findTreeLocations(map);

// iterate through all the locations, 
// treating each one as the upper-left corner
let numSquaresFound = 0;
const height = map.length;
for (const { x, y } of treeLocations) {
  const width = map[y].length;

  // determine the max size a square can be based on bounds of array
  // max square size = Math.min((width - x), (height - y))
  const maxSize = Math.min((width - x - 1), (height - y - 1));
  if (maxSize < 1) continue;


  // check for all locations to the right of x and same y
  // where x <= max square size
  const treesToTheRight = treeLocations.filter((tree) =>
    ((tree.x > x) && ((x + maxSize) >= tree.x)) && // x is ahead but not larger than max
    tree.y === y // same y
  );
  if (treesToTheRight.length === 0) continue;

  // iterate over those locations, and check for square
  for (const tree of treesToTheRight) {
    const size = tree.x - x;
    // check if there is a tree at y + size for both x positions
    const hasTreeBelowX = treeLocations.some(neighbor => neighbor.x === x && neighbor.y === y + size);
    const hasTreeBelowTreeX = treeLocations.some(neighbor => neighbor.x === tree.x && neighbor.y === y + size);
    if (hasTreeBelowX && hasTreeBelowTreeX)
      numSquaresFound++;
  }
}

console.log(`Found ${numSquaresFound} squares`);
