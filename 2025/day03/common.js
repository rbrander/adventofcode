/**
 * @param data {string}
 * @returns number[]
 */
const parseBatteriesFromData = (data) => {
  // split data by lines, each line is a bank of batteries
  const lines = data.split("\n");
  // convert each line into a bank of batteries (array of numbers)
  const banks = lines.map((line) => line.split("").map(Number));
  return banks;
};

module.exports = {
  parseBatteriesFromData,
};
