/*
--- Part Two ---
The Elves start bringing their spoiled inventory to the trash chute at the back of the kitchen.

So that they can stop bugging you when they get new inventory, the Elves would like to know all of the IDs that the fresh ingredient ID ranges consider to be fresh. An ingredient ID is still considered fresh if it is in any range.

Now, the second section of the database (the available ingredient IDs) is irrelevant. Here are the fresh ingredient ID ranges from the above example:

3-5
10-14
16-20
12-18
The ingredient IDs that these ranges consider to be fresh are 3, 4, 5, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, and 20. So, in this example, the fresh ingredient ID ranges consider a total of 14 ingredient IDs to be fresh.

Process the database file again. How many ingredient IDs are considered to be fresh according to the fresh ingredient ID ranges?
*/

const common = require("./common.js");
const data = require("./data.js");
//const data = require("./testData.js");

//---------------------------------

const { ranges } = common.parseData(data);

const mergeTwoRanges = (range1, range2) => {
  const isRange1First = range1[0] <= range2[0];
  const first = isRange1First ? range1 : range2;
  const second = isRange1First ? range2 : range1;
  const hasOverlap = second[0] <= first[1] && second[0] >= first[0];
  if (!hasOverlap) return [first, second];

  const mergedRange = [
    Math.min(first[0], second[0]),
    Math.max(first[1], second[1]),
  ];
  return [mergedRange];
};

const mergeRanges = (ranges) => {
  const sortedRanges = structuredClone(ranges).sort((a, b) => a[0] - b[0]);
  const mergedRanges = [sortedRanges[0]];
  let curr = sortedRanges[0];
  for (let i = 1; i < sortedRanges.length; i++) {
    const next = sortedRanges[i];
    const merged = mergeTwoRanges(curr, next);
    const isOverlap = merged.length === 1;
    if (isOverlap) {
      // replace the last one
      mergedRanges[mergedRanges.length - 1] = merged[0];
    } else {
      mergedRanges.push(merged[1]);
    }
    curr = mergedRanges.at(-1);
  }
  return mergedRanges;
};

const mergedRanges = mergeRanges(ranges);
const numValuesInRanges = mergedRanges.reduce(
  (sum, [min, max]) => sum + (max + 1 - min),
  0
);
console.log("num fresh ingredients:", numValuesInRanges);
