// common.test.js

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const { decToOct, calculate, calculateSteps } = require("./common.js");

describe("decToOct()", () => {
  it("happy path", () => {
    assert.strictEqual(decToOct(7562), 16612);
    assert.strictEqual(decToOct(123), 173);
    assert.strictEqual(decToOct(173), 255);
  });
});

describe("calculate()", () => {
  /*
    const calculate = (value, button) => {
    buttons:
    - [A]    append (unless value is 0, then replace)
    - [*A]   multiplication
    - [/A]   division
    - [A->B] character substitution
    - [oct]  convert to octal
    - [bksp] remove the rightmost digit
  */
  it("[A]: set the value to A when 0", () => {
    for (let i = 0; i <= 9; i++)
      assert.strictEqual(calculate("0", `[${i}]`), i.toString());
  });
  it("[A]: append the value to A when not 0", () => {
    for (let i = 0; i <= 9; i++)
      assert.strictEqual(calculate("9", `[${i}]`), "9" + i.toString());
  });
  it("[*A]: multiply the value by A", () => {
    assert.strictEqual(calculate("2", "[*0]"), "0");
    assert.strictEqual(calculate("0", "[*12]"), "0");
    assert.strictEqual(calculate("123", "[*11]"), "1353");
    assert.strictEqual(calculate("42", "[*10]"), "420");
  });
  it("[/A]: divide the value by A", () => {
    assert.strictEqual(calculate("16", "[/2]"), "8");
    assert.strictEqual(calculate("118", "[/7]"), "16");
    assert.strictEqual(calculate("16", "[/7]"), "2");
  });
  it("[A->B]: substitute A for B digit by digit", () => {
    assert.strictEqual(calculate("123", "[2->3]"), "133");
    assert.strictEqual(calculate("101", "[1->8]"), "808");
  });
  it("[bksp]: remove the rightmost digit", () => {
    assert.strictEqual(calculate("123", "[bksp]"), "12");
    assert.strictEqual(calculate("3", "[bksp]"), "0");
    assert.strictEqual(calculate("0", "[bksp]"), "0");
  });
  it("[oct]: convert to octal", () => {
    assert.strictEqual(calculate("7562", "[oct]"), "16612");
    assert.strictEqual(calculate("123", "[oct]"), "173");
    assert.strictEqual(calculate("173", "[oct]"), "255");
    assert.strictEqual(calculate("0", "[oct]"), "0");
  });
});

describe("calculateSteps()", () => {
  it("happy path", () => {
    const inputAndOutput = [
      [["[9]", "[*9]", "[oct]"], "121"],
      [["[9]", "[*9]", "[8->1]"], "11"],
      [["[9]", "[oct]", "[oct]"], "13"],
      [["[0]", "[4]", "[0]", "[*20]", "[bksp]", "[/8]"], "10"],
    ];
    for (let [input, output] of inputAndOutput)
      assert.strictEqual(calculateSteps(input), output);
  });
});
