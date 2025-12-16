/*
--- Part Two ---

The clerk quickly discovers that there are still invalid IDs in the ranges in your list. Maybe the young Elf was doing other silly patterns as well?

Now, an ID is invalid if it is made only of some sequence of digits repeated at least twice. So, 12341234 (1234 two times), 123123123 (123 three times), 1212121212 (12 five times), and 1111111 (1 seven times) are all invalid IDs.

From the same example as before:

    11-22 still has two invalid IDs, 11 and 22.
    95-115 now has two invalid IDs, 99 and 111.
    998-1012 now has two invalid IDs, 999 and 1010.
    1188511880-1188511890 still has one invalid ID, 1188511885.
    222220-222224 still has one invalid ID, 222222.
    1698522-1698528 still contains no invalid IDs.
    446443-446449 still has one invalid ID, 446446.
    38593856-38593862 still has one invalid ID, 38593859.
    565653-565659 now has one invalid ID, 565656.
    824824821-824824827 now has one invalid ID, 824824824.
    2121212118-2121212124 now has one invalid ID, 2121212121.

Adding up all the invalid IDs in this example produces 4174379265.

What do you get if you add up all of the invalid IDs using these new rules?
*/

const common = require("./common.js");
const data = require("./data.js");
// const data = require("./testData.js");

// range = { min: number, max: number };
const ranges = common.parseDataIntoRanges(data);

const isValidID = (id = "123123123") => {
  const maxWindowSize = Math.floor(id.length / 2);
  for (let windowSize = 1; windowSize <= maxWindowSize; windowSize++) {
    // we can ignore cases where length is not a multiple of window size
    const isMultiple = id.length % windowSize === 0;
    if (!isMultiple) continue;

    const window = id.substring(0, windowSize);
    // check if the window repeats until the end
    let doesRepeat = true;
    const numMultiples = id.length / windowSize;
    for (let i = 0; i < numMultiples; i++) {
      const startIdx = i * windowSize;
      const currWindow = id.substring(startIdx, startIdx + windowSize);
      doesRepeat &= currWindow === window;
    }
    if (doesRepeat) {
      return false;
    }
  }
  return true;
};

const processRange = (range) => {
  const invalidIDs = [];
  for (let i = range.min; i <= range.max; i++) {
    const isValid = isValidID(i.toString());
    if (!isValid) {
      invalidIDs.push(i);
    }
  }
  return invalidIDs;
};

const invalidIDs = ranges.flatMap(processRange);
const invalidIDSum = invalidIDs.reduce((a, b) => a + b, 0);
console.log("invalid ID Sum", invalidIDSum);
