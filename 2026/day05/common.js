"use strict";

/**
 * use a regular expression to break up buttons by looking for square brackets
 * e.g. "[9] [*9] [/2] [1->9] [oct] [bksp]" becomes [ '[9]', '[*9]', '[/2]', '[1->9]', '[oct]', '[bksp]' ]
 * @param {string} data a space delimited string
 * @returns {string[]} an array of strings wrapped in square brackets
 */
const parseData = (data) => {
  const buttonRegex = /\[.+?\]/g;
  return data
    .matchAll(buttonRegex)
    .toArray()
    .map(([btn]) => btn);
};

/*
To convert decimal to octal, divide the number by 8 repeatedly:
- Divide the number by 8.
- The remainder is the next octal digit, starting from the rightmost digit.
- Divide the integer quotient by 8 again.
- Repeat until the quotient is 0. Read the remainders from the last one to the first one.
*/
/**
 * Convert a decimal number into octal
 * @param {number} value decimal value to be converted into octal
 * @returns {number} octal value of the provided value
 */
const decToOct = (value) => {
  const digits = [];
  let quotient = value;
  do {
    const nextOctalDigit = (quotient % 8).toString();
    digits.unshift(nextOctalDigit);
    quotient = Math.floor(quotient / 8);
  } while (quotient !== 0);
  return Number(digits.join(""));
};
/*
Example #1
Convert 756210 to octal:

Division by 8	Quotient	Remainder
(digit)	Digit #
7562 ÷ 8	        945	        2	           0
945 ÷ 8	          118	        1	           1
118 ÷ 8	           14	        6	           2
14 ÷ 8	            1	        6	           3
1 ÷ 8	              0	        1	           4
756210 = 166128
*/

/**
 * applyes a button press to a given value and returns the update value
 * @param {string} value the current value applying the button to
 * @param {string} button the button being applied to the value
 * @returns {string} the updated value after applying the button
 */
const calculate = (value, button) => {
  /*
    buttons:
    - [A]    append (unless value is 0, then replace)
    - [*A]   multiplication
    - [/A]   division
    - [A->B] character substitution
    - [oct]  convert to octal
    - [bksp] remove the rightmost digit
  */
  if (button === "[oct]") {
    // [oct] - convert to octal
    return decToOct(Number(value)).toString();
  } else if (button === "[bksp]") {
    // [bksp] - backspace
    if (value.length <= 1) return "0";
    return value.slice(0, value.length - 1);
  } else if (button.startsWith("[*")) {
    // [*A] - multiplication
    const buttonValue = button.slice(2, button.length - 1);
    const result = Number(value) * Number(buttonValue);
    return result.toString();
  } else if (button.startsWith("[/")) {
    // [/A] - division
    const buttonValue = button.slice(2, button.length - 1);
    const result = Math.floor(Number(value) / Number(buttonValue));
    return result.toString();
  } else if (button.includes("->")) {
    // [A->B] - substituition
    const buttonValuesRegex = /\[(\d+)->(\d+)\]/;
    const [, source, destination] = button.match(buttonValuesRegex);
    return value.replaceAll(source, destination);
  } else {
    // [A] - append
    const buttonValue = button.slice(1, button.length - 1);
    if (value === "0") return buttonValue;
    return value + buttonValue;
  }
};

/**
 * runs a list of button presses and returns final state
 * @param {string[]} buttons an ordered list of buttons to push
 * @returns {string} final state after all buttons have been pushed
 */
const calculateSteps = (buttons) => {
  let currValue = "0";
  for (const button of buttons) {
    currValue = calculate(currValue, button);
  }
  return currValue;
};

module.exports = {
  parseData,
  decToOct,
  calculate,
  calculateSteps,
};
