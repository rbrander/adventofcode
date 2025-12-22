const parseData = (data) => {
  const [rangeStrings, ingredientStrings] = data.split("\n\n");
  const ranges = rangeStrings
    .split("\n")
    .map((rangeString) => rangeString.split("-").map(Number));
  const ingredients = ingredientStrings.split("\n").map(Number);
  return { ranges, ingredients };
};

const isInRange = (value, min, max) => value >= min && value <= max;

const printRange = (range, minRange, maxRange) => {
  const valuesPerStar = Math.max(
    Math.floor((maxRange - minRange) / MAX_DRAWING_WIDTH),
    1
  );
  const [min, max] = range;
  const start = Math.max(Math.floor((min - minRange) / valuesPerStar), 0);
  const end = Math.min(
    Math.floor((max - minRange) / valuesPerStar),
    MAX_DRAWING_WIDTH
  );
  console.log(`${" ".repeat(start)}${"*".repeat(end - start + 1)}`);
};

const MAX_DRAWING_WIDTH = 50; // characters
const printRanges = (ranges, title = "") => {
  const hasTitle = typeof title === "string" && title.length > 0;
  const titleStr = hasTitle ? `--[ ${title} ]--` : "";
  console.log(`${titleStr}${"-".repeat(MAX_DRAWING_WIDTH - titleStr.length)}`);

  const minRange = Math.min(...ranges.map(([min]) => min));
  const maxRange = Math.max(...ranges.map(([, max]) => max));

  ranges.forEach((range) => printRange(range, minRange, maxRange));
};

module.exports = {
  parseData,
  isInRange,
  printRanges,
};
