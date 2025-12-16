// e.g. '10-20,...' => [{ min: 10, max: 20 }, ...]
const parseDataIntoRanges = (data /* string */) => {
  const rangeStrings = data.split(",");
  const parseRangeString = (rangeString /* e.g. 100-200 */) => {
    const numStrings = rangeString.split("-");
    const min = Number(numStrings[0]);
    const max = Number(numStrings[1]);
    return { range: rangeString, min, max };
  };
  const parsedRanges = rangeStrings.map(parseRangeString);
  return parsedRanges;
};

module.exports = {
  parseDataIntoRanges,
};
