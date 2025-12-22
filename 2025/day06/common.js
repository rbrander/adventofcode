const parseDataIntoCells = (data) => {
  const cells = data.split("\n").map((line) => line.trim().split(/\s+/));
  return cells;
};

const transformColumn = (cells, columnIndex) => {
  const operator = cells.at(-1)[columnIndex];
  const numbers = [];
  for (let y = 0; y < cells.length - 1; y++) {
    numbers.push(Number(cells[y][columnIndex]));
  }
  return { operator, numbers };
};

const calcColumn = ({ numbers = [], operator = "+" }) => {
  switch (operator) {
    case "+":
      return numbers.reduce((sum, curr) => sum + curr);
    case "-":
      return numbers.reduce((sum, curr) => sum - curr);
    case "*":
      return numbers.reduce((sum, curr) => sum * curr);
    case "/":
      return numbers.reduce((sum, curr) => sum / curr);
    default:
      return 0;
  }
};

module.exports = {
  parseDataIntoCells,
  transformColumn,
  calcColumn,
};
