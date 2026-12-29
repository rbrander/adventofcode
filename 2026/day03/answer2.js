/*
--- Part Two ---
As you're finishing your analysis, one of the Elves points out that the local afforestation protocols don't actually require that the trees be planted in a grid-aligned way. The resulting squares might be rotated!

Your job is once again to count squares, but now, you'll need to include squares at any rotation. For example, these maps each contain one square:

#...#
.....
.....
.....
#...#

.#...
....#
.....
#....
...#.

..#..
.....
#...#
.....
..#..

....#..
.......
#......
.......
......#
.......
..#....

These maps each contain 6 squares (four small squares, a medium square, and a large square):

#..#..#
.......
.......
#..#..#
.......
.......
#..#..#

..#....
....#..
.#....#
...#...
#....#.
..#....
....#..

This map contains 5 squares:

#.###
.##.#
##.##
.#.#.
.##.#

This map contains 196 squares:

#######
#######
#######
#######
#######
#######
#######

Analyze your map again. Allowing for rotated squares, how many squares does the map contain?
*/

const { 
  parseData, 
  printMap, 
  findTreeLocations
} = require('./common.js');
//const data = require('./data.js')
const data = require('./testData.js')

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
