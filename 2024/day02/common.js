// convert data into 2d array of numbers
const parseData = (data) =>
  data
    .split("\n")
    .map((line) => line.split(" ").map((num) => parseInt(num, 10)));

const isGentleDifference = (a, b) => {
  const diff = Math.abs(a - b);
  const isGentle = diff >= 1 && diff <= 3;
  return isGentle;
};

// given an array of numbers, returns true if numbers are gently ascending or descending
// e.g. ([2, 4, 5]) => true
const isReportSafe = (report) => {
  let isAscending = true;
  let isDescending = true;
  let isGentle = true;

  /*
  const isGentleIncrease = (curr, idx, arr) => {
    if (idx + 1 >= arr.length) return false;
    const next = arr[idx + 1];
    return curr < next && next - curr < 3;
  };
  const isGentleDecrease = (curr, idx, arr) => {
    if (idx + 1 >= arr.length) return false;
    const next = arr[idx + 1];
    return curr > next && curr - next <= 3;
  };
  const ascendingCount = report.filter(isGentleIncrease);
  const descendingCount = report.filter(isGentleDecrease);
  console.log(
    `isReportSafe([${report}]); ascendingCount = ${JSON.stringify(
      ascendingCount
    )} descendingCount = ${JSON.stringify(descendingCount)}`
  );
  */

  for (let i = 1; i < report.length; i++) {
    const prevLevel = report[i - 1];
    const currLevel = report[i];
    isGentle &= isGentleDifference(prevLevel, currLevel);
    isAscending &= prevLevel < currLevel;
    isDescending &= prevLevel > currLevel;
  }
  return isGentle && (isAscending || isDescending);
};

const printReport = (report) =>
  console.log(report, isReportSafe(report) ? "Safe" : "Unsafe");

module.exports = { parseData, isReportSafe, printReport };
