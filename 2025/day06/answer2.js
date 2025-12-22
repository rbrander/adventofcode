/*
--- Part Two ---
The big cephalopods come back to check on how things are going. When they see that your grand total doesn't match the one expected by the worksheet, they realize they forgot to explain how to read cephalopod math.

Cephalopod math is written right-to-left in columns. Each number is given in its own column, with the most significant digit at the top and the least significant digit at the bottom. (Problems are still separated with a column consisting only of spaces, and the symbol at the bottom of the problem is still the operator to use.)

Here's the example worksheet again:

123 328  51 64
 45 64  387 23
  6 98  215 314
*   +   *   +
Reading the problems right-to-left one column at a time, the problems are now quite different:

The rightmost problem is 4 + 431 + 623 = 1058
The second problem from the right is 175 * 581 * 32 = 3253600
The third problem from the right is 8 + 248 + 369 = 625
Finally, the leftmost problem is 356 * 24 * 1 = 8544
Now, the grand total is 1058 + 3253600 + 625 + 8544 = 3263827.

Solve the problems on the math worksheet again. What is the grand total found by adding together all of the answers to the individual problems?
*/

const common = require("./common.js");
const data = require("./data.js");
// const data = require("./testData.js");

const getBlankColumnIndices = (data) => {
  const blankColumnIndices = [];
  const lines = data.split("\n");
  const chars = lines.map((line) => line.split(""));
  for (let i = 0; i < lines[0].length; i++) {
    let isColumnFilledWithSpaces = true;
    for (let y = 0; y < lines.length; y++) {
      isColumnFilledWithSpaces &= chars[y][i] === " ";
    }
    if (isColumnFilledWithSpaces) blankColumnIndices.push(i);
  }
  return blankColumnIndices;
};

const breakDataIntoGridColumns = (data) => {
  const blankColumnIndices = getBlankColumnIndices(data);
  const lines = data.split("\n");
  const grid = [];
  const numColumns = blankColumnIndices.length + 1;
  for (let columnIdx = 0; columnIdx < numColumns; columnIdx++) {
    const columnStartIndex =
      columnIdx === 0 ? 0 : blankColumnIndices[columnIdx - 1] + 1;
    const columnEndIndex =
      columnIdx === numColumns - 1
        ? lines[0].length
        : blankColumnIndices[columnIdx];
    const column = lines.map((line) =>
      line.substring(columnStartIndex, columnEndIndex)
    );
    grid.push(column);
  }
  return grid;
};

const parseColumn = (column) => {
  const numbers = [];
  const columnWidth = column[0].length;
  for (let x = columnWidth - 1; x >= 0; x--) {
    let numStr = "";
    for (let y = 0; y < column.length - 1; y++) {
      numStr += column[y][x];
    }
    numbers.push(Number(numStr));
  }
  return { operator: column.at(-1).trim(), numbers };
};

///////////////////////////////////

const blankColumnIndices = getBlankColumnIndices(data);
const gridColumns = breakDataIntoGridColumns(data);
const parsedColumns = gridColumns.map(parseColumn);

const totalCount = parsedColumns
  .map((column) => common.calcColumn(column))
  .reduce((a, b) => a + b);

console.log("total count:", totalCount);
