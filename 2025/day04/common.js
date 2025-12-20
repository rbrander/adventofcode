/**
 * Converts a multi-line string into a grid of characters
 * @param {string} data
 * @returns {string[][]}
 */
const parseDataIntoGrid = (data) =>
  data.split("\n").map((line) => line.split(""));

const findAccessibleRollLocations = (grid) => {
  const accessibleRollPositions = [];

  // go through each of the cells in the grid
  const isValidIndex = (x, y) =>
    y >= 0 && y < grid.length && x >= 0 && x < grid[y].length;
  const isRoll = (x, y) => grid[y][x] === "@";
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      // ignore if it is not a roll
      const cell = grid[y][x];
      if (!isRoll(x, y)) continue;

      // count the number of surrounding rolls
      let numSurroundingRolls = 0;
      for (let relativeY = -1; relativeY <= +1; relativeY++) {
        for (let relativeX = -1; relativeX <= +1; relativeX++) {
          if (relativeY === 0 && relativeX === 0) continue; // ignore current cell
          const [xPos, yPos] = [x + relativeX, y + relativeY];
          if (isValidIndex(xPos, yPos) && isRoll(xPos, yPos)) {
            numSurroundingRolls++;
          }
        }
      }

      // if the number of suurounding rolls is less than 4 (<4), increment numCanBeAccessed
      if (numSurroundingRolls < 4) {
        accessibleRollPositions.push({ x, y });
      }
    }
  }

  return accessibleRollPositions;
};

module.exports = {
  parseDataIntoGrid,
  findAccessibleRollLocations,
};
