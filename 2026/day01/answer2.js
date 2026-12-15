/*
--- Part Two ---
That worked perfectly! The Elves quickly locate all the contraptions, apparatuses, and gizmos they need.

While they're loaded onto the train, you go to help the Elves looking for the remaining three types of things they need: thingamabobs, thingamajigs, and screws. One of the Elves vaguely recalls her grandfather complaining about how he had to walk all the way across the shed every time he needed a thingamajig, thingamabob, or a screw, since there were always so few containers of each.

This time, you'll need to identify the three least common IDs in the list. In the example list above, the three least common IDs are 45, 78, and 55; these multiply together to produce 193050.

Analyze your list of IDs again. What do you get if you multiply together the three IDs which appear least often?
*/

const common = require('./common.js');
const data = require('./data.js')
// const data = require('./testData.js')


////////////////////////////////////////

// Parse the data and get the frequency map
const numbers = common.parseData(data);
const frequencyMap = common.makeFrequencyMap(numbers);

// find the bottom 3 lowest frequency numbers and multiply them
const bottom3counts = Array.from(frequencyMap.values()).sort().slice(0, 3);
// use the bottom 3 frequency counts to get the numbers that hold those counts
const mapEntries = Array.from(frequencyMap.entries());
const visitedIndicies = [];
const bottom3numbers = bottom3counts.map(count => {
    const index = mapEntries.findIndex((entry, index) => entry[1] === count && !visitedIndicies.includes(index));
    visitedIndicies.push(index)
    return mapEntries[index][0]
});
const total = bottom3numbers.reduce((total, curr) => total * curr);
console.log('total:', total);
