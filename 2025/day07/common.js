/**
 * Given an data string, will return a 2D array of characters from string
 * @param {string} data
 * @returns {string[][]}
 */
const parseData = (data) => data.split("\n").map((line) => line.split(""));

/**
 * Given an array and a char, all index locations of char will be returned
 * @param {string[]} arr
 * @param {string} char
 * @returns {number[]}
 */
const allIndexOf = (arr, char) => {
  const indices = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === char) {
      indices.push(i);
    }
  }
  return indices;
};

module.exports = { parseData, allIndexOf };
