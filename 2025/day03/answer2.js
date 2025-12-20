/*
--- Part Two ---
The escalator doesn't move. The Elf explains that it probably needs more joltage to overcome the static friction of the system and hits the big red "joltage limit safety override" button. You lose count of the number of times she needs to confirm "yes, I'm sure" and decorate the lobby a bit while you wait.

Now, you need to make the largest joltage by turning on exactly twelve batteries within each bank.

The joltage output for the bank is still the number formed by the digits of the batteries you've turned on; the only difference is that now there will be 12 digits in each bank's joltage output instead of two.

Consider again the example from before:

987654321111111
811111111111119
234234234234278
818181911112111
Now, the joltages are much larger:

In 987654321111111, the largest joltage can be found by turning on everything except some 1s at the end to produce 987654321111.
In the digit sequence 811111111111119, the largest joltage can be found by turning on everything except some 1s, producing 811111111119.
In 234234234234278, the largest joltage can be found by turning on everything except a 2 battery, a 3 battery, and another 2 battery near the start to produce 434234234278.
In 818181911112111, the joltage 888911112111 is produced by turning on everything except some 1s near the front.
The total output joltage is now much larger: 987654321111 + 811111111119 + 434234234278 + 888911112111 = 3121910778619.

What is the new total output joltage?
*/

const common = require("./common.js");
const data = require("./data.js");
//const data = require("./testData.js");

const batteryBanks = common.parseBatteriesFromData(data);

/*
To find the largest joltage, knowing we need to turn on 12 batteries:
Since the digits must appear in order, we can use a sliding window approach.
- Select the 12 batteries at the end
- Iterate over the 12 selected batteries; for each battery:
  - find the max joltage battery from the index of the previous battery (or zero for first)
    - window min = indexOf(prevousBattery) || 0
    - window max = indexOf(currBattery)
    - find max joltage in window
    - move selected battery index to max joltage index
*/
/**
 * Finds the largest joltage using 12 batteries from a given bank
 * @param {number[]} bank
 * @returns {void}
 */
const findLargestJoltage = (bank) => {
  // Select the 12 batteries at the end
  const selectedIndices = new Array(12)
    .fill(0)
    .map((_, idx) => bank.length - (12 - idx));
  // Iterate over each index and shift it to the right to the max value of that set
  for (let i = 0; i < selectedIndices.length; i++) {
    const previousBatteryIndex = i === 0 ? -1 : selectedIndices[i - 1];
    // window min = indexOf(prevousBattery) || 0
    const windowMin = previousBatteryIndex + 1;

    // window max = indexOf(currBattery)
    const windowMax = selectedIndices[i];

    // find max joltage in window
    const window = bank.slice(windowMin, windowMax + 1);
    const maxValue = Math.max(...window);
    const maxIndexValue = window.indexOf(maxValue);

    // move selected battery index to max joltage index
    selectedIndices[i] = maxIndexValue + windowMin;
  }

  // combine the battery values at each selected index to create the largest joltage
  const largestJoltage = selectedIndices.reduce(
    (sum, curr, idx) => sum + bank[curr] * 10 ** (11 - idx),
    0
  );

  return largestJoltage;
};

//-------------------------------------

const joltages = batteryBanks.map(findLargestJoltage);
const sum = joltages.reduce((a, b) => a + b, 0);
console.log("sum", sum);
